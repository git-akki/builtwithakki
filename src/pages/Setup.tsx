import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Lightbulb, LightbulbOff, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SetupClassic from "@/pages/SetupClassic";
import {
  SETUP_GROUPS,
  SETUP_ITEMS,
  amazonLink,
  isSimilar,
  type SetupItem,
} from "@/content/setup";

/* The flashlight room: the desk photo sits in the dark and the visitor's cursor (or a
   tap on phones) is a torch. Gear the torch touches lights up and can be opened. A
   switch turns the room on. Only CSS variables change per frame, so React does not
   re-render while the torch moves. Visitors who ask for reduced motion get the
   classic page instead. */

const DEFAULT_TITLE = "Akash Yadav | Web & AI Systems Engineer";
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function item(name: string): SetupItem {
  const found = SETUP_ITEMS.find((i) => i.name === name);
  if (!found) throw new Error(`setup: no item named "${name}"`);
  return found;
}

/* Gear you can find in the photo (public/setup/room-pink-*.webp): short label, where
   it sits in % [x, y], and what opens when you tap it. Items not in this photo
   (mic, boom arm, iPhone, hub) show only in "See everything". */
interface Spot {
  label: string;
  at: [number, number];
  items: SetupItem[];
}

const SPOTS: Spot[] = [
  {
    label: "Star lights",
    at: [43, 42],
    items: [item("Star curtain lights")],
  },
  {
    label: "LG UltraWide",
    at: [30, 56],
    items: [item("LG 34-inch UltraWide curved monitor")],
  },
  {
    label: "Monitor arm",
    at: [13, 68],
    items: [item("Amazon Basics monitor arm")],
  },
  { label: "HDMI cable", at: [30, 69], items: [item("HDMI cable")] },
  {
    label: "Kreo Swarm 75",
    at: [34, 74],
    items: [item("Kreo Swarm 75 mechanical keyboard")],
  },
  {
    label: "MX Master 3S",
    at: [53, 71],
    items: [item("Logitech MX Master 3S")],
  },
  {
    label: "Desk mat",
    at: [24, 75],
    items: [item("World map desk mat (large)")],
  },
  {
    label: "Phone stand",
    at: [18, 72],
    items: [item("Portronics phone stand")],
  },
  { label: "Plant", at: [58, 60], items: [item("Artificial plant")] },
  {
    label: "MacBook Air M5",
    at: [75, 55],
    items: [item("Apple MacBook Air M5 (15-inch)")],
  },
  {
    label: "Laptop stand",
    at: [70, 67],
    items: [item("Portronics laptop stand")],
  },
  {
    label: "L-shaped desk",
    at: [86, 75],
    items: [item("L-shaped corner desk")],
  },
];

function ItemRows({ items }: { items: SetupItem[] }) {
  return (
    <ul className="divide-y divide-border">
      {items.map((it) => {
        const link = amazonLink(it);
        return (
          <li key={it.name} className="py-4 first:pt-0 last:pb-0">
            <p className="font-medium leading-snug">{it.name}</p>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
              {it.note}
            </p>
            {link && (
              <a
                href={link}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="group mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline underline-offset-4"
              >
                {isSimilar(it) ? "Similar on Amazon" : "View on Amazon"}
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

type SheetContent = {
  title: string;
  items: SetupItem[];
  grouped?: boolean;
} | null;

function Sheet({
  content,
  onClose,
}: {
  content: SheetContent;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!content) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [content, onClose]);

  return (
    <AnimatePresence>
      {content && (
        <motion.div
          key="sheet"
          className="fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute inset-0 h-full w-full bg-black/40 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={content.title}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0, transition: { duration: 0.18 } }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="absolute inset-x-0 bottom-0 max-h-[80svh] overflow-y-auto rounded-t-3xl bg-background p-6 pb-10 shadow-2xl sm:inset-x-auto sm:right-4 sm:bottom-4 sm:top-20 sm:w-[400px] sm:rounded-3xl"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-xl font-semibold tracking-tight">
                {content.title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="-mr-2 -mt-1 rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5">
              {content.grouped ? (
                SETUP_GROUPS.map((g) => {
                  const items = content.items.filter((i) => i.group === g.id);
                  if (items.length === 0) return null;
                  return (
                    <section key={g.id} className="mb-8 last:mb-0">
                      <h3 className="mb-3 text-sm text-muted-foreground">
                        {g.title}
                      </h3>
                      <ItemRows items={items} />
                    </section>
                  );
                })
              ) : (
                <ItemRows items={content.items} />
              )}
            </div>
            <p className="mt-8 text-xs text-muted-foreground leading-relaxed">
              Amazon links are affiliate links: I may earn a small commission,
              at no extra cost to you. "Similar" means the same kind of product,
              where I am not sure of my exact model.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const FlashlightRoom = () => {
  const boxRef = useRef<HTMLDivElement>(null);
  const torch = useRef({ x: 0.5, y: 0.6, tx: 0.5, ty: 0.6, r: 0, tr: 0 });
  const touched = useRef(false);
  const litKey = useRef("");
  const [lit, setLit] = useState<number[]>([]);
  const [found, setFound] = useState<Set<number>>(() => new Set());
  const [awake, setAwake] = useState(false);
  const [lightsOn, setLightsOn] = useState(false);
  const [sheet, setSheet] = useState<SheetContent>(null);
  const lightsRef = useRef(false);
  lightsRef.current = lightsOn;

  /* One loop: ease the torch toward its target, write CSS variables, and work out
     which gear sits inside the beam. Paused while the room is off screen. */
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    let raf = 0;
    let visible = true;
    const t0 = performance.now();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(box);

    function tick(now: number) {
      raf = 0;
      if (!box || !visible) return;
      const t = torch.current;
      const w = box.clientWidth;
      const h = box.clientHeight;
      const beam = Math.max(70, w * (w < 500 ? 0.25 : 0.19));
      if (!touched.current) {
        /* Before the visitor moves, the torch drifts on its own as a hint. */
        const s = (now - t0) / 1000;
        t.tx = 0.45 + 0.24 * Math.sin(s * 0.55);
        t.ty = 0.66 + 0.1 * Math.sin(s * 0.9 + 1);
      }
      t.tr = lightsRef.current ? Math.hypot(w, h) * 1.2 : beam;
      t.x += (t.tx - t.x) * 0.14;
      t.y += (t.ty - t.y) * 0.14;
      t.r += (t.tr - t.r) * (lightsRef.current ? 0.06 : 0.12);
      box.style.setProperty("--x", `${(t.x * w).toFixed(1)}px`);
      box.style.setProperty("--y", `${(t.y * h).toFixed(1)}px`);
      box.style.setProperty("--r", `${t.r.toFixed(1)}px`);

      /* Gear in the beam, nearest first: the nearest one gets the label. */
      const near: [number, number][] = [];
      if (!lightsRef.current) {
        SPOTS.forEach((sp, i) => {
          const d = Math.hypot(
            (sp.at[0] / 100 - t.x) * w,
            (sp.at[1] / 100 - t.y) * h,
          );
          if (d < beam * 0.55) near.push([d, i]);
        });
      }
      const inBeam = near.sort((a, b) => a[0] - b[0]).map(([, i]) => i);
      const key = inBeam.join(",");
      if (key !== litKey.current) {
        litKey.current = key;
        setLit(inBeam);
        if (touched.current && inBeam.length) {
          setFound((prev) => {
            if (inBeam.every((i) => prev.has(i))) return prev;
            const next = new Set(prev);
            inBeam.forEach((i) => next.add(i));
            return next;
          });
        }
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  /* Finding everything switches the lights on by itself. */
  useEffect(() => {
    if (found.size === SPOTS.length) {
      const id = setTimeout(() => setLightsOn(true), 700);
      return () => clearTimeout(id);
    }
  }, [found]);

  const aim = useCallback((clientX: number, clientY: number) => {
    const box = boxRef.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    const t = torch.current;
    t.tx = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    t.ty = Math.min(1, Math.max(0, (clientY - r.top) / r.height));
    if (!touched.current) {
      touched.current = true;
      setAwake(true);
    }
  }, []);

  const total = SPOTS.length;
  const shown = (i: number) => lightsOn || lit.includes(i);

  return (
    <section
      aria-label="My desk, explored with a torch"
      className="relative overflow-hidden bg-[#0a0612] px-4 pb-10 pt-6 sm:pt-8 lg:p-0"
    >
      {/* The same photo, blurred and dark, fills the space around it (phones and tablets). */}
      <img
        src="/setup/room-pink-1000.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-3xl brightness-[0.35] lg:hidden"
      />
      {/* Phones: title and counter sit above the photo. Desktop: they float over its top
          edge, because the photo fills the whole screen. */}
      <div className="relative mx-auto flex max-w-5xl items-center justify-between gap-4 pb-4 text-white lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:z-10 lg:max-w-none lg:bg-gradient-to-b lg:from-black/50 lg:to-transparent lg:px-10 lg:pb-16 lg:pt-8">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          {lightsOn ? "The whole desk." : "Find my gear."}
        </h1>
        <p
          className="text-sm tabular-nums text-white/60 lg:col-start-3 lg:row-start-1 lg:self-end lg:pb-3"
          aria-live="polite"
        >
          {found.size === total
            ? "Found everything"
            : `${found.size} of ${total} found`}
        </p>
      </div>

      {/* The stage. Phones: the whole photo. Desktop: the photo spans the full width
          and the stage, one screen tall, shows its middle band (desk, screens and the
          lower stars). */}
      <div className="relative mx-auto w-full max-w-[min(100%,calc((100svh-12rem)*0.75))] lg:h-[calc(100svh-4rem)] lg:max-w-none lg:overflow-hidden lg:[container-type:size]">
        <div
          ref={boxRef}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") aim(e.clientX, e.clientY);
          }}
          onPointerDown={(e) => aim(e.clientX, e.clientY)}
          className="relative aspect-[3/4] w-full cursor-none select-none overflow-hidden rounded-2xl [touch-action:manipulation] lg:absolute lg:left-0 lg:top-[clamp(calc(100cqh_-_133.333cqw),calc(50cqh_-_77.333cqw),0px)] lg:rounded-none"
          style={
            {
              "--x": "50%",
              "--y": "60%",
              "--r": "0px",
            } as React.CSSProperties
          }
        >
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet="/setup/room-pink-1500.webp"
              type="image/webp"
            />
            <source srcSet="/setup/room-pink-1000.webp" type="image/webp" />
            <img
              src="/setup/room-pink-1000.jpg"
              alt="My corner desk in purple light under warm star curtain lights: LG ultrawide monitor on an arm, MacBook Air on a stand, purple and white keyboard on a world map desk mat"
              width={1000}
              height={1333}
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover brightness-[0.26] saturate-[0.8]"
            />
          </picture>
          {/* The same photo at full brightness, shown only inside the beam. */}
          <img
            src="/setup/room-pink-1000.jpg"
            srcSet="/setup/room-pink-1000.webp 1000w, /setup/room-pink-1500.webp 1500w"
            sizes="(min-width: 768px) 700px, 100vw"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            style={{
              WebkitMaskImage:
                "radial-gradient(circle var(--r) at var(--x) var(--y), #000 35%, rgba(0,0,0,0.55) 62%, transparent 100%)",
              maskImage:
                "radial-gradient(circle var(--r) at var(--x) var(--y), #000 35%, rgba(0,0,0,0.55) 62%, transparent 100%)",
            }}
          />

          {SPOTS.map((sp, i) => {
            const on = shown(i);
            const right = sp.at[0] > 60;
            return (
              <button
                key={sp.label}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (on) setSheet({ title: sp.label, items: sp.items });
                  else aim(e.clientX, e.clientY);
                }}
                aria-label={sp.label}
                tabIndex={0}
                onFocus={() => {
                  const box = boxRef.current;
                  if (!box) return;
                  const r = box.getBoundingClientRect();
                  aim(
                    r.left + (sp.at[0] / 100) * r.width,
                    r.top + (sp.at[1] / 100) * r.height,
                  );
                }}
                className="group absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white"
                style={{ left: `${sp.at[0]}%`, top: `${sp.at[1]}%` }}
              >
                <span
                  className="block h-3 w-3 rounded-full bg-white transition-[opacity,transform,box-shadow] duration-300 ease-out"
                  style={{
                    opacity: on ? 1 : 0,
                    transform: on ? "scale(1)" : "scale(0.4)",
                    boxShadow: on
                      ? "0 0 0 6px rgba(255,255,255,0.18), 0 0 24px 6px rgba(255,214,120,0.55)"
                      : "none",
                  }}
                />
                <span
                  className={`pointer-events-none absolute top-1/2 whitespace-nowrap rounded-full bg-black/60 px-3 py-1 text-sm font-medium text-white backdrop-blur transition-[opacity,transform] duration-300 ease-out ${right ? "right-full mr-1" : "left-full ml-1"}`}
                  style={{
                    opacity: lit[0] === i && !lightsOn ? 1 : 0,
                    transform: `translateY(-50%) translateX(${lit[0] === i && !lightsOn ? 0 : right ? 6 : -6}px)`,
                  }}
                >
                  {sp.label}
                </span>
                {lightsOn && (
                  <span
                    className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-black/60 px-3 py-1 text-sm font-medium text-white opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 ${right ? "right-full mr-1" : "left-full ml-1"}`}
                  >
                    {sp.label}
                  </span>
                )}
              </button>
            );
          })}

          {/* The torch's rim, so the beam reads as light rather than a hole. */}
          {!lightsOn && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 rounded-full"
              style={{
                width: "calc(var(--r) * 2)",
                height: "calc(var(--r) * 2)",
                transform:
                  "translate(calc(var(--x) - var(--r)), calc(var(--y) - var(--r)))",
                boxShadow: "inset 0 0 60px 10px rgba(255,220,150,0.08)",
              }}
            />
          )}
        </div>
        <AnimatePresence>
          {!awake && !lightsOn && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { delay: 0.8, duration: 0.5, ease: EASE_OUT },
              }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="pointer-events-none absolute inset-x-0 top-6 text-center text-sm text-white/80 lg:bottom-8 lg:top-auto lg:text-base"
            >
              <span className="hidden [@media(hover:hover)]:inline">
                Move your mouse. It is a torch.
              </span>
              <span className="[@media(hover:hover)]:hidden">
                Tap around. Your finger is a torch.
              </span>
            </motion.p>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setLightsOn((v) => !v)}
          aria-pressed={lightsOn}
          aria-label={lightsOn ? "Turn the lights off" : "Turn the lights on"}
          className="absolute bottom-4 right-4 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-[transform,background-color] duration-150 hover:bg-white/25 active:scale-[0.97]"
        >
          {lightsOn ? (
            <LightbulbOff className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Lightbulb className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        <AnimatePresence>
          {lightsOn && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { delay: 0.3, duration: 0.4, ease: EASE_OUT },
              }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              onClick={() =>
                setSheet({
                  title: "Everything on the desk",
                  items: SETUP_ITEMS,
                  grouped: true,
                })
              }
              className="absolute bottom-4 left-4 cursor-pointer rounded-full bg-white px-5 py-3 text-sm font-medium text-neutral-900 transition-transform duration-150 active:scale-[0.97]"
            >
              See everything
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <Sheet content={sheet} onClose={() => setSheet(null)} />
    </section>
  );
};

const Setup = () => {
  const reduce = useReducedMotion();

  useEffect(() => {
    document.title = "My desk setup | Akash Yadav";
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, []);

  if (reduce) return <SetupClassic />;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content" className="pt-16">
        <FlashlightRoom />
        <div className="container max-w-3xl py-20 text-center">
          <p className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Want this kind of setup working for your business?
          </p>
          <a
            href="/audit"
            className="mt-6 inline-flex items-center gap-1 font-medium text-primary hover:underline underline-offset-4"
          >
            Get a free automation audit
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Setup;

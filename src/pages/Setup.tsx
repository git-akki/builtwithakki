import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, Plus, X } from "lucide-react";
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

/* The room walk-in: one photo of the room (public/setup/room-pink-*.webp), a sticky stage,
   and scroll moving a camera from stop to stop. Only transforms animate, so it stays
   on the GPU. Visitors who ask for reduced motion get the classic page instead. */

const DEFAULT_TITLE = "Akash Yadav | Web & AI Systems Engineer";
const EASE_OUT = [0.22, 1, 0.36, 1] as const;
/* Layout box for the photo (3:4); the camera scales this box. */
const BOX_W = 1000;
const BOX_H = (BOX_W * 4) / 3;
const LQIP =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAgABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDOjQkZxUwhLDpUtjNEybXIUjv61rWscDDO4dK9CtiuS90ejzGQ0DBc4orUkaEOASME80VksS7bCuctbXCD5HBLVeNy+R5A57gVz7S5AIODTobuWBw0bninKmm20YNK9zoknef76bSB6daKdYalHdRL5ihX/nRWkFZWNorQ/9k=";

function item(name: string): SetupItem {
  const found = SETUP_ITEMS.find((i) => i.name === name);
  if (!found) throw new Error(`setup: no item named "${name}"`);
  return found;
}

interface Stop {
  /* Point to centre, in % of the photo. */
  focus: [number, number];
  /* Share of the photo's width to show (1 = whole width). */
  w: number;
  title?: string;
  items: SetupItem[];
}

const STOPS: Stop[] = [
  { focus: [50, 48], w: 1, items: [] },
  {
    focus: [50, 33],
    w: 0.9,
    title: "Star lights",
    items: [item("Star curtain lights")],
  },
  {
    focus: [30, 58],
    w: 0.6,
    title: "LG UltraWide",
    items: [item("LG 34-inch UltraWide curved monitor")],
  },
  {
    focus: [21, 68],
    w: 0.45,
    title: "Arm & cable",
    items: [item("Amazon Basics monitor arm"), item("HDMI cable")],
  },
  {
    focus: [40, 73],
    w: 0.52,
    title: "Kreo Swarm 75 & MX Master 3S",
    items: [
      item("Kreo Swarm 75 mechanical keyboard"),
      item("Logitech MX Master 3S"),
      item("World map desk mat (large)"),
    ],
  },
  {
    focus: [19, 73],
    w: 0.36,
    title: "Phone stand",
    items: [item("Portronics phone stand")],
  },
  {
    focus: [72, 62],
    w: 0.45,
    title: "MacBook Air M5",
    items: [
      item("Apple MacBook Air M5 (15-inch)"),
      item("Portronics laptop stand"),
      item("Honeywell USB-C multiport hub"),
    ],
  },
  { focus: [50, 60], w: 1, items: [] },
];
const LAST = STOPS.length - 1;

/* Where each item sits in the room photo (room-pink-*.webp), in % [x, y]. Items not
   in this photo (mic, boom arm, iPhone, hub) appear only in "See everything". */
const ROOM_SPOTS: Record<string, [number, number]> = {
  "Star curtain lights": [50, 32],
  "LG 34-inch UltraWide curved monitor": [30, 58],
  "Amazon Basics monitor arm": [13, 68],
  "HDMI cable": [30, 69],
  "Kreo Swarm 75 mechanical keyboard": [34, 74],
  "Logitech MX Master 3S": [53, 71],
  "World map desk mat (large)": [24, 77],
  "Portronics phone stand": [18, 72],
  "Artificial plant": [58, 60],
  "Apple MacBook Air M5 (15-inch)": [75, 56],
  "Portronics laptop stand": [70, 67],
  "L-shaped corner desk": [80, 84],
};

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

/* Camera for a scroll position k (0..LAST): moves in the first 65% of each step, then
   holds on the stop so it can be looked at. */
function camera(k: number, vw: number, vh: number) {
  const i = clamp(Math.floor(k), 0, LAST);
  const j = Math.min(i + 1, LAST);
  const move = easeInOut(clamp((k - i) / 0.65, 0, 1));
  const a = STOPS[i];
  const b = STOPS[j];
  const cover = Math.max(vw / BOX_W, vh / BOX_H);
  /* Frame a 3:2 region w wide: fit its width, and on tall screens also fill most of
     the height, so phones get a real close-up instead of the whole room. */
  const scaleOf = (s: Stop) =>
    s.w >= 1
      ? cover
      : Math.max(
          cover,
          vw / (s.w * BOX_W),
          (0.6 * vh) / ((s.w * BOX_W * 2) / 3),
        );
  const s = Math.exp(
    Math.log(scaleOf(a)) + (Math.log(scaleOf(b)) - Math.log(scaleOf(a))) * move,
  );
  const fx = a.focus[0] + (b.focus[0] - a.focus[0]) * move;
  const fy = a.focus[1] + (b.focus[1] - a.focus[1]) * move;
  const x = clamp(vw / 2 - (fx / 100) * BOX_W * s, vw - BOX_W * s, 0);
  const y = clamp(vh / 2 - (fy / 100) * BOX_H * s, vh - BOX_H * s, 0);
  return { s, x, y, stop: move > 0.5 ? j : i };
}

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

function Hotspot({
  it,
  scale,
  onOpen,
}: {
  it: SetupItem;
  scale: MotionValue<number>;
  onOpen: (it: SetupItem) => void;
}) {
  const inverse = useTransform(scale, (s) => 1 / s);
  const [x, y] = ROOM_SPOTS[it.name] ?? [0, 0];
  return (
    <motion.button
      type="button"
      aria-label={it.name}
      onClick={() => onOpen(it)}
      style={{ left: `${x}%`, top: `${y}%`, scale: inverse }}
      className="absolute -ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full"
    >
      <span className="absolute h-8 w-8 rounded-full bg-white/25 backdrop-blur-sm" />
      <span className="relative h-2.5 w-2.5 rounded-full bg-white shadow" />
    </motion.button>
  );
}

const RoomWalk = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const size = useRef({ w: 1, h: 1 });
  const [ready, setReady] = useState(false);
  const [lit, setLit] = useState(false);
  const [stop, setStop] = useState(0);
  const [sheet, setSheet] = useState<SheetContent>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  /* Smooths wheel steps; damped so it never overshoots. */
  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 40,
    mass: 0.4,
  });
  const k = useTransform(progress, (p) => p * LAST);

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      size.current = { w: el.clientWidth, h: el.clientHeight };
      k.set(k.get() + 1e-6);
    };
    measure();
    setReady(true);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [k]);

  const scale = useTransform(
    k,
    (v) => camera(v, size.current.w, size.current.h).s,
  );
  const x = useTransform(k, (v) => camera(v, size.current.w, size.current.h).x);
  const y = useTransform(k, (v) => camera(v, size.current.w, size.current.h).y);
  const introOpacity = useTransform(k, [0, 0.35], [1, 0]);

  useMotionValueEvent(k, "change", (v) => {
    const next = camera(v, size.current.w, size.current.h).stop;
    setStop((cur) => (cur === next ? cur : next));
  });

  /* The lights flick on shortly after the room appears. */
  useEffect(() => {
    const t = window.setTimeout(() => setLit(true), 500);
    return () => window.clearTimeout(t);
  }, []);

  const goTo = useCallback((i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    /* Land just after the camera has arrived, in the hold. */
    const target = i === 0 ? 0 : Math.min(1, (i - 1 + 0.75) / LAST);
    window.scrollTo({ top: top + travel * target, behavior: "smooth" });
  }, []);

  const current = STOPS[stop];
  const atEnd = stop === LAST;
  const spotted = SETUP_ITEMS.filter((i) => ROOM_SPOTS[i.name]);

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="A walk through my desk setup"
        style={{ height: `${STOPS.length * 85}svh` }}
        className="relative bg-neutral-950"
      >
        <div
          ref={stageRef}
          className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden"
          style={{ backgroundImage: `url(${LQIP})`, backgroundSize: "cover" }}
        >
          {/* The room. */}
          <motion.div
            className="absolute left-0 top-0 origin-top-left will-change-transform"
            style={{
              width: BOX_W,
              height: BOX_H,
              x,
              y,
              scale,
              opacity: ready ? 1 : 0,
            }}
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
                width={BOX_W}
                height={BOX_H}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full select-none"
                draggable={false}
              />
            </picture>

            <AnimatePresence>
              {atEnd &&
                spotted.map((it, i) => (
                  <motion.div
                    key={it.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    transition={{
                      duration: 0.3,
                      ease: EASE_OUT,
                      delay: 0.1 + i * 0.03,
                    }}
                  >
                    <Hotspot
                      it={it}
                      scale={scale}
                      onOpen={(o) => setSheet({ title: o.name, items: [o] })}
                    />
                  </motion.div>
                ))}
            </AnimatePresence>
          </motion.div>

          {/* Lights off, then on: a dark veil that flickers away. */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-neutral-950"
            initial={{ opacity: 0.94 }}
            animate={
              lit
                ? { opacity: [0.94, 0.5, 0.85, 0.3, 0.6, 0] }
                : { opacity: 0.94 }
            }
            transition={{
              duration: 1.4,
              times: [0, 0.15, 0.3, 0.5, 0.65, 1],
              ease: "easeInOut",
            }}
          />
          {/* A soft scrim so the words stay readable over the photo. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
          />

          {/* Opening words. */}
          <motion.div
            style={{ opacity: introOpacity }}
            className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-12 sm:px-12 sm:pb-16"
          >
            <motion.h1
              initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
              animate={lit ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 1 }}
              className="text-4xl font-semibold tracking-tight text-white sm:text-6xl"
            >
              Step inside.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={lit ? { opacity: 0.7 } : {}}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="mt-3 text-white"
            >
              Scroll to look around my desk.
            </motion.p>
          </motion.div>

          {/* One stop at a time: just the name; details live behind the plus. Every
              name is always rendered in one grid cell and only the current one is
              shown, so fast scrolling can never leave a stale name behind. */}
          <div className="absolute inset-x-0 bottom-0 grid items-end px-6 pb-10 pr-14 sm:px-12 sm:pb-14">
            {STOPS.map((s, i) => {
              if (!s.title && i !== LAST) return null;
              const on = i === stop;
              return (
                <motion.div
                  key={i}
                  aria-hidden={!on}
                  initial={false}
                  animate={
                    on
                      ? { opacity: 1, y: 0, filter: "blur(0px)" }
                      : { opacity: 0, y: 10, filter: "blur(6px)" }
                  }
                  transition={{ duration: on ? 0.45 : 0.2, ease: EASE_OUT }}
                  className={`col-start-1 row-start-1 text-white ${on ? "" : "pointer-events-none"}`}
                >
                  {i === LAST ? (
                    <>
                      <p className="text-3xl font-semibold tracking-tight sm:text-5xl">
                        The whole desk.
                      </p>
                      <button
                        type="button"
                        tabIndex={on ? 0 : -1}
                        onClick={() =>
                          setSheet({
                            title: "Everything on the desk",
                            items: SETUP_ITEMS,
                            grouped: true,
                          })
                        }
                        className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 transition-transform duration-150 active:scale-[0.97]"
                      >
                        See everything
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      tabIndex={on ? 0 : -1}
                      onClick={() =>
                        setSheet({ title: s.title ?? "", items: s.items })
                      }
                      className="group flex items-center gap-4 text-left transition-transform duration-150 active:scale-[0.97]"
                    >
                      <span className="text-3xl font-semibold tracking-tight sm:text-5xl">
                        {s.title}
                      </span>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-colors duration-150 group-hover:bg-white/25">
                        <Plus className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Where you are: one dot per stop, tap to jump. */}
          <nav
            aria-label="Desk stops"
            className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-1 sm:right-6"
          >
            {STOPS.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={s.title ?? (i === 0 ? "Start" : "The whole desk")}
                aria-current={i === stop ? "step" : undefined}
                className="flex h-6 w-6 items-center justify-center"
              >
                <span
                  className={`block w-1.5 rounded-full transition-all duration-300 ${
                    i === stop
                      ? "h-5 bg-white"
                      : "h-1.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              </button>
            ))}
          </nav>
        </div>
      </section>

      <Sheet content={sheet} onClose={() => setSheet(null)} />
    </>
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
        <RoomWalk />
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

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  AMAZON_TAG,
  SETUP_GROUPS,
  SETUP_ITEMS,
  amazonLink,
  isSimilar,
  type SetupGroup,
  type SetupItem,
} from "@/content/setup";

const DEFAULT_TITLE = "Akash Yadav | Web & AI Systems Engineer";
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/* Items on the photo get a number, in list order, shared by dot and card. */
const NUMBERS = new Map<number, number>();
SETUP_ITEMS.forEach((item, i) => {
  if (item.spot) NUMBERS.set(i, NUMBERS.size + 1);
});

type Filter = "all" | SetupGroup;
const FILTERS: { id: Filter; title: string }[] = [
  { id: "all", title: "All" },
  ...SETUP_GROUPS.map((g) => ({ id: g.id as Filter, title: g.title })),
];

function BuyLink({
  item,
  className = "",
}: {
  item: SetupItem;
  className?: string;
}) {
  const link = amazonLink(item);
  if (!link) return null;
  const similar = isSimilar(item);
  return (
    <a
      href={link}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`group/link inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline underline-offset-4 ${className}`}
      aria-label={`${item.name}: ${similar ? "similar product" : "view"} on Amazon`}
    >
      {similar ? "Similar on Amazon" : "View on Amazon"}
      <ArrowUpRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
      />
    </a>
  );
}

function ItemDetail({ item }: { item: SetupItem }) {
  return (
    <>
      <p className="font-medium leading-snug">{item.name}</p>
      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
        {item.note}
      </p>
      <BuyLink item={item} className="mt-3" />
    </>
  );
}

/* Open the card away from the nearest edges so it stays on the photo. */
function cardPosition([x, y]: [number, number]): React.CSSProperties {
  const right = x > 55;
  const below = y <= 55;
  return {
    ...(right
      ? { right: `calc(${100 - x}% + 22px)` }
      : { left: `calc(${x}% + 22px)` }),
    ...(below
      ? { top: `calc(${y}% - 14px)` }
      : { bottom: `calc(${100 - y}% - 14px)` }),
    transformOrigin: `${right ? "right" : "left"} ${below ? "top" : "bottom"}`,
  };
}

const SetupClassic = () => {
  const [active, setActive] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "My desk setup | Akash Yadav";
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, []);

  /* Escape, or a tap outside the photo and the list, closes the open card. */
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    const onDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest("[data-setup-keep]"))
        setActive(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [active]);

  const hasLinks = Boolean(AMAZON_TAG) && SETUP_ITEMS.some((item) => item.asin);
  const highlight = hovered ?? active;
  const visible = useMemo(
    () =>
      SETUP_ITEMS.map((item, index) => ({ item, index })).filter(
        ({ item }) => filter === "all" || item.group === filter,
      ),
    [filter],
  );

  const toggle = (index: number) =>
    setActive((cur) => (cur === index ? null : index));

  const openFromList = (index: number) => {
    if (!SETUP_ITEMS[index].spot) return;
    toggle(index);
    /* On narrow screens the photo sits above the list: bring it into view. */
    if (window.innerWidth < 1024) {
      photoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeItem = active !== null ? SETUP_ITEMS[active] : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main id="main-content" className="pt-16">
          <div className="container max-w-6xl py-14 sm:py-20">
            <header className="max-w-2xl">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
                My desk setup
              </h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Everything on the desk where I build client systems and record
                content. Tap a number on the photo to see what it is.
              </p>
              {hasLinks && (
                <p className="mt-3 text-sm text-muted-foreground">
                  Some links are Amazon affiliate links. If you buy through them
                  I may earn a small commission, at no extra cost to you.
                </p>
              )}
            </header>

            <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
              {/* The photo: sticky beside the list on wide screens. */}
              <div className="lg:col-span-7">
                <div
                  ref={photoRef}
                  className="scroll-mt-24 lg:sticky lg:top-24"
                  data-setup-keep
                >
                  <div className="relative">
                    <img
                      src="/setup/desk.jpg"
                      alt="Akash's corner desk: LG ultrawide monitor on an arm, MacBook Air on a stand, white Kreo microphone on a boom arm, purple and white keyboard, star lights on the wall"
                      width={1600}
                      height={1067}
                      className="w-full rounded-2xl border border-border"
                      loading="eager"
                    />

                    {SETUP_ITEMS.map((item, index) => {
                      if (!item.spot) return null;
                      const [x, y] = item.spot;
                      const n = NUMBERS.get(index) ?? 0;
                      const on = highlight === index;
                      const dimmed = highlight !== null && !on;
                      return (
                        <motion.button
                          key={item.name}
                          type="button"
                          aria-label={`${n}. ${item.name}`}
                          aria-expanded={active === index}
                          onClick={() => toggle(index)}
                          onMouseEnter={() => setHovered(index)}
                          onMouseLeave={() => setHovered(null)}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{
                            opacity: dimmed ? 0.45 : 1,
                            y: 0,
                            scale: on ? 1.12 : 1,
                          }}
                          transition={{
                            opacity: { duration: 0.2 },
                            scale: { duration: 0.18, ease: EASE_OUT },
                            y: {
                              duration: 0.35,
                              ease: EASE_OUT,
                              delay: 0.2 + n * 0.04,
                            },
                          }}
                          whileTap={{ scale: 0.97 }}
                          style={{
                            left: `${x}%`,
                            top: `${y}%`,
                            x: "-50%",
                            translateY: "-50%",
                          }}
                          className={`absolute flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold shadow-md ring-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                            on
                              ? "bg-primary text-primary-foreground ring-primary"
                              : "bg-white/90 text-neutral-900 ring-black/10 backdrop-blur"
                          }`}
                        >
                          {n}
                        </motion.button>
                      );
                    })}

                    {/* Card beside the dot (tablet and up). */}
                    <AnimatePresence>
                      {activeItem?.spot && (
                        <motion.div
                          key={activeItem.name}
                          role="dialog"
                          aria-label={activeItem.name}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{
                            opacity: 0,
                            scale: 0.95,
                            transition: { duration: 0.14 },
                          }}
                          transition={{ duration: 0.18, ease: EASE_OUT }}
                          className="absolute z-10 hidden w-64 rounded-xl border border-border bg-background/95 p-4 shadow-xl backdrop-blur sm:block"
                          style={cardPosition(activeItem.spot)}
                        >
                          <ItemDetail item={activeItem} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Card under the photo (phones). */}
                  <div className="sm:hidden" aria-live="polite">
                    <AnimatePresence mode="wait">
                      {activeItem ? (
                        <motion.div
                          key={activeItem.name}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{
                            opacity: 0,
                            y: -4,
                            transition: { duration: 0.12 },
                          }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                          className="mt-3 rounded-xl border border-primary/40 p-4"
                        >
                          <ItemDetail item={activeItem} />
                        </motion.div>
                      ) : (
                        <motion.p
                          key="hint"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0, transition: { duration: 0.1 } }}
                          className="mt-3 text-sm text-muted-foreground"
                        >
                          Tap a number to see the item.
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* The list. */}
              <div className="lg:col-span-5" data-setup-keep>
                <div
                  role="tablist"
                  aria-label="Filter the setup"
                  className="flex flex-wrap gap-1"
                >
                  {FILTERS.map((f) => {
                    const on = filter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        role="tab"
                        aria-selected={on}
                        onClick={() => setFilter(f.id)}
                        className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors duration-150 ${
                          on
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {on && (
                          <motion.span
                            layoutId="setup-filter"
                            className="absolute inset-0 rounded-full bg-foreground/[0.07]"
                            transition={{ duration: 0.25, ease: EASE_OUT }}
                          />
                        )}
                        <span className="relative">{f.title}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                  "Similar" links go to the same kind of product where I am not
                  sure of my exact model.
                </p>

                {/* Keyed by filter: a new filter swaps the list and its rows fade in. */}
                <ul key={filter} className="mt-5 space-y-2">
                  {visible.map(({ item, index }, i) => {
                    const n = NUMBERS.get(index);
                    const on = highlight === index;
                    return (
                      <motion.li
                        key={item.name}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.25,
                          ease: EASE_OUT,
                          delay: i * 0.03,
                        }}
                        onMouseEnter={() => setHovered(index)}
                        onMouseLeave={() => setHovered(null)}
                        onClick={() => openFromList(index)}
                        className={`flex gap-3 rounded-xl border p-4 transition-colors duration-150 ${
                          n ? "cursor-pointer" : ""
                        } ${on ? "border-primary/50" : "border-border hover:border-foreground/20"}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold transition-colors duration-150 ${
                            n
                              ? on
                                ? "bg-primary text-primary-foreground"
                                : "border border-border text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          {n ?? "·"}
                        </span>
                        <span className="min-w-0 flex-1">
                          <ItemDetail item={item} />
                        </span>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <p className="mt-20 max-w-2xl text-muted-foreground leading-relaxed">
              Want a setup like this working for your business, not just your
              desk?{" "}
              <a
                href="/audit"
                className="font-medium text-primary hover:underline underline-offset-4"
              >
                Get a free automation audit
              </a>
              : 3 short questions, and I send you the first 3 things I would
              automate.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default SetupClassic;

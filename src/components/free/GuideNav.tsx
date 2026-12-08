import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronRight, Search } from "lucide-react";
import { CATEGORY_LABELS, CATEGORY_ORDER, ORDERED_GUIDES, type GuideCategory } from "@/content/freebies";
import { cn } from "@/lib/utils";

/* Docs-style list of every guide, grouped by category, with a filter box. */
const GuideNav = ({
  currentSlug,
  onNavigate,
  headerAction,
}: {
  currentSlug?: string;
  onNavigate?: () => void;
  /* Sits beside the search box (the hide-sidebar button). */
  headerAction?: ReactNode;
}) => {
  const [query, setQuery] = useState("");
  const currentCategory = ORDERED_GUIDES.find((g) => g.slug === currentSlug)?.category;
  /* On a guide only its own group starts open; on the index every group does. */
  const [open, setOpen] = useState<Set<GuideCategory>>(
    () => new Set(currentCategory ? [currentCategory] : CATEGORY_ORDER),
  );
  const toggle = (c: GuideCategory) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(c)) next.delete(c);
      else next.add(c);
      return next;
    });

  /* Moving to a guide in another group opens that group. */
  useEffect(() => {
    if (currentCategory) setOpen((prev) => (prev.has(currentCategory) ? prev : new Set(prev).add(currentCategory)));
  }, [currentCategory]);
  const activeRef = useRef<HTMLAnchorElement | null>(null);

  const q = query.trim().toLowerCase();
  const groups = useMemo(
    () =>
      CATEGORY_ORDER.map((category) => ({
        category,
        guides: ORDERED_GUIDES.filter(
          (g) =>
            g.category === category &&
            (!q || `${g.title} ${g.keyword} ${g.summary}`.toLowerCase().includes(q)),
        ),
      })).filter((group) => group.guides.length > 0),
    [q],
  );

  /* Keep the open guide visible in a long sidebar. */
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest" });
  }, [currentSlug]);

  return (
    <nav aria-label="Free guides" className="text-sm">
      <div className="flex items-center gap-2">
      <label className="relative block flex-1">
        <span className="sr-only">Search guides</span>
        <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search guides"
          className="h-9 w-full border border-border bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
        />
      </label>
      {headerAction}
      </div>

      <Link
        to="/free"
        onClick={onNavigate}
        className={cn(
          "mt-6 block border-l-2 py-1.5 pl-3 transition-colors",
          !currentSlug
            ? "border-primary font-medium text-primary"
            : "border-transparent text-muted-foreground hover:text-foreground",
        )}
      >
        All guides
      </Link>

      {groups.map(({ category, guides }) => {
        /* A search shows every match, whatever is collapsed. */
        const expanded = !!q || open.has(category);
        const listId = `nav-${category}`;
        return (
          <div key={category} className="mt-3">
            <button
              type="button"
              onClick={() => toggle(category)}
              aria-expanded={expanded}
              aria-controls={listId}
              disabled={!!q}
              className="flex w-full items-center justify-between gap-2 py-1.5 pl-3 pr-1 text-left font-semibold text-foreground transition-colors hover:text-primary disabled:hover:text-foreground"
            >
              <span>{CATEGORY_LABELS[category].title}</span>
              <span className="flex items-center gap-2 font-normal text-muted-foreground">
                <span className="text-xs tabular-nums">{guides.length}</span>
                <ChevronRight
                  aria-hidden="true"
                  className={cn("h-4 w-4 transition-transform duration-200 ease-out", expanded && "rotate-90")}
                />
              </span>
            </button>
            {/* Height animates through grid rows 0fr to 1fr. */}
            <div
              id={listId}
              className={cn(
                "grid transition-[grid-template-rows] duration-200 ease-out",
                expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <ul className="overflow-hidden border-l border-border" aria-hidden={!expanded || undefined}>
                {guides.map((g) => {
                  const active = g.slug === currentSlug;
                  return (
                    <li key={g.slug}>
                      <NavLink
                        to={`/free/${g.slug}`}
                        onClick={onNavigate}
                        tabIndex={expanded ? undefined : -1}
                        ref={active ? activeRef : undefined}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "-ml-px block border-l-2 py-1.5 pl-3 pr-2 leading-snug transition-colors duration-150",
                          active
                            ? "border-primary font-medium text-primary"
                            : "border-transparent text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                        )}
                      >
                        {g.title}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        );
      })}

      {groups.length === 0 && <p className="mt-6 pl-3 text-muted-foreground">No guide matches "{query}".</p>}
    </nav>
  );
};

export default GuideNav;

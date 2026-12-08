import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search } from "lucide-react";
import { CATEGORY_LABELS, CATEGORY_ORDER, ORDERED_GUIDES } from "@/content/freebies";
import { cn } from "@/lib/utils";

/* Docs-style list of every guide, grouped by category, with a filter box. */
const GuideNav = ({ currentSlug, onNavigate }: { currentSlug?: string; onNavigate?: () => void }) => {
  const [query, setQuery] = useState("");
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
      <label className="relative block">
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

      {groups.map(({ category, guides }) => (
        <div key={category} className="mt-6">
          <p className="pl-3 font-semibold text-foreground">{CATEGORY_LABELS[category].title}</p>
          <ul className="mt-2 border-l border-border">
            {guides.map((g) => {
              const active = g.slug === currentSlug;
              return (
                <li key={g.slug}>
                  <NavLink
                    to={`/free/${g.slug}`}
                    onClick={onNavigate}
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
      ))}

      {groups.length === 0 && <p className="mt-6 pl-3 text-muted-foreground">No guide matches "{query}".</p>}
    </nav>
  );
};

export default GuideNav;

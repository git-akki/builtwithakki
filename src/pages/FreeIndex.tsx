import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DocsShell from "@/components/free/DocsShell";
import { CATEGORY_LABELS, CATEGORY_ORDER, GUIDES } from "@/content/freebies";

const DEFAULT_TITLE = "Akash Yadav | Web & AI Systems Engineer";

const FreeIndex = () => {
  useEffect(() => {
    document.title = "Free guides for founders | Akash Yadav";
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, []);

  const groups = CATEGORY_ORDER.map((category) => ({
    category,
    guides: GUIDES.filter((g) => g.category === category),
  })).filter((g) => g.guides.length > 0);

  const toc = groups.map(({ category }) => ({ id: `cat-${category}`, label: CATEGORY_LABELS[category].title }));

  return (
    <DocsShell mobileTitle="All guides" toc={toc}>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Free guides for founders</h1>
      <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
        Every guide from the reels, step by step. No email needed. Each one was checked against
        the tool's own help pages.
      </p>
      <p className="mt-3 text-sm text-muted-foreground">{GUIDES.length} guides</p>

      {groups.map(({ category, guides }) => {
        const label = CATEGORY_LABELS[category];
        return (
          <section key={category} id={`cat-${category}`} className="mt-14 scroll-mt-32" aria-labelledby={`h-${category}`}>
            <h2 id={`h-${category}`} className="text-xl font-semibold">
              {label.title}
            </h2>
            <p className="mt-1 text-muted-foreground">{label.intro}</p>
            <ul className="mt-5 divide-y divide-border border-y border-border">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link to={`/free/${g.slug}`} className="group flex items-start gap-4 py-4">
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium leading-snug text-foreground group-hover:text-primary transition-colors duration-150">
                        {g.title}
                      </span>
                      <span className="mt-1 block text-sm text-muted-foreground leading-relaxed">{g.summary}</span>
                    </span>
                    <span className="hidden sm:block shrink-0 pt-0.5 text-sm text-muted-foreground">{g.time}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-primary"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </DocsShell>
  );
};

export default FreeIndex;

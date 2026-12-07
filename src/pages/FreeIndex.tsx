import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CATEGORY_LABELS, CATEGORY_ORDER, GUIDES } from "@/content/freebies";

const DEFAULT_TITLE = "Akash Yadav | Web & AI Systems Engineer";

const FreeIndex = () => {
  useEffect(() => {
    document.title = "Free guides for founders | Akash Yadav";
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content" className="pt-16">
        <div className="container max-w-4xl py-16 sm:py-24">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Free guides for founders</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Every guide from the reels, step by step. No email needed. Each one was checked
            against the tool's own help pages.
          </p>

          {CATEGORY_ORDER.map((category) => {
            const guides = GUIDES.filter((g) => g.category === category);
            if (guides.length === 0) return null;
            const label = CATEGORY_LABELS[category];
            return (
              <section key={category} className="mt-16" aria-labelledby={`cat-${category}`}>
                <h2 id={`cat-${category}`} className="text-xl font-semibold">
                  {label.title}
                </h2>
                <p className="mt-1 text-muted-foreground">{label.intro}</p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link
                        to={`/free/${g.slug}`}
                        className="group flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/60"
                      >
                        <span className="font-semibold leading-snug text-foreground">{g.title}</span>
                        <span className="mt-2 text-sm text-muted-foreground leading-relaxed">{g.summary}</span>
                        <span className="mt-auto pt-4 flex items-center justify-between text-sm text-muted-foreground">
                          <span>{[g.time, g.cost].filter(Boolean).join(" · ")}</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FreeIndex;

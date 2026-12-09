import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  AMAZON_TAG,
  SETUP_GROUPS,
  SETUP_ITEMS,
  amazonLink,
} from "@/content/setup";

const DEFAULT_TITLE = "Akash Yadav | Web & AI Systems Engineer";

const Setup = () => {
  useEffect(() => {
    document.title = "My desk setup | Akash Yadav";
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, []);

  /* The disclosure shows only once links carry the affiliate store id. */
  const hasLinks = Boolean(AMAZON_TAG) && SETUP_ITEMS.some((item) => item.asin);
  const groups = SETUP_GROUPS.map((g) => ({
    ...g,
    items: SETUP_ITEMS.filter((i) => i.group === g.id),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content" className="pt-16">
        <div className="container max-w-3xl py-16 sm:py-24">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            My desk setup
          </h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Everything on the desk where I build client systems and record
            content.
          </p>
          {hasLinks && (
            <p className="mt-3 text-sm text-muted-foreground">
              Some links are Amazon affiliate links. If you buy through them I
              may earn a small commission, at no extra cost to you.
            </p>
          )}

          <img
            src="/setup/desk.jpg"
            alt="Akash's corner desk: LG ultrawide monitor on an arm, MacBook Pro on a stand, white microphone on a boom arm, purple and white keyboard, star lights on the wall"
            width={1600}
            height={1067}
            className="mt-10 w-full rounded-xl border border-border"
            loading="eager"
          />

          {groups.map((group) => (
            <section
              key={group.id}
              className="mt-14"
              aria-labelledby={`setup-${group.id}`}
            >
              <h2 id={`setup-${group.id}`} className="text-xl font-semibold">
                {group.title}
              </h2>
              <ul className="mt-5 divide-y divide-border border-y border-border">
                {group.items.map((item) => {
                  const link = amazonLink(item);
                  return (
                    <li key={item.name} className="flex items-start gap-4 py-4">
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium leading-snug">
                          {item.name}
                        </span>
                        <span className="mt-1 block text-sm text-muted-foreground leading-relaxed">
                          {item.note}
                        </span>
                      </span>
                      {link && (
                        <a
                          href={link}
                          target="_blank"
                          rel="sponsored nofollow noopener noreferrer"
                          className="group shrink-0 inline-flex items-center gap-1 pt-0.5 text-sm font-medium text-primary hover:underline underline-offset-4"
                          aria-label={`${item.name} on Amazon`}
                        >
                          Amazon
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
            </section>
          ))}

          <p className="mt-16 text-muted-foreground leading-relaxed">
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
  );
};

export default Setup;

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Copy } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuditForm from "@/components/AuditForm";
import NotFound from "@/pages/NotFound";
import { findGuide, type GuideStep } from "@/content/freebies";
import { track } from "@/lib/analytics";

const DEFAULT_TITLE = "Akash Yadav | Web & AI Systems Engineer";

function CodeBlock({ code, slug, step }: { code: string; slug: string; step: number }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      track("guide_copy", { slug, step });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard blocked (insecure context or permissions): the text stays selectable. */
    }
  };

  return (
    <div className="relative mt-4 rounded-lg border border-border bg-card">
      <pre className="overflow-x-auto p-4 pr-14 text-sm leading-relaxed font-mono whitespace-pre-wrap break-words">
        <code>{code}</code>
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy to clipboard"}
        className="absolute top-2 right-2 inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
      >
        {copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  );
}

function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\s*\n/).map((para, i) => (
        <p key={i} className="mt-2 first:mt-0">
          {para}
        </p>
      ))}
    </>
  );
}

function Step({ step, index, slug }: { step: GuideStep; index: number; slug: string }) {
  return (
    <li className="grid grid-cols-[2.5rem_1fr] gap-x-4">
      <span aria-hidden="true" className="text-2xl font-bold text-primary tabular-nums leading-tight">
        {index + 1}
      </span>
      <div className="min-w-0">
        <h3 className="text-lg font-semibold text-foreground leading-snug">{step.title}</h3>
        <div className="mt-2 text-muted-foreground leading-relaxed">
          <Paragraphs text={step.body} />
        </div>
        {step.code && <CodeBlock code={step.code} slug={slug} step={index + 1} />}
      </div>
    </li>
  );
}

const FreeGuide = () => {
  const { slug } = useParams();
  const guide = findGuide(slug);

  useEffect(() => {
    if (!guide) return;
    document.title = `${guide.title} | Free guide`;
    track("guide_view", { slug: guide.slug, category: guide.category });
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [guide]);

  if (!guide) return <NotFound />;

  const meta = [guide.time, guide.cost].filter(Boolean).join(" · ");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content" className="pt-16">
        <article className="container max-w-2xl py-16 sm:py-24">
          <Link
            to="/free"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            All free guides
          </Link>

          <h1 className="mt-8 text-3xl sm:text-4xl font-bold tracking-tight leading-tight">{guide.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{guide.summary}</p>
          {meta && <p className="mt-4 text-sm text-muted-foreground">{meta}</p>}

          {guide.youNeed && guide.youNeed.length > 0 && (
            <section className="mt-10">
              <h2 className="text-sm font-semibold text-foreground">You need</h2>
              <ul className="mt-3 space-y-1.5 text-muted-foreground">
                {guide.youNeed.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-primary">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-12">
            <h2 className="sr-only">Steps</h2>
            <ol className="space-y-10">
              {guide.steps.map((step, i) => (
                <Step key={i} step={step} index={i} slug={guide.slug} />
              ))}
            </ol>
          </section>

          {guide.proof && (
            <section className="mt-14 border-l-2 border-primary pl-5">
              <h2 className="text-sm font-semibold text-foreground">From our own work</h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">{guide.proof}</p>
            </section>
          )}

          {guide.watchOut && guide.watchOut.length > 0 && (
            <section className="mt-14">
              <h2 className="text-xl font-semibold">Watch out</h2>
              <ul className="mt-4 space-y-3 text-muted-foreground leading-relaxed">
                {guide.watchOut.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-primary">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-14 text-sm text-muted-foreground leading-relaxed">
            <p>
              Menu names change often. If a label on your screen is a little different, look
              for the closest match.
            </p>
            <h2 className="mt-6 font-semibold text-foreground">Sources, checked {formatDate(guide.checked)}</h2>
            <ul className="mt-2 space-y-1">
              {guide.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <div className="border-t border-border">
          <AuditForm
            source={`guide-${guide.slug}`}
            heading="Want us to look at your setup?"
            intro="Answer three questions. Within 48 hours we send you a short written list of the first three things we would automate in your business."
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default FreeGuide;

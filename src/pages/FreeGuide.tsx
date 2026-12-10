import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Copy } from "lucide-react";
import AuditForm from "@/components/AuditForm";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { ClaudeMark, GeminiMark, OpenAIMark } from "@/components/free/BrandMarks";
import DocsShell, { type TocItem } from "@/components/free/DocsShell";
import NotFound from "@/pages/NotFound";
import { CATEGORY_LABELS, ORDERED_GUIDES, findGuide, guidePrompt, type Guide, type GuideStep } from "@/content/freebies";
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

/* Copy-for-AI button: the AI marks say what it is for, the copy icon says what it does.
   Label fades in on the right on hover, fades out on leave (also shown after a tap). */
function CopyForAI({ guide }: { guide: Guide }) {
  const [hover, setHover] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(guidePrompt(guide));
      setCopied(true);
      track("guide_copy_ai", { slug: guide.slug });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard blocked: leave the button as it was. */
    }
  };

  return (
    <TooltipPrimitive.Root open={hover || copied} onOpenChange={setHover} delayDuration={150}>
      <TooltipPrimitive.Trigger asChild>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy this guide for ChatGPT, Claude or Gemini"}
          className="inline-flex h-9 items-center gap-2.5 border border-border px-2.5 text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
        >
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <OpenAIMark className="h-3.5 w-3.5 text-foreground" />
            <ClaudeMark className="h-3.5 w-3.5" />
            <GeminiMark className="h-3.5 w-3.5" />
          </span>
          <span aria-hidden="true" className="h-4 w-px bg-border" />
          {copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
        </button>
      </TooltipPrimitive.Trigger>
      <TooltipPrimitive.Content
        side="right"
        sideOffset={8}
        collisionPadding={12}
        className="z-50 border border-border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 duration-150 ease-out data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-100"
      >
        {copied ? "Copied. Paste it in your AI chat" : "Copy for your AI chat"}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Root>
  );
}

function Step({ step, index, slug }: { step: GuideStep; index: number; slug: string }) {
  return (
    <li id={`step-${index + 1}`} className="grid scroll-mt-32 grid-cols-[2.5rem_1fr] gap-x-4">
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

  const meta = [guide.time, guide.cost, `Checked ${formatDate(guide.checked)}`].filter(Boolean);
  const position = ORDERED_GUIDES.findIndex((g) => g.slug === guide.slug);
  const prev = position > 0 ? ORDERED_GUIDES[position - 1] : undefined;
  const next = position < ORDERED_GUIDES.length - 1 ? ORDERED_GUIDES[position + 1] : undefined;
  const hasNeed = !!guide.youNeed && guide.youNeed.length > 0;
  const hasWatch = !!guide.watchOut && guide.watchOut.length > 0;

  const toc: TocItem[] = [
    ...(hasNeed ? [{ id: "you-need", label: "You need" }] : []),
    ...guide.steps.map((s, i) => ({ id: `step-${i + 1}`, label: `${i + 1}. ${s.title}` })),
    ...(guide.proof ? [{ id: "proof", label: "From our own work" }] : []),
    ...(hasWatch ? [{ id: "watch-out", label: "Watch out" }] : []),
    { id: "sources", label: "Sources" },
  ];

  return (
    <DocsShell
      currentSlug={guide.slug}
      mobileTitle={guide.title}
      toc={toc}
      after={
        <div className="border-t border-border">
          <AuditForm
            source={`guide-${guide.slug}`}
            heading="Want us to look at your setup?"
            intro="Answer three questions. Within 48 hours we send you a short written list of the first three things we would automate in your business."
          />
        </div>
      }
    >
      <article>
        <div className="flex items-center justify-between gap-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link to="/free" className="hover:text-foreground transition-colors">
            Free guides
          </Link>
          <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
          <span>{CATEGORY_LABELS[guide.category].title}</span>
        </nav>
          <div className="sm:hidden">
            <CopyForAI guide={guide} />
          </div>
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">{guide.title}</h1>
          {/* Top right of the title, where docs sites put "Copy page": next to what it copies. */}
          <div className="hidden shrink-0 pt-1.5 sm:block">
            <CopyForAI guide={guide} />
          </div>
        </div>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{guide.summary}</p>
        <p className="mt-4 flex flex-wrap gap-x-2 text-sm text-muted-foreground">
          {meta.map((m, i) => (
            <span key={m} className="whitespace-nowrap">
              {m}
              {i < meta.length - 1 && <span aria-hidden="true" className="ml-2">·</span>}
            </span>
          ))}
        </p>


        {hasNeed && (
          <section id="you-need" className="mt-10 scroll-mt-32 border border-border bg-card p-5">
            <h2 className="text-sm font-semibold text-foreground">You need</h2>
            <ul className="mt-3 space-y-1.5 text-muted-foreground">
              {guide.youNeed!.map((item) => (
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
          <section id="proof" className="mt-14 scroll-mt-32 border-l-2 border-primary pl-5">
            <h2 className="text-sm font-semibold text-foreground">From our own work</h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">{guide.proof}</p>
          </section>
        )}

        {hasWatch && (
          <section id="watch-out" className="mt-14 scroll-mt-32">
            <h2 className="text-xl font-semibold">Watch out</h2>
            <ul className="mt-4 space-y-3 text-muted-foreground leading-relaxed">
              {guide.watchOut!.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-primary">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section id="sources" className="mt-14 scroll-mt-32 text-sm text-muted-foreground leading-relaxed">
          <p>
            Menu names change often. If a label on your screen is a little different, look for the
            closest match.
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

        <nav aria-label="More guides" className="mt-14 grid gap-4 sm:grid-cols-2">
          {prev ? (
            <Link to={`/free/${prev.slug}`} className="group border border-border p-4 transition-colors duration-150 hover:border-primary/60">
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" /> Previous
              </span>
              <span className="mt-1 block font-medium leading-snug group-hover:text-primary">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={`/free/${next.slug}`} className="group border border-border p-4 text-right transition-colors duration-150 hover:border-primary/60">
              <span className="flex items-center justify-end gap-1.5 text-sm text-muted-foreground">
                Next <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1 block font-medium leading-snug group-hover:text-primary">{next.title}</span>
            </Link>
          )}
        </nav>
      </article>
    </DocsShell>
  );
};

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default FreeGuide;

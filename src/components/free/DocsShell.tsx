import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import GuideNav from "./GuideNav";
import { cn } from "@/lib/utils";

export interface TocItem {
  id: string;
  label: string;
}

/* Highlights the section currently at the top of the screen. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | undefined>(ids[0]);
  const key = ids.join("|");

  useEffect(() => {
    if (ids.length === 0) return;
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        const first = ids.find((id) => visible.get(id));
        if (first) setActive(first);
      },
      { rootMargin: "-96px 0px -65% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return active;
}

interface DocsShellProps {
  children: ReactNode;
  currentSlug?: string;
  /* Shown on phones next to the menu button. */
  mobileTitle: string;
  toc?: TocItem[];
  /* Shown above "On this page" (the guide's copy-for-AI button). */
  tocTop?: ReactNode;
  /* Full-width content under the docs grid (the audit form). */
  after?: ReactNode;
}

const DocsShell = ({ children, currentSlug, mobileTitle, toc = [], tocTop, after }: DocsShellProps) => {
  const [open, setOpen] = useState(false);
  /* Desktop: the sidebar can be hidden for a wider reading column. Remembered per browser. */
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem("free-sidebar") === "hidden";
    } catch {
      return false;
    }
  });
  const setSidebar = (hidden: boolean) => {
    setCollapsed(hidden);
    try {
      localStorage.setItem("free-sidebar", hidden ? "hidden" : "shown");
    } catch {
      /* private mode: just do not remember */
    }
  };
  const { pathname } = useLocation();
  const active = useActiveSection(toc.map((t) => t.id));

  /* New guide: start at the top and close the phone menu. */
  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main-content" className="pt-16">
        <div className="sticky top-16 z-40 border-b border-border bg-background/95 backdrop-blur lg:hidden">
          <div className="container flex h-12 items-center gap-3">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap border border-border px-3 text-sm font-medium transition-transform active:scale-[0.97]"
                >
                  <Menu className="h-4 w-4" />
                  Browse guides
                </button>
              </SheetTrigger>
              <SheetContent side="left" onOpenAutoFocus={(e) => e.preventDefault()} className="w-[85vw] max-w-sm overflow-y-auto p-6 pt-12">
                <SheetTitle className="sr-only">Free guides</SheetTitle>
                <GuideNav currentSlug={currentSlug} onNavigate={() => setOpen(false)} />
              </SheetContent>
            </Sheet>
            <span className="truncate text-sm text-muted-foreground">{mobileTitle}</span>
          </div>
        </div>

        <div className="container max-w-[88rem]">
          <div
            className={cn(
              "lg:grid lg:gap-12 lg:transition-[grid-template-columns] lg:duration-300 lg:ease-out",
              collapsed
                ? "lg:grid-cols-[2.25rem_minmax(0,1fr)] xl:grid-cols-[2.25rem_minmax(0,1fr)_13rem]"
                : "lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_13rem]",
            )}
          >
            <aside className="hidden min-w-0 lg:block">
              {collapsed ? (
                <div className="sticky top-16 py-10">
                  <button
                    type="button"
                    onClick={() => setSidebar(false)}
                    aria-label="Show all guides"
                    title="Show all guides"
                    className="inline-flex h-9 w-9 items-center justify-center border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <PanelLeftOpen className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r border-border py-10 pr-6">
                  <GuideNav
                    currentSlug={currentSlug}
                    headerAction={
                      <button
                        type="button"
                        onClick={() => setSidebar(true)}
                        aria-label="Hide sidebar"
                        title="Hide sidebar"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        <PanelLeftClose className="h-4 w-4" />
                      </button>
                    }
                  />
                </div>
              )}
            </aside>

            <div className="min-w-0 py-10 sm:py-14">
              <div className="mx-auto max-w-2xl">{children}</div>
            </div>

            {toc.length > 0 ? (
              <aside className="hidden xl:block">
                <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto py-10 text-sm">
                  {tocTop && <div className="mb-6">{tocTop}</div>}
                  <p className="font-semibold text-foreground">On this page</p>
                  <ul className="mt-3 border-l border-border">
                    {toc.map((t) => (
                      <li key={t.id}>
                        <a
                          href={`#${t.id}`}
                          className={cn(
                            "-ml-px block border-l-2 py-1 pl-3 leading-snug transition-colors duration-150",
                            active === t.id
                              ? "border-primary text-foreground"
                              : "border-transparent text-muted-foreground hover:text-foreground",
                          )}
                        >
                          {t.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            ) : (
              <div className="hidden xl:block" />
            )}
          </div>
        </div>

        {after}
      </main>
      <Footer />
    </div>
  );
};

export default DocsShell;

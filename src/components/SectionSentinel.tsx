import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";

/**
 * Records that a visitor reached a section, once per page load.
 *
 * This is a zero-height marker at the top of the section rather than an
 * observer on the section itself, because a threshold-based observer cannot
 * work here: Case Studies is 3,018px tall on a 812px phone, so it can never be
 * 50% visible and a 0.5 threshold would never fire for the section whose reach
 * matters most. A marker plus a bottom rootMargin asks a question that always
 * has an answer: did the top of this section come up past 40% of the viewport.
 */
const SectionSentinel = ({ name }: { name: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        track("section_view", { section: name });
        observer.disconnect();
      },
      { rootMargin: "0px 0px -60% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [name]);

  return <div ref={ref} aria-hidden="true" className="h-0" />;
};

export default SectionSentinel;

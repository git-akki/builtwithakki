/* Opening buildwithakash.in/#audit (or /audit) should land on the form. The browser
   tries to jump to #audit before React has drawn the page, finds nothing, and stays at
   the top. This scrolls once the target exists, and keeps it in place for a moment while
   images and fonts above it load and push it down. Any scroll by the visitor stops it. */
export function scrollToHashOnLoad(): () => void {
  const fromPath = window.location.pathname.replace(/\/+$/, "") === "/audit" ? "audit" : "";
  const id = decodeURIComponent(window.location.hash.slice(1)) || fromPath;
  if (!id) return () => {};

  const stopEvents = ["wheel", "touchstart", "keydown", "mousedown"] as const;
  let done = false;
  const stop = () => {
    done = true;
    clearInterval(timer);
    stopEvents.forEach((e) => window.removeEventListener(e, stop));
  };
  stopEvents.forEach((e) => window.addEventListener(e, stop, { passive: true }));

  const started = Date.now();
  const timer = window.setInterval(() => {
    if (done) return;
    const target = document.getElementById(id);
    if (target && Math.abs(target.getBoundingClientRect().top) > 2) {
      /* Instant, not smooth: the page sets scroll-behavior: smooth, and restarting a
         7,000px smooth scroll every 100 ms never arrives. */
      window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top, behavior: "instant" });
    }
    if (Date.now() - started > 3000) stop();
  }, 100);

  return stop;
}

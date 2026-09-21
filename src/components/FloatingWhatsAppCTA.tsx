import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowUpRight, X } from "lucide-react";
import { track } from "@/lib/analytics";

export default function FloatingWhatsAppCTA() {
  const [dismissed, setDismissed] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("whatsapp_cta_dismissed") === "true") {
        setDismissed(true);
      }
    } catch (e) {}

    const onScroll = () => {
      if (window.scrollY > 150) {
        setHasScrolled(true);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleDismiss = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDismissed(true);
    try {
      sessionStorage.setItem("whatsapp_cta_dismissed", "true");
    } catch (e) {}
    track("whatsapp_cta_dismissed", { source: "floating_widget" });
  };

  const handleClick = () => {
    track("cta_click", { source: "floating_whatsapp_ai" });
  };

  const whatsappUrl =
    "https://wa.me/917905399750?text=Hi%20Akash!%20Testing%20your%20WhatsApp%20AI%20system%20from%20buildwithakash.in.%20Can%20you%20audit%20my%20site%3F";

  if (dismissed || !hasScrolled) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 max-w-[280px] sm:max-w-xs group"
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="relative flex items-center gap-3.5 p-3 pr-8 rounded-2xl bg-zinc-950/90 hover:bg-zinc-900/95 backdrop-blur-xl border border-emerald-500/30 hover:border-emerald-500/60 shadow-2xl shadow-emerald-950/40 hover:shadow-emerald-900/40 transition-all duration-300 no-underline text-left"
        >
          {/* WhatsApp / AI Pulse Icon Container */}
          <div className="relative flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform duration-300">
            {/* WhatsApp SVG */}
            <svg
              className="w-6 h-6 fill-current text-emerald-400"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.299.144.347.491 1.2.534 1.288.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.861.174.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564c.174.087.289.13.332.203.043.072.043.419-.101.824z" />
            </svg>

            {/* Radar Pulsing Live Dot */}
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-zinc-950"></span>
            </span>
          </div>

          {/* Copy */}
          <div className="flex-1 min-w-0 pr-1">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
                Live WhatsApp AI
              </span>
              <Sparkles className="w-3 h-3 text-emerald-400/80" />
            </div>
            <div className="text-xs font-bold text-white flex items-center gap-1 mt-0.5">
              <span>Test Site Audit & Bot</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div className="text-[10px] text-zinc-400 truncate mt-0.5">
              Try /audit or send a voice note
            </div>
          </div>

          {/* Close / Dismiss Button */}
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss WhatsApp AI Badge"
            className="absolute top-2 right-2 p-1 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 rounded-full transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </a>
      </motion.div>
    </AnimatePresence>
  );
}

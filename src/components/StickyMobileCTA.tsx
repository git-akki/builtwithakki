import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar } from "lucide-react";
import { track } from "@/lib/analytics";

const StickyMobileCTA = () => {
    const [pastHero, setPastHero] = useState(false);
    const [atDestination, setAtDestination] = useState(false);

    useEffect(() => {
        const handleScroll = () => setPastHero(window.scrollY > 500);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    /* The bar is a shortcut to the booking section, so it has nothing left to
       offer once that section is on screen. At the footer it is worse than
       redundant: fixed at bottom-6 over a 193px footer, it covered the link
       row and the copyright entirely. Hide it for both. */
    useEffect(() => {
        const targets = [
            document.getElementById("book-call"),
            document.querySelector("footer"),
        ].filter(Boolean) as Element[];

        if (targets.length === 0) return;

        const onScreen = new Set<Element>();
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) onScreen.add(entry.target);
                else onScreen.delete(entry.target);
            });
            setAtDestination(onScreen.size > 0);
        });

        targets.forEach((target) => observer.observe(target));
        return () => observer.disconnect();
    }, []);

    const scrollToBooking = () => {
        track("cta_click", { source: "sticky-mobile" });
        document.getElementById("book-call")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <AnimatePresence>
            {pastHero && !atDestination && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed left-4 right-4 z-50 md:hidden"
                    style={{ bottom: "calc(1.5rem + env(safe-area-inset-bottom))" }}
                >
                    <div className="flex items-center justify-between gap-3 p-2 pl-5 bg-card/90 backdrop-blur-lg border border-primary rounded-md shadow-xl shadow-primary/10">
                        <span className="text-sm font-bold text-foreground">
                            Let's build this.
                        </span>
                        <button
                            onClick={scrollToBooking}
                            className="btn-premium btn btn-sm btn-solid font-bold"
                        >
                            <Calendar className="w-4 h-4" aria-hidden="true" />
                            Book Call
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default StickyMobileCTA;

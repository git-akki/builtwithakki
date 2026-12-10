import { useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { Calendar, ArrowUpRight } from "lucide-react";
import { fadeInUp, staggerContainer } from "../utils/animations";
import { attributionSource, getAttribution } from "@/lib/attribution";
import { loadCalEmbed } from "@/lib/calEmbed";
import { track } from "@/lib/analytics";

/* Cal.com carries UTMs through to the booking webhook, so a booked call can be
   traced back to the reel that produced it. Defaults to live Cal.com schedule. */
const CAL_LINK =
  (import.meta.env.VITE_CAL_LINK as string | undefined) ||
  "https://cal.com/akash-yadav-xfz9ms/automation-audit";
const CAL_FALLBACK_LINK = "https://cal.com/akash-yadav-xfz9ms/automation-audit";
const CAL_NAMESPACE = "book-call";

/* "https://cal.com/akash-yadav-xfz9ms/automation-audit" -> "akash-yadav-xfz9ms/automation-audit" */
const calEventPath = CAL_LINK ? new URL(CAL_LINK).pathname.replace(/^\//, "") : "akash-yadav-xfz9ms/automation-audit";

const BookCall = () => {
  useEffect(() => {
    if (!CAL_LINK) return;
    const cal = loadCalEmbed(CAL_NAMESPACE);
    cal?.("ui", {
      hideEventTypeDetails: false,
      layout: "month_view",
    });
    /* Namespaced subscription: the top-level Cal object does not carry this
       namespace's events, so the handler has to hang off cal itself. */
    cal?.("on", {
      action: "bookingSuccessful",
      callback: () => track("calcom_booked"),
    });
  }, []);

  const openCalFallback = () => {
    window.open(CAL_LINK || CAL_FALLBACK_LINK, "_blank", "noopener,noreferrer");
  };

  /* Fires on the button itself rather than from the embed, because the Cal
     popup is opened by embed.js's own listener via data-cal-link and there is
     no React handler on that path. */
  const trackBookingIntent = () => track("calcom_open", { path: "cal" });

  /* Same UTM/source data withAttribution() used to append to the outbound
     link — now passed as embed config so the popup's booking URL carries it. */
  const attr = getAttribution();
  const calConfig = {
    layout: "month_view",
    ...(attr.source ? { utm_source: attr.source } : {}),
    ...(attr.medium ? { utm_medium: attr.medium } : {}),
    ...(attr.campaign ? { utm_campaign: attr.campaign } : {}),
    ...(attr.content ? { utm_content: attr.content } : {}),
    "metadata[source]": attributionSource("book-call"),
  };

  return (
    <section id="book-call" className="py-24 sm:py-32">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer as unknown as Variants}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-lg bg-gradient-to-br from-card via-card to-primary/5 border border-border p-8 sm:p-12 lg:p-16"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

          <motion.div variants={staggerContainer as unknown as Variants} className="relative z-10 max-w-3xl">
            <motion.div variants={fadeInUp as unknown as Variants} className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-primary bg-primary/10 mb-6">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Let's talk
              </span>
            </motion.div>

            <motion.h2 variants={fadeInUp as unknown as Variants} className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Got something worth building?
            </motion.h2>

            <motion.p variants={fadeInUp as unknown as Variants} className="text-lg text-muted-foreground mb-8 max-w-2xl">
              A 30-minute call. No pitch deck, no pressure —
              just a straight conversation about what you're trying to build.
            </motion.p>

            <motion.div variants={staggerContainer as unknown as Variants} className="flex flex-col sm:flex-row gap-4">
              {/* Opens the Cal.com booking modal in place via data-cal-link.
                  If the embed script is blocked, falls back to a clean new-tab Cal.com link. */}
              <motion.button
                variants={fadeInUp as unknown as Variants}
                onClick={() => {
                  trackBookingIntent();
                  if (!window.Cal) openCalFallback();
                }}
                data-cal-namespace={CAL_NAMESPACE}
                data-cal-link={calEventPath}
                data-cal-config={JSON.stringify(calConfig)}
                className="btn-premium btn btn-lg btn-solid btn-arrow font-semibold w-full sm:w-auto"
              >
                <span className="btn-label">Schedule a Call</span>
                <span className="btn-arrow-icon" aria-hidden="true">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </motion.button>

              <motion.a
                variants={fadeInUp as unknown as Variants}
                href="mailto:work.17akki.akash@gmail.com"
                className="btn btn-lg btn-outline btn-arrow w-full sm:w-auto"
              >
                <span className="btn-label">Or Email Me</span>
                <span className="btn-arrow-icon" aria-hidden="true">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </motion.a>
            </motion.div>

            <motion.div variants={fadeInUp as unknown as Variants} className="mt-10 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">
                What to expect:
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                {[
                  "30-minute call, no prep needed",
                  "Straight answer on scope & cost",
                  "Real examples from past builds",
                  "No obligation either way",
                ].map((item, index) => (
                  <motion.span variants={fadeInUp as unknown as Variants} key={index} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookCall;

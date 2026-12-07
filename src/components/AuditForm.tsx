import { motion, Variants } from "framer-motion";
import { ClipboardCheck, Check } from "lucide-react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useState } from "react";
import { fadeInUp, staggerContainer } from "../utils/animations";
import { attributionSource } from "@/lib/attribution";
import { track } from "@/lib/analytics";
import Turnstile from "@/components/Turnstile";

/* The free ops audit: the same three questions the Instagram "AUDIT" DM reply
   asks. Posts to /api/audit (worker/audit.ts). */

interface IAuditInput {
  name: string;
  email: string;
  business: string;
  task: string;
  hours: string;
  company?: string;
}

const HOURS_OPTIONS = ["Under 2", "2-5", "5-10", "10-20", "20+"];

const inputClass =
  "w-full p-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary";

interface AuditFormProps {
  /* Lead source tag stored with the request, e.g. "guide-spam". */
  source?: string;
  heading?: string;
  intro?: string;
}

const AuditForm = ({
  source = "ig-audit",
  heading = "Where is your week going?",
  intro = "Answer three questions. We send you a short audit within 48 hours with what we would automate first.",
}: AuditFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<IAuditInput>();
  const [isSent, setIsSent] = useState(false);
  const [submitError, setSubmitError] = useState<string>();
  const [turnstileToken, setTurnstileToken] = useState<string>();
  const [turnstileReset, setTurnstileReset] = useState(0);

  const onSubmit: SubmitHandler<IAuditInput> = async (data) => {
    setSubmitError(undefined);
    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: attributionSource(source), turnstileToken }),
      });
      setTurnstileReset((n) => n + 1);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to send");
      }
      track("audit_submit", { outcome: "success", source });
      setIsSent(true);
      reset();
    } catch (error) {
      console.error("Audit submission error:", error);
      track("audit_submit", { outcome: "error", source });
      setSubmitError("Something went wrong. Please try again, or DM AUDIT on Instagram.");
    }
  };

  return (
    <section id="audit" className="py-24 sm:py-32">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer as unknown as Variants}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto"
        >
          <motion.div variants={fadeInUp as unknown as Variants}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-primary bg-primary/10 mb-6">
              <ClipboardCheck className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Free ops audit</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">{heading}</h2>
            <p className="text-lg text-muted-foreground mb-6">{intro}</p>
            <ul className="space-y-2 text-muted-foreground">
              <li>The audit is free.</li>
              <li>You pay only if you want us to build it.</li>
              <li>No retainer to start.</li>
            </ul>
          </motion.div>

          <motion.div
            variants={fadeInUp as unknown as Variants}
            className="relative p-8 bg-card rounded-lg border border-border [box-shadow:var(--shadow-card)]"
          >
            {isSent ? (
              <div role="status" className="flex flex-col items-start gap-3 py-8">
                <Check className="w-8 h-8 text-primary" />
                <p className="text-xl font-semibold">Got it.</p>
                <p className="text-muted-foreground">
                  We will send your audit to your inbox within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="audit-business" className="block text-sm font-medium mb-2">
                    1. What does your business do?
                  </label>
                  <input
                    id="audit-business"
                    {...register("business", { required: "Tell us about your business.", maxLength: 300 })}
                    placeholder="e.g. Hair salon with 3 chairs"
                    className={inputClass}
                  />
                  {errors.business && <p role="alert" className="text-sm text-destructive mt-1">{errors.business.message}</p>}
                </div>

                <div>
                  <label htmlFor="audit-task" className="block text-sm font-medium mb-2">
                    2. Which task eats the most time every week?
                  </label>
                  <textarea
                    id="audit-task"
                    rows={3}
                    {...register("task", { required: "Tell us the task.", maxLength: 2000 })}
                    placeholder="e.g. Confirming bookings one by one on WhatsApp"
                    className={inputClass}
                  />
                  {errors.task && <p role="alert" className="text-sm text-destructive mt-1">{errors.task.message}</p>}
                </div>

                <div>
                  <label htmlFor="audit-hours" className="block text-sm font-medium mb-2">
                    3. Roughly how many hours a week does it take?
                  </label>
                  <select
                    id="audit-hours"
                    defaultValue=""
                    {...register("hours", { required: "Pick a rough number." })}
                    className={inputClass}
                  >
                    <option value="" disabled>Pick one</option>
                    {HOURS_OPTIONS.map((h) => (
                      <option key={h} value={h}>{h} hours</option>
                    ))}
                  </select>
                  {errors.hours && <p role="alert" className="text-sm text-destructive mt-1">{errors.hours.message}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="audit-name" className="block text-sm font-medium mb-2">Name</label>
                    <input
                      id="audit-name"
                      autoComplete="name"
                      {...register("name", { required: "Name is required.", maxLength: 100 })}
                      className={inputClass}
                    />
                    {errors.name && <p role="alert" className="text-sm text-destructive mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="audit-email" className="block text-sm font-medium mb-2">Email</label>
                    <input
                      id="audit-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      {...register("email", {
                        required: "Email is required.",
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: "Enter a valid email address." },
                      })}
                      className={inputClass}
                    />
                    {errors.email && <p role="alert" className="text-sm text-destructive mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                {/* HONEYPOT */}
                <input type="text" {...register("company")} tabIndex={-1} autoComplete="off" className="hidden" />

                <Turnstile onToken={setTurnstileToken} resetKey={turnstileReset} />

                {submitError && <p role="alert" className="text-sm text-destructive">{submitError}</p>}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-premium btn btn-md btn-solid w-full disabled:opacity-80"
                >
                  {isSubmitting ? "Sending..." : "Get my free audit"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AuditForm;

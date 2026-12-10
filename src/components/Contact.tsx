import { motion, AnimatePresence, Variants, Transition } from "framer-motion";
import { Mail, Linkedin, Github, Instagram, ArrowUpRight, Check } from "lucide-react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useEffect, useRef, useState } from "react";
import { fadeInUp, staggerContainer, smoothTransition } from "../utils/animations";
import { attributionSource } from "@/lib/attribution";
import { track } from "@/lib/analytics";
import Turnstile from "@/components/Turnstile";

interface IFormInput {
  name: string;
  email: string;
  message: string;
  company?: string;
}

/* Disposable / temp email domains */
const DISPOSABLE_EMAIL_DOMAINS = [
  "mailinator.com",
  "tempmail.com",
  "10minutemail.com",
  "guerrillamail.com",
  "yopmail.com",
  "trashmail.com",
  "getnada.com",
  "fakeinbox.com",
  "throwawaymail.com",
  "temp-mail.org",
  "maildrop.cc",
];

const Contact = () => {
  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: "work.17akki.akash@gmail.com",
      href: "mailto:work.17akki.akash@gmail.com",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/yadav-akash17",
      href: "https://www.linkedin.com/in/yadav-akash17",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/git-akki",
      href: "https://github.com/git-akki",
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@yadev.akashh",
      href: "https://instagram.com/yadev.akashh",
    },
  ];

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<IFormInput>();

  const [isSent, setIsSent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string>();
  const [turnstileReset, setTurnstileReset] = useState(0);

  /* Reset success state after 5 seconds */
  useEffect(() => {
    if (!isSent) return;
    const timer = setTimeout(() => setIsSent(false), 5000);
    return () => clearTimeout(timer);
  }, [isSent]);

  /* form_start fires once per page load on the first field a visitor touches,
     so an abandoned form is still distinguishable from one never begun. */
  const startedRef = useRef(false);
  const touchedRef = useRef<Set<string>>(new Set());

  const onFieldFocus = (field: string) => {
    if (!startedRef.current) {
      startedRef.current = true;
      track("form_start", { first_field: field });
    }
    if (!touchedRef.current.has(field)) {
      touchedRef.current.add(field);
      track("form_field_first_touch", { field });
    }
  };

  const onFieldBlur = (field: string) => track("form_field_last_touch", { field });

  const onSubmit: SubmitHandler<IFormInput> = async (data) => {
    const emailDomain = data.email.split("@")[1]?.toLowerCase();

    /* Block disposable emails ONLY */
    if (emailDomain && DISPOSABLE_EMAIL_DOMAINS.includes(emailDomain)) {
      setError("email", {
        type: "manual",
        message: "Temporary email addresses are not allowed.",
      });
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          source: attributionSource("portfolio-form"),
          turnstileToken,
        }),
      });
      setTurnstileReset((n) => n + 1);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("API Error:", errorData);
        throw new Error(errorData.error || "Failed to send message");
      }

      track("form_submit", { outcome: "success" });
      setIsSent(true);
      reset();
    } catch (error) {
      console.error("Submission Error:", error);
      track("form_submit", { outcome: "error" });
      setError("email", {
        type: "manual",
        message: "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-card/30">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
          {/* LEFT */}
          <motion.div
            variants={staggerContainer as unknown as Variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            {contactLinks.map((link, index) => (
              <motion.a
                key={index}
                variants={fadeInUp as unknown as Variants}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="card-elevated group p-6 bg-card rounded-lg border border-border hover:border-primary"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <link.icon className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <p className="font-medium">{link.label}</p>
                <p className="text-sm text-muted-foreground truncate">{link.value}</p>
              </motion.a>
            ))}
          </motion.div>

          {/* FORM */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeInUp as unknown as Variants}
            viewport={{ once: true }}
            transition={{ ...smoothTransition, delay: 0.2 } as unknown as Transition}
            className="relative p-8 bg-card rounded-lg border border-border [box-shadow:var(--shadow-card)]"
          >
            <h3 className="text-xl font-semibold mb-6">Send me a message</h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* NAME */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                <input
                  id="name"
                  {...register("name", { required: "Name is required." })}
                  onFocus={() => onFieldFocus("name")}
                  onBlur={() => onFieldBlur("name")}
                  autoComplete="name"
                  placeholder="Your Name"
                  className="w-full p-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* HONEYPOT */}
              <input type="text" {...register("company")} tabIndex={-1} className="hidden" />

              {/* EMAIL */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                <input
                  id="email"
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  {...register("email", {
                    required: "Email is required.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                      message: "Enter a valid email address.",
                    },
                  })}
                  onFocus={() => onFieldFocus("email")}
                  onBlur={() => onFieldBlur("email")}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={`w-full p-3 bg-background border rounded-lg focus:ring-2 ${errors.email
                    ? "border-destructive focus:ring-destructive"
                    : "border-border focus:ring-primary"
                    }`}
                />
                {errors.email && (
                  <p id="email-error" role="alert" className="text-sm text-destructive mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* MESSAGE */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  {...register("message", { required: true, minLength: 10 })}
                  onFocus={() => onFieldFocus("message")}
                  onBlur={() => onFieldBlur("message")}
                  placeholder="Tell me about your project..."
                  className="w-full p-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary"
                />
              </div>

              <Turnstile onToken={setTurnstileToken} resetKey={turnstileReset} />

              {/* BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting || isSent}
                className="btn-premium btn btn-md btn-solid w-full overflow-hidden disabled:opacity-80"
              >
                {isSubmitting && (
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-primary-foreground/20">
                    <motion.div
                      className="h-full w-1/2 bg-primary-foreground"
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                )}
                <AnimatePresence mode="wait">
                  {isSubmitting ? (
                    <motion.div key="sending" className="flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                      />
                      Sending...
                    </motion.div>
                  ) : isSent ? (
                    <motion.div key="sent" className="flex items-center gap-2">
                      <Check className="w-5 h-5" />
                      Sent
                    </motion.div>
                  ) : (
                    <motion.span key="default">Send Message</motion.span>
                  )}
                </AnimatePresence>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section >
  );
};

export default Contact;

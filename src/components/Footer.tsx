import { motion } from "framer-motion";
import { reopenCookieConsent } from "@/components/CookieConsent";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">AY</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-sm text-muted-foreground">Web & AI Systems Engineer</span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <a href="/#services" className="hover:text-foreground transition-colors">Services</a>
            <a href="/#about" className="hover:text-foreground transition-colors">About</a>
            <a href="/#book-call" className="hover:text-foreground transition-colors">Book Call</a>
            <a href="/#contact" className="hover:text-foreground transition-colors">Contact</a>
            <a href="/free" className="hover:text-foreground transition-colors">Free guides</a>
            <a href="/setup" className="hover:text-foreground transition-colors">My setup</a>
            <a href="/privacy" className="hover:text-foreground transition-colors">Privacy</a>
            <button
              type="button"
              onClick={reopenCookieConsent}
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              Cookie preferences
            </button>
          </nav>

          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Akash Yadav
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

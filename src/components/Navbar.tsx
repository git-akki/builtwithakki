import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { track } from "@/lib/analytics";
import { fadeInUp } from "../utils/animations";
import ClawBotIcon from "./ClawBotIcon";

const Navbar = () => {
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border"
    >
      <div className="container">
        <nav className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" aria-label="Akash Yadav — home" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <ClawBotIcon size={28} className="text-primary" aria-hidden="true" />
            AY<span className="text-primary">.</span>
          </a>

          {/* Book a Call */}
          <div className="flex items-center gap-2">
            <motion.a
              variants={fadeInUp as unknown as Variants}
              initial="hidden"
              animate="visible"
              href="/#book-call"
              onClick={() => track("cta_click", { source: "navbar" })}
              className="btn-premium btn btn-sm btn-solid btn-arrow"
            >
              <span className="btn-label">Book a Call</span>
              <span className="btn-arrow-icon" aria-hidden="true">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </motion.a>
          </div>
        </nav>
      </div>
    </motion.header>
  );
};

export default Navbar;

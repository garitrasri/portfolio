"use client";

import { motion } from "framer-motion";
import { personal } from "@/lib/data";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-8 md:px-20 lg:px-32 pt-24"
    >
      {/* Background index number */}
      <span
        className="absolute right-8 md:right-20 top-1/2 -translate-y-1/2 font-serif select-none pointer-events-none"
        style={{ fontSize: "18vw", color: "var(--paper-secondary)", lineHeight: 1 }}
        aria-hidden
      >
        01
      </span>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-3xl"
      >
        <motion.p variants={item} className="section-label mb-6">
          Stibo MDM Developer · Kolkata, India
        </motion.p>

        <motion.h1
          variants={item}
          className="font-serif leading-[1.08] mb-8"
          style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)", color: "var(--ink)" }}
        >
          {personal.name}
        </motion.h1>

        <motion.p
          variants={item}
          className="text-base md:text-lg leading-relaxed max-w-xl mb-12"
          style={{ color: "var(--ink-muted)" }}
        >
          {personal.summary}
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap items-center gap-5">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-full transition-all duration-200"
            style={{
              backgroundColor: "var(--ink)",
              color: "var(--paper)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "var(--accent-hover)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "var(--ink)")
            }
          >
            Get in touch
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm transition-colors duration-200"
            style={{ color: "var(--ink-muted)" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--ink)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--ink-muted)")
            }
          >
            LinkedIn ↗
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 left-8 md:left-20 flex items-center gap-3"
        style={{ color: "var(--ink-faint)" }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="text-sm"
        >
          ↓
        </motion.div>
        <span className="text-xs tracking-widest uppercase">Scroll</span>
      </motion.div>

      {/* Thin horizontal rule at bottom */}
      <div
        className="absolute bottom-0 left-8 md:left-20 right-8 md:right-20 h-px"
        style={{ backgroundColor: "var(--rule)" }}
      />
    </section>
  );
}

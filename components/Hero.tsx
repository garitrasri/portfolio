"use client";

import { motion } from "framer-motion";
import { personal } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-8 md:px-20 lg:px-32 pt-24 overflow-hidden"
    >
      <div
        className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #c8602a22 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute bottom-10 left-0 w-[400px] h-[400px] rounded-full opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #2d6a4f22 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <span
        className="absolute right-6 md:right-16 top-1/2 -translate-y-1/2 select-none pointer-events-none font-bold"
        style={{
          fontSize: "22vw",
          color: "var(--paper-secondary)",
          lineHeight: 1,
          letterSpacing: "-0.05em",
          fontFamily: "'Playfair Display', Georgia, serif",
        }}
        aria-hidden
      >
        AG
      </span>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-4xl"
      >
        <motion.div variants={item} className="mb-8 inline-flex items-center gap-2">
          <span
            className="inline-flex items-center gap-2 text-xs font-medium px-4 py-2 rounded-full border"
            style={{
              borderColor: "var(--green)",
              color: "var(--green)",
              backgroundColor: "var(--green-light)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            Open to new opportunities
          </span>
        </motion.div>

        <motion.p variants={item} className="section-label mb-5">
          Stibo MDM Developer · Kolkata, India
        </motion.p>

        <motion.h1
          variants={item}
          style={{
            fontSize: "clamp(3rem, 7vw, 6rem)",
            color: "var(--ink)",
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 600,
            marginBottom: "1.5rem",
          }}
        >
          Aritra{" "}
          <span style={{ color: "var(--accent)", fontStyle: "italic" }}>
            Ghosh
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          style={{
            fontSize: "1.125rem",
            lineHeight: 1.7,
            maxWidth: "42rem",
            marginBottom: "2.5rem",
            color: "var(--ink-muted)",
            fontWeight: 300,
          }}
        >
          {personal.summary}
        </motion.p>

        <motion.div
          variants={item}
          style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem" }}
        >
          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.875rem",
              fontWeight: 600,
              padding: "0.875rem 1.75rem",
              borderRadius: "9999px",
              backgroundColor: "var(--accent)",
              color: "#fff",
              boxShadow: "0 4px 20px #c8602a33",
              textDecoration: "none",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 30px #c8602a44";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 20px #c8602a33";
            }}
          >
            Get in touch →
          </a>
          <a
            href="#projects"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.875rem",
              fontWeight: 500,
              padding: "0.875rem 1.75rem",
              borderRadius: "9999px",
              border: "1px solid var(--rule)",
              color: "var(--ink-muted)",
              backgroundColor: "var(--paper-card)",
              textDecoration: "none",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--ink)";
              e.currentTarget.style.color = "var(--ink)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--rule)";
              e.currentTarget.style.color = "var(--ink-muted)";
            }}
          >
            View Projects
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.875rem",
              fontWeight: 500,
              color: "var(--ink-muted)",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ink-muted)")}
          >
            LinkedIn ↗
    </a>
<a
  href="/resume.pdf"
  download="Aritra_Ghosh_Resume.pdf"
  onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.color = "var(--accent)";
  }}
  onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.color = "var(--ink-muted)";
  }}
  style={{
    display: "inline-flex",
    alignItems: "center",
    gap: "0.4rem",
    fontSize: "0.875rem",
    fontWeight: 500,
    color: "var(--ink-muted)",
    textDecoration: "none",
    transition: "color 0.2s",
  }}
>
  Download CV ↓
</a>
        </motion.div>

        <motion.div
          variants={item}
          style={{
            marginTop: "4rem",
            display: "flex",
            flexWrap: "wrap",
            gap: "2.5rem",
          }}
        >
          {[
            { value: "4+", label: "Years experience" },
            { value: "500+", label: "Incidents resolved" },
            { value: "3+", label: "Companies" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p
                style={{
                  fontSize: "1.875rem",
                  fontWeight: 600,
                  color: "var(--ink)",
                  letterSpacing: "-0.02em",
                  fontFamily: "'Playfair Display', Georgia, serif",
                }}
              >
                {value}
              </p>
              <p style={{ fontSize: "0.75rem", marginTop: "0.25rem", color: "var(--ink-muted)" }}>
                {label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "2rem",
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          color: "var(--ink-faint)",
        }}
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          style={{ fontSize: "0.875rem" }}
        >
          ↓
        </motion.span>
        <span style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
          Scroll to explore
        </span>
      </motion.div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1px",
          backgroundColor: "var(--rule)",
        }}
      />
    </section>
  );
}

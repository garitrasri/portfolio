"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience } from "@/lib/data";

function TimelineItem({
  role, company, period, location, highlights, index,
}: (typeof experience)[0] & { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
      style={{ position: "relative", paddingLeft: "3rem" }}
    >
      {/* Dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 300 }}
        style={{
          position: "absolute", left: 0, top: "0.375rem",
          width: "10px", height: "10px", borderRadius: "50%",
          border: "2px solid #c8602a",
          backgroundColor: index === 0 ? "#c8602a" : "var(--paper)",
        }}
      />

      {/* Card */}
      <div
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "#c8602a";
          e.currentTarget.style.boxShadow = "0 4px 24px rgba(200,96,42,0.07)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "var(--rule)";
          e.currentTarget.style.boxShadow = "none";
        }}
        style={{
          padding: "1.5rem",
          borderRadius: "1rem",
          border: "1px solid var(--rule)",
          backgroundColor: "var(--paper-card)",
          transition: "all 0.3s",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
          <div>
            <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--ink)", marginBottom: "0.2rem" }}>{role}</h3>
            <p style={{ fontSize: "0.875rem", color: "#c8602a", fontWeight: 500 }}>{company}</p>
          </div>
          <span
            style={{
              fontSize: "0.7rem", padding: "0.25rem 0.75rem", borderRadius: "9999px",
              backgroundColor: "#f5ede7", color: "#c8602a", fontWeight: 500, whiteSpace: "nowrap",
            }}
          >
            {period}
          </span>
        </div>

        <p style={{ fontSize: "0.75rem", color: "var(--ink-faint)", marginBottom: "1rem" }}>{location}</p>

        <ul style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {highlights.map((h, i) => (
            <li key={i} style={{ display: "flex", gap: "0.75rem", fontSize: "0.875rem", color: "var(--ink-muted)", lineHeight: 1.6 }}>
              <span style={{ color: "#c8602a", flexShrink: 0, marginTop: "0.1rem" }}>→</span>
              {h}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} style={{ padding: "7rem 8rem", position: "relative", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute", bottom: 0, right: 0, width: "500px", height: "500px",
          background: "radial-gradient(circle, rgba(45,106,79,0.06) 0%, transparent 70%)",
          filter: "blur(80px)", pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", zIndex: 10, maxWidth: "56rem" }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c8602a", fontWeight: 600, marginBottom: "1rem" }}
        >
          Career history
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
            fontFamily: "Playfair Display, Georgia, serif",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "var(--ink)",
            marginBottom: "3.5rem",
          }}
        >
          Experience
        </motion.h2>

        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div style={{ position: "absolute", left: "4px", top: 0, bottom: 0, width: "1px", backgroundColor: "var(--rule)" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {experience.map((exp, i) => (
              <TimelineItem key={exp.company + exp.period} {...exp} index={i} />
            ))}
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", backgroundColor: "var(--rule)" }} />
    </section>
  );
}
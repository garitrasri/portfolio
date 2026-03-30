"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/lib/data";

function SkillBar({ name, level, index }: { name: string; level: number; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div
      ref={ref}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#c8602a";
        e.currentTarget.style.boxShadow = "0 4px 24px rgba(200,96,42,0.08)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--rule)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
      }}
      style={{
        padding: "1.25rem",
        borderRadius: "1rem",
        border: "1px solid var(--rule)",
        backgroundColor: "var(--paper-card)",
        transition: "all 0.3s",
        cursor: "default",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
        <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--ink)" }}>{name}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: index * 0.06 + 0.4 }}
          style={{
            fontSize: "0.7rem",
            fontWeight: 600,
            padding: "0.2rem 0.6rem",
            borderRadius: "9999px",
            backgroundColor: "#f5ede7",
            color: "#c8602a",
          }}
        >
          {level}%
        </motion.span>
      </div>
      <div style={{ position: "relative", height: "6px", width: "100%", borderRadius: "9999px", backgroundColor: "var(--paper-secondary)", overflow: "hidden" }}>
        <motion.div
  style={{
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    width: `${level}%`,
    borderRadius: "9999px",
    backgroundColor: "#c8602a",
  }}
  initial={{ width: 0 }}
  animate={inView ? { width: `${level}%` } : { width: 0 }}
  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
/>
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} style={{ padding: "7rem 8rem", position: "relative", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute", top: 0, left: 0, width: "500px", height: "500px",
          background: "radial-gradient(circle, rgba(200,96,42,0.06) 0%, transparent 70%)",
          filter: "blur(80px)", pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", zIndex: 10, maxWidth: "72rem" }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c8602a", fontWeight: 600, marginBottom: "1rem" }}
        >
          What I work with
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
            marginBottom: "1rem",
          }}
        >
          Skills & Tools
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ fontSize: "1rem", color: "var(--ink-muted)", maxWidth: "480px", marginBottom: "3.5rem", lineHeight: 1.7 }}
        >
          Specialised in the Stibo MDM ecosystem with strong experience across the full development lifecycle.
        </motion.p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
          {skills.map((skill, i) => (
            <SkillBar key={skill.name} {...skill} index={i} />
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", backgroundColor: "var(--rule)" }} />
    </section>
  );
}
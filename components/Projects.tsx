"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useRouter } from "next/navigation";
import { projects } from "@/lib/data";

function ProjectCard({
  name, tags, highlight, slug, index,
}: (typeof projects)[0] & { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const router = useRouter();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
      onClick={() => router.push(`/projects/${slug}`)}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.backgroundColor = "var(--ink)";
        e.currentTarget.style.borderColor = "var(--ink)";
        const cardName = e.currentTarget.querySelector(".card-name") as HTMLElement;
        const cardArrow = e.currentTarget.querySelector(".card-arrow") as HTMLElement;
        if (cardName) cardName.style.color = "#fff";
        if (cardArrow) cardArrow.style.color = "#c8602a";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.backgroundColor = highlight ? "#111" : "var(--paper-card)";
        e.currentTarget.style.borderColor = highlight ? "#c8602a" : "var(--rule)";
        const cardName = e.currentTarget.querySelector(".card-name") as HTMLElement;
        const cardArrow = e.currentTarget.querySelector(".card-arrow") as HTMLElement;
        if (cardName) cardName.style.color = highlight ? "#fff" : "var(--ink)";
        if (cardArrow) cardArrow.style.color = "var(--ink-faint)";
      }}
      style={{
        padding: "2rem",
        borderRadius: "1.25rem",
        border: highlight ? "1px solid #c8602a" : "1px solid var(--rule)",
        backgroundColor: highlight ? "#111" : "var(--paper-card)",
        transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
        minHeight: "200px",
      }}
    >
      {highlight && (
        <span style={{
          alignSelf: "flex-start",
          fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase",
          padding: "0.3rem 0.8rem", borderRadius: "9999px",
          backgroundColor: "rgba(200,96,42,0.2)", color: "#e8915a", fontWeight: 600,
        }}>
          Featured
        </span>
      )}

      <h3
        className="card-name"
        style={{
          fontSize: "1.25rem",
          fontFamily: "Playfair Display, Georgia, serif",
          fontWeight: 600,
          color: highlight ? "#fff" : "var(--ink)",
          transition: "color 0.3s",
          lineHeight: 1.3,
          flex: 1,
        }}
      >
        {name}
      </h3>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        {tags.map((tag) => (
          <span key={tag} style={{
            fontSize: "0.7rem", padding: "0.3rem 0.75rem", borderRadius: "9999px",
            backgroundColor: highlight ? "rgba(255,255,255,0.07)" : "var(--paper-secondary)",
            color: highlight ? "rgba(255,255,255,0.5)" : "var(--ink-muted)",
            border: highlight ? "1px solid rgba(255,255,255,0.1)" : "1px solid var(--rule)",
          }}>
            {tag}
          </span>
        ))}
      </div>

      <p className="card-arrow" style={{
        fontSize: "0.8rem",
        color: "var(--ink-faint)",
        transition: "color 0.3s",
      }}>
        View details →
      </p>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} style={{ padding: "7rem 8rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "relative", zIndex: 10 }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c8602a", fontWeight: 600, marginBottom: "1rem" }}
        >
          Selected work
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
            fontFamily: "Playfair Display, Georgia, serif",
            fontWeight: 600, letterSpacing: "-0.02em",
            color: "var(--ink)", marginBottom: "3.5rem",
          }}
        >
          Projects
        </motion.h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.name} {...project} index={i} />
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", backgroundColor: "var(--rule)" }} />
    </section>
  );
}
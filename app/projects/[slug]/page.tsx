"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";

export default function ProjectPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const project = projects.find((p) => p.slug === slug);
  if (!mounted) return null;
  if (!project) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <p style={{ color: "var(--ink-muted)" }}>Project not found.</p>
    </div>
  );

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "var(--paper)" }}>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        style={{ padding: "2.5rem 8rem 0" }}
      >
        <button
          onClick={() => router.push("/")}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#c8602a")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ink-muted)")}
          style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: "0.875rem", color: "var(--ink-muted)",
            display: "flex", alignItems: "center", gap: "0.5rem",
            transition: "color 0.2s", padding: 0, fontFamily: "inherit",
          }}
        >
          ← Back to portfolio
        </button>
      </motion.div>

      <div style={{ padding: "3rem 8rem 8rem", maxWidth: "64rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {project.highlight && (
            <span style={{
              display: "inline-block", marginBottom: "1.5rem",
              fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase",
              padding: "0.35rem 1rem", borderRadius: "9999px",
              backgroundColor: "#f5ede7", color: "#c8602a", fontWeight: 600,
            }}>
              Featured Project
            </span>
          )}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontFamily: "Playfair Display, Georgia, serif",
            fontWeight: 600, letterSpacing: "-0.02em",
            color: "var(--ink)", lineHeight: 1.1, marginBottom: "1rem",
          }}
        >
          {project.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          style={{ fontSize: "0.9rem", color: "#c8602a", fontWeight: 500, marginBottom: "2.5rem" }}
        >
          {project.period}
        </motion.p>

        <motion.div
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          style={{ height: "1px", backgroundColor: "var(--rule)", marginBottom: "3rem" }}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{
            fontSize: "1.125rem", lineHeight: 1.8,
            color: "var(--ink-muted)", marginBottom: "3rem", maxWidth: "48rem",
          }}
        >
          {project.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c8602a", fontWeight: 600, marginBottom: "1rem" }}>
            Technologies
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            {project.tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.55 + i * 0.06 }}
                style={{
                  fontSize: "0.875rem", padding: "0.5rem 1.25rem",
                  borderRadius: "9999px", fontWeight: 500,
                  backgroundColor: "var(--paper-card)",
                  color: "var(--ink)",
                  border: "1px solid var(--rule)",
                }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ marginTop: "5rem", paddingTop: "3rem", borderTop: "1px solid var(--rule)" }}
        >
          <button
            onClick={() => router.push("/")}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--ink)";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "var(--ink)";
            }}
            style={{
              background: "transparent", cursor: "pointer",
              fontSize: "0.875rem", fontWeight: 600,
              color: "var(--ink)", fontFamily: "inherit",
              padding: "0.875rem 2rem", borderRadius: "9999px",
              border: "1px solid var(--rule)", transition: "all 0.3s",
            }}
          >
            ← Back to all projects
          </button>
        </motion.div>
      </div>
    </main>
  );
}
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { projects } from "@/lib/data";

function ProjectCard({
  name,
  period,
  description,
  tags,
  highlight,
  index,
}: (typeof projects)[0] & { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className="group relative border rounded-2xl p-7 transition-all duration-300"
      style={{
        borderColor: highlight ? "var(--ink)" : "var(--rule)",
        backgroundColor: highlight ? "var(--ink)" : "transparent",
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
      whileHover={{ y: -4 }}
    >
      {highlight && (
        <span
          className="absolute top-4 right-4 text-[0.6rem] tracking-widest uppercase px-2 py-1 rounded-full"
          style={{
            backgroundColor: "rgba(250,250,248,0.1)",
            color: "rgba(250,250,248,0.6)",
          }}
        >
          Featured
        </span>
      )}

      <p
        className="text-xs mb-3"
        style={{ color: highlight ? "rgba(250,250,248,0.5)" : "var(--ink-faint)" }}
      >
        {period}
      </p>

      <h3
        className="font-serif text-xl mb-3 leading-snug"
        style={{ color: highlight ? "var(--paper)" : "var(--ink)" }}
      >
        {name}
      </h3>

      <p
        className="text-sm leading-relaxed mb-5"
        style={{ color: highlight ? "rgba(250,250,248,0.65)" : "var(--ink-muted)" }}
      >
        {description}
      </p>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-[0.7rem] px-2.5 py-1 rounded-full"
            style={{
              backgroundColor: highlight
                ? "rgba(250,250,248,0.08)"
                : "var(--paper-secondary)",
              color: highlight
                ? "rgba(250,250,248,0.55)"
                : "var(--ink-muted)",
              border: highlight
                ? "1px solid rgba(250,250,248,0.12)"
                : "1px solid var(--rule)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="px-8 md:px-20 lg:px-32 py-28 relative"
    >
      {/* Background index */}
      <span
        className="absolute right-8 md:right-20 top-1/2 -translate-y-1/2 font-serif select-none pointer-events-none"
        style={{ fontSize: "18vw", color: "var(--paper-secondary)", lineHeight: 1 }}
        aria-hidden
      >
        04
      </span>

      <div className="relative z-10">
        <motion.p
          className="section-label mb-4"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Selected work
        </motion.p>

        <motion.h2
          className="font-serif mb-16"
          style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Projects
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} {...project} index={i} />
          ))}
        </div>
      </div>

      <div
        className="absolute bottom-0 left-8 md:left-20 right-8 md:right-20 h-px"
        style={{ backgroundColor: "var(--rule)" }}
      />
    </section>
  );
}

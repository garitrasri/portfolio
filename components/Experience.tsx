"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience } from "@/lib/data";

function TimelineItem({
  role,
  company,
  period,
  location,
  highlights,
  index,
}: (typeof experience)[0] & { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="relative pl-10 md:pl-14"
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
    >
      {/* Timeline dot */}
      <motion.div
        className="absolute left-0 top-1.5 w-2 h-2 rounded-full border"
        style={{ borderColor: "var(--ink)", backgroundColor: index === 0 ? "var(--ink)" : "var(--paper)" }}
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ delay: index * 0.08 + 0.2, type: "spring", stiffness: 300 }}
      />

      <div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-base font-semibold" style={{ color: "var(--ink)" }}>
          {role}
        </h3>
        <span className="text-sm" style={{ color: "var(--ink-muted)" }}>
          {company}
        </span>
      </div>

      <p className="text-xs mb-4" style={{ color: "var(--ink-faint)" }}>
        {period} · {location}
      </p>

      <ul className="space-y-2">
        {highlights.map((h, i) => (
          <li
            key={i}
            className="text-sm leading-relaxed flex gap-2"
            style={{ color: "var(--ink-muted)" }}
          >
            <span style={{ color: "var(--ink-faint)" }}>—</span>
            {h}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="px-8 md:px-20 lg:px-32 py-28 relative"
    >
      {/* Background index */}
      <span
        className="absolute right-8 md:right-20 top-1/2 -translate-y-1/2 font-serif select-none pointer-events-none"
        style={{ fontSize: "18vw", color: "var(--paper-secondary)", lineHeight: 1 }}
        aria-hidden
      >
        03
      </span>

      <div className="relative z-10 max-w-2xl">
        <motion.p
          className="section-label mb-4"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Career history
        </motion.p>

        <motion.h2
          className="font-serif mb-16"
          style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Experience
        </motion.h2>

        {/* Vertical line */}
        <div className="relative">
          <div
            className="absolute left-[3px] top-0 bottom-0 w-px"
            style={{ backgroundColor: "var(--rule)" }}
          />
          <div className="space-y-14">
            {experience.map((exp, i) => (
              <TimelineItem key={exp.company + exp.period} {...exp} index={i} />
            ))}
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-8 md:left-20 right-8 md:right-20 h-px"
        style={{ backgroundColor: "var(--rule)" }}
      />
    </section>
  );
}

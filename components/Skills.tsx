"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/lib/data";

function SkillBar({ name, level, index }: { name: string; level: number; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-sm font-medium" style={{ color: "var(--ink)" }}>
          {name}
        </span>
        <motion.span
          className="text-xs tabular-nums"
          style={{ color: "var(--ink-muted)" }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: index * 0.06 + 0.5 }}
        >
          {level}%
        </motion.span>
      </div>
      <div
        className="relative h-px w-full overflow-hidden"
        style={{ backgroundColor: "var(--rule)" }}
      >
        <motion.div
          className="absolute inset-y-0 left-0"
          style={{ backgroundColor: "var(--ink)", height: "1px" }}
          initial={{ scaleX: 0, originX: 0 }}
          animate={inView ? { scaleX: level / 100 } : { scaleX: 0 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
            delay: index * 0.06,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="px-8 md:px-20 lg:px-32 py-28 relative"
    >
      {/* Background index */}
      <span
        className="absolute right-8 md:right-20 top-1/2 -translate-y-1/2 font-serif select-none pointer-events-none"
        style={{ fontSize: "18vw", color: "var(--paper-secondary)", lineHeight: 1 }}
        aria-hidden
      >
        02
      </span>

      <div className="relative z-10 max-w-3xl">
        <motion.p
          className="section-label mb-4"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Technical proficiency
        </motion.p>

        <motion.h2
          className="font-serif mb-16"
          style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Skills
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-2">
          {skills.map((skill, i) => (
            <SkillBar key={skill.name} {...skill} index={i} />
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

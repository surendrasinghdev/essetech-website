"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/** Horizontal "pipeline": a line that draws as you scroll, with a node per capability. */
export function CapabilityTrack({ items }: { items: { title: string; body: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
      <span aria-hidden="true" className="absolute left-0 right-0 top-[19px] hidden h-px bg-white/[0.08] md:block" />
      <motion.span
        aria-hidden="true"
        style={{ scaleX: reduce ? 1 : scaleX }}
        className="absolute left-0 right-0 top-[19px] hidden h-px origin-left bg-gradient-to-r from-signal via-signal-soft to-signal shadow-[0_0_12px_#3aa0d1] md:block"
      />
      {items.map((c, i) => (
        <motion.li
          key={c.title}
          className="relative"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="relative z-10 grid size-10 place-items-center rounded-full border border-signal/50 bg-ink-950 font-mono text-xs text-signal-soft shadow-[0_0_0_6px_#04070b]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-6 font-display text-lg font-medium uppercase tracking-tight text-white">{c.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-mist">{c.body}</p>
        </motion.li>
      ))}
    </ol>
  );
}

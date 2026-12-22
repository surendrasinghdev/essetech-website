"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

type Props = HTMLMotionProps<"div"> & { delay?: number; y?: number };

/** Fades + lifts its children into place the first time they scroll into view. */
export function Reveal({ delay = 0, y = 28, children, ...rest }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Two-tone heading: first line bright, following lines dimmed,
 * each line sliding up from a mask. The in-view check sits on the
 * (untransformed) heading itself, so lines that wrap still reveal.
 */
export function SplitHeading({
  lines,
  as = "h2",
  className = "",
  id,
}: {
  id?: string;
  lines: readonly string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const Tag = as === "h1" ? motion.h1 : as === "h3" ? motion.h3 : motion.h2;
  return (
    <Tag
      id={id}
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
    >
      {lines.map((line, i) => (
        <span key={line} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={`block ${i === 0 ? "text-white" : "text-white/40"}`}
            variants={{
              hidden: { y: "105%" },
              show: { y: "0%", transition: { duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

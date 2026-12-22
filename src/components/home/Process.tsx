"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { workflow } from "@/content/site";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";

function Step({ i, title, body }: { i: number; title: string; body: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 45%"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const dot = useTransform(scrollYProgress, [0.6, 1], ["#26303a", "#3aa0d1"]);

  return (
    <motion.li ref={ref} style={{ opacity, x }} className="relative pb-16 pl-12 last:pb-0 sm:pl-16">
      <motion.span
        style={{ backgroundColor: dot }}
        className="absolute left-[-5px] top-2 size-[11px] rounded-full ring-4 ring-ink-950"
      />
      <span className="font-mono text-xs tracking-[0.2em] text-fog">STEP {String(i + 1).padStart(2, "0")}</span>
      <h3 className="mt-2 font-display text-3xl font-medium uppercase tracking-tight sm:text-4xl">{title}</h3>
      <p className="mt-3 max-w-md leading-relaxed text-mist">{body}</p>
    </motion.li>
  );
}

export default function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section aria-labelledby="process-title" className="relative bg-ink-950 py-28 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal><p className="eyebrow">{workflow.eyebrow}</p></Reveal>
          <SplitHeading
            id="process-title"
            lines={workflow.title}
            className="mt-5 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-medium uppercase leading-[1.02] tracking-[-0.02em]"
          />
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-sm leading-relaxed text-mist">
              A clear, repeatable engagement model, so you always know what is happening and why.
            </p>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative border-l border-white/[0.08]">
          <motion.span
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute -left-px top-0 h-full w-px origin-top bg-gradient-to-b from-signal via-signal to-cyan shadow-[0_0_12px_#3aa0d1]"
          />
          {workflow.steps.map((s, i) => (
            <Step key={s.title} i={i} title={s.title} body={s.body} />
          ))}
        </ol>
      </div>
    </section>
  );
}

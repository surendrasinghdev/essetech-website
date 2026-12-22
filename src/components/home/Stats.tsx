"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import Link from "next/link";
import { about } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Arrow } from "./Hero";

function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 2, ease: [0.16, 1, 0.3, 1], onUpdate: setN });
    return () => c.stop();
  }, [inView, reduce, value]);

  return <span ref={ref}>{n.toFixed(decimals)}</span>;
}

/** About block: bar-code style "data wall" and copy on the left, metrics and registrations on the right. */
export default function Stats() {
  return (
    <section aria-labelledby="about-title" className="relative overflow-hidden bg-ink-950 py-28 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-16 px-5 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
        <div className="relative flex flex-col gap-10">
          {/* animated vertical data bars */}
          <div aria-hidden="true" className="flex h-40 items-end gap-[3px] sm:h-52">
            {Array.from({ length: 56 }, (_, i) => (
              <motion.span
                key={i}
                className="w-full rounded-[1px] bg-white/80"
                style={{ height: `${30 + ((i * 37) % 70)}%`, opacity: 0.15 + ((i * 13) % 10) / 14, transformOrigin: "bottom" }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.012, ease: [0.16, 1, 0.3, 1] }}
              />
            ))}
          </div>
          <Reveal><p className="eyebrow">{about.eyebrow}</p></Reveal>
          <h2
            id="about-title"
            className="font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-medium uppercase leading-[1.08] tracking-[-0.01em]"
          >
            {about.heading.map((l, i) => (
              <motion.span
                key={l}
                className={`block ${i === 0 ? "text-white" : i === 1 ? "text-white/80" : "text-white/40"}`}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                {l}
              </motion.span>
            ))}
          </h2>
          <Reveal delay={0.1}>
            <p className="max-w-lg leading-relaxed text-mist">{about.body}</p>
          </Reveal>
          <Reveal delay={0.15} className="flex flex-wrap items-center gap-3">
            {about.highlights.map((h) => (
              <span key={h} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/85">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3aa0d1" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg>
                {h}
              </span>
            ))}
          </Reveal>
          <Reveal delay={0.2}>
            <Link href={about.cta.href} className="btn-ghost">
              {about.cta.label}
              <Arrow />
            </Link>
          </Reveal>
        </div>

        <dl className="grid grid-cols-1 gap-px self-start overflow-hidden rounded-3xl border border-white/[0.06] bg-white/[0.06] sm:grid-cols-2 lg:mt-16">
          {about.stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="group relative flex flex-col bg-ink-900 p-7 sm:p-9"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-signal to-transparent transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
              <dt className="order-2 mt-3 max-w-[16rem] text-sm leading-relaxed text-mist">{s.label}</dt>
              <dd className="order-1 font-display text-5xl font-medium tracking-tight text-white sm:text-6xl">
                <Counter value={s.value} />
                <span className="text-signal">{s.suffix}</span>
              </dd>
              <span className="order-3 mt-6 block font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
                {String(i + 1).padStart(2, "0")} / metric
              </span>
            </motion.div>
          ))}
          <motion.div
            className="relative bg-ink-900 p-7 sm:col-span-2 sm:p-9"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">{about.recognition.title}</dt>
            <dd className="mt-5">
              <ul className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
                {about.recognition.items.map((r) => (
                  <li key={r.label} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <span className="text-sm font-medium text-white">{r.label}</span>
                    <span className="font-mono text-xs text-signal-soft sm:text-right">{r.detail}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </motion.div>
        </dl>
      </div>
    </section>
  );
}

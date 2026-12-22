"use client";

import { motion } from "motion/react";
import { ActionLink } from "@/components/ui/Button";
import Link from "next/link";
import { about, serviceList } from "@/content/site";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

/** About block: bar-code style "data wall" and copy on the left, metrics and the full service list on the right. */
export default function Stats() {
  return (
    <section aria-labelledby="about-title" className="relative overflow-hidden bg-ink-950 py-20 sm:py-24">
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
            <ActionLink href={about.cta.href} variant="outline">{about.cta.label}</ActionLink>
          </Reveal>
        </div>

        <div className="flex flex-col gap-6 lg:mt-10">
        <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/[0.06] bg-white/[0.06] sm:grid-cols-2">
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
        </dl>

        {/* coverage: every service, one click away */}
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-ink-900 p-6 sm:p-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/60 to-transparent" />
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">03 / What we cover</p>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Always on
            </span>
          </div>
          <ul className="mt-5 grid gap-x-6 sm:grid-cols-2">
            {serviceList.map((s) => (
              <li key={s.slug} className="border-t border-white/[0.06]">
                <Link
                  href={`/services/${s.slug}/`}
                  className="group flex items-center gap-3 py-3.5 text-[15px] text-white/85 transition-colors hover:text-white"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-signal/20 bg-signal/[0.06] text-signal transition-colors group-hover:border-signal/60">
                    <ServiceIcon kind={s.visual} size={18} />
                  </span>
                  <span className="flex-1 leading-snug">{s.title}</span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-fog transition-transform group-hover:translate-x-0.5 group-hover:text-signal"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
        </div>
      </div>
    </section>
  );
}

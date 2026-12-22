"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { layers } from "@/content/site";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";
import { Arrow } from "./Hero";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";

export default function Layers() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="layers-title" className="relative bg-ink-950 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><p className="eyebrow">{layers.eyebrow}</p></Reveal>
            <SplitHeading
            id="layers-title"
              lines={layers.title}
              className="mt-5 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-medium uppercase leading-[1.02] tracking-[-0.02em]"
            />
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-[14rem] text-sm leading-relaxed text-fog md:text-right">{layers.note}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4 [perspective:1400px]">
          {layers.items.map((item, i) => (
            <motion.li
              key={item.n}
              initial={reduce ? false : { opacity: 0, rotateX: -18, y: 60 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "top center" }}
              className="bg-ink-900"
            >
              <Link href={item.href} className="group flex h-full flex-col">
                <div className="relative aspect-[26/19] overflow-hidden border-b border-white/[0.06] bg-[radial-gradient(ellipse_at_50%_60%,rgb(58_160_209/0.08),transparent_70%)]">
                  <ServiceVisual kind={item.visual === "response" ? "radar" : item.visual} />
                  <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-fog">Layer {item.n}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-medium uppercase tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{item.body}</p>
                  <div className="mt-auto flex items-center justify-between pt-8">
                    <span className="font-mono text-sm text-fog">{item.n}</span>
                    <span className="grid size-8 place-items-center rounded-full border border-white/10 transition-all duration-500 group-hover:-rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink-950">
                      <Arrow />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

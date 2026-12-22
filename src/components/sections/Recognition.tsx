"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { about } from "@/content/site";
import { SplitHeading } from "@/components/ui/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Registrations and agency logos from the live site, on light tiles so the official marks keep their colours. */
export function Recognition({ withHeading = true }: { withHeading?: boolean }) {
  const reduce = useReducedMotion();
  const r = about.recognition;
  return (
    <section aria-labelledby={withHeading ? "recognition-title" : undefined} aria-label={withHeading ? undefined : r.title} className="relative bg-ink-950 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        {withHeading && (
          <div className="mb-10 flex flex-col items-center text-center">
            <p className="eyebrow">{r.eyebrow}</p>
            <SplitHeading as="h2" id="recognition-title" lines={[r.title]} className="mt-4 font-display text-[clamp(1.7rem,3.4vw,2.6rem)] font-medium uppercase leading-[1.05] tracking-[-0.01em]" />
          </div>
        )}

        <motion.ul
          className="relative grid grid-cols-2 gap-3 overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900 p-3 sm:gap-4 sm:p-4 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        >
          {/* a scan beam passes over the row once it comes into view */}
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-10 w-24 bg-gradient-to-r from-transparent via-signal/25 to-transparent"
              variants={{ hidden: { left: "-10%" }, show: { left: "110%", transition: { duration: 1.6, delay: 0.5, ease: "easeInOut" } } }}
            />
          )}
          {r.items.map((it, i) => (
            <motion.li
              key={it.label}
              variants={reduce ? undefined : { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.1, ease: EASE } } }}
              className="group flex flex-col"
            >
              <div className="relative grid h-28 place-items-center rounded-2xl bg-white px-6 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 sm:h-32">
                <Image
                  src={BASE + it.logo}
                  alt={it.alt}
                  width={it.w}
                  height={it.h}
                  className="max-h-16 w-auto max-w-full object-contain sm:max-h-20"
                />
                <span aria-hidden="true" className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5 transition-shadow duration-500 group-hover:ring-2 group-hover:ring-signal/70" />
              </div>
              <div className="px-1 pb-1 pt-4">
                <p className="text-sm font-medium text-white">{it.label}</p>
                <p className="mt-1 font-mono text-[11px] leading-relaxed text-signal-soft">{it.detail}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

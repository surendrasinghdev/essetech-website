"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { serviceList, type Service } from "@/content/site";
import { serviceDetails } from "@/content/services";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

function Row({ s, i, onActive }: { s: Service; i: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  const d = serviceDetails[s.slug];

  return (
    <li ref={ref} className="border-t border-white/[0.07] py-12 first:border-t-0 lg:py-16">
      {/* inline visual on small screens */}
      <div className="relative mb-8 aspect-[26/15] overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900 lg:hidden">
        <ServiceVisual kind={s.visual} />
      </div>
      <div className="flex items-center gap-3">
        <span className={`grid size-10 place-items-center rounded-xl border transition-colors duration-500 ${inView ? "border-signal/50 bg-signal text-ink-950" : "border-white/10 text-signal"}`}>
          <ServiceIcon kind={s.visual} size={19} />
        </span>
        <span className="font-mono text-xs text-fog">{String(i + 1).padStart(2, "0")} / {String(serviceList.length).padStart(2, "0")}</span>
      </div>
      <h3 className={`mt-5 font-display text-3xl font-medium uppercase tracking-tight transition-colors duration-500 sm:text-4xl ${inView ? "text-white" : "text-white/50"}`}>{s.title}</h3>
      <p className="mt-4 max-w-lg leading-relaxed text-mist">{s.body}</p>
      <ul className="mt-6 grid max-w-lg gap-2 sm:grid-cols-2">
        {d.benefits.slice(0, 4).map((b) => (
          <li key={b.title} className="flex items-center gap-2 text-sm text-white/80">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3aa0d1" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg>
            {b.title}
          </li>
        ))}
      </ul>
      <Link href={`/services/${s.slug}/`} className="group mt-8 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-signal-soft">
        Explore {s.title}
        <span className="grid size-8 place-items-center rounded-full border border-signal/40 transition-all duration-500 group-hover:translate-x-1 group-hover:bg-signal group-hover:text-ink-950">→</span>
      </Link>
    </li>
  );
}

/** Sticky visual on the left that swaps as each service scrolls through the middle of the screen. */
export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const s = serviceList[active];
  return (
    <section aria-label="All services" className="relative bg-ink-950 pb-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div className="hidden lg:block">
          <div className="sticky top-28">
            <div className="hud relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-ink-800 to-ink-900">
              <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
              <div className="relative aspect-[26/22]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={s.slug}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
                    transition={{ duration: 0.55, ease: EASE }}
                  >
                    <ServiceVisual kind={s.visual} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="relative flex items-center justify-between border-t border-white/[0.06] px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em]">
                <AnimatePresence mode="wait">
                  <motion.span key={s.slug} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="text-white/80">
                    {s.title}
                  </motion.span>
                </AnimatePresence>
                <span className="text-fog">{String(active + 1).padStart(2, "0")} / 08</span>
              </div>
            </div>
            {/* progress ticks */}
            <div className="mt-5 flex gap-1.5" aria-hidden="true">
              {serviceList.map((x, i) => (
                <span key={x.slug} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-signal" : "bg-white/10"}`} />
              ))}
            </div>
          </div>
        </div>
        <ol>
          {serviceList.map((x, i) => (
            <Row key={x.slug} s={x} i={i} onActive={setActive} />
          ))}
        </ol>
      </div>
    </section>
  );
}

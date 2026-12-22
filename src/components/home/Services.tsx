"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { services, type Service } from "@/content/site";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";
import { Arrow } from "./Hero";

// Simple line icons, one per service
const ICONS: Record<Service["visual"], React.ReactNode> = {
  radar: <g><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="M12 12 18 6" /></g>,
  pulse: <path d="M3 12h4l2-5 4 10 2-5h6" />,
  shield: <g><path d="M12 3 19 6v5.5c0 4.4-2.9 7.7-7 9.5-4.1-1.8-7-5.1-7-9.5V6l7-3Z" /><path d="m9 12 2 2 4-4" /></g>,
  cloud: <path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18Z" />,
  identity: <g><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></g>,
  data: <g><ellipse cx="12" cy="6" rx="7" ry="2.8" /><path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" /></g>,
  network: <g><circle cx="12" cy="5" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="19" cy="18" r="2" /><path d="M11 6.8 6 16.2M13 6.8l5 9.4M7 18h10" /></g>,
  gauge: <g><path d="M4 16a8 8 0 1 1 16 0" /><path d="m12 16 4-5" /></g>,
};

export default function Services() {
  const [active, setActive] = useState(services.tabs[0].id);
  const tab = services.tabs.find((t) => t.id === active)!;
  const uid = useId();

  return (
    <section aria-labelledby="services-title" className="relative overflow-hidden bg-ink-950 py-28 sm:py-36">
      <div aria-hidden="true" className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,black,transparent)]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><p className="eyebrow">{services.eyebrow}</p></Reveal>
          <SplitHeading
            id="services-title"
            lines={services.title}
            className="mt-5 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-medium uppercase leading-[1.02] tracking-[-0.02em]"
          />
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-xl text-pretty leading-relaxed text-mist">{services.subtitle}</p>
          </Reveal>
        </div>

        {/* tabs */}
        <Reveal delay={0.2} className="mt-12 flex justify-center">
          <div role="tablist" aria-label="Service categories" className="relative flex justify-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.03] p-1">
            {services.tabs.map((t) => {
              const selected = t.id === active;
              return (
                <button
                  key={t.id}
                  role="tab"
                  id={`${uid}-tab-${t.id}`}
                  aria-selected={selected}
                  aria-controls={`${uid}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(t.id)}
                  onKeyDown={(e) => {
                    const i = services.tabs.findIndex((x) => x.id === active);
                    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                      const n = (i + (e.key === "ArrowRight" ? 1 : -1) + services.tabs.length) % services.tabs.length;
                      setActive(services.tabs[n].id);
                      document.getElementById(`${uid}-tab-${services.tabs[n].id}`)?.focus();
                    }
                  }}
                  className={`relative rounded-full px-3.5 py-2.5 text-[13px] font-medium transition-colors sm:px-5 sm:text-sm ${selected ? "text-ink-950" : "text-white/65 hover:text-white"}`}
                >
                  {selected && (
                    <motion.span
                      layoutId={`${uid}-pill`}
                      className="absolute inset-0 rounded-full bg-signal shadow-[0_0_24px_-4px_#3aa0d1]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* panel */}
        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="mt-10 min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.ul
              key={tab.id}
              className="grid gap-4 md:grid-cols-3"
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{ show: { transition: { staggerChildren: 0.07 } } }}
            >
              {tab.items.map((item) => (
                <motion.li
                  key={item.title}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
                    exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
                  }}
                >
                  <Link
                    href={`/services/${item.slug}/`}
                    className="group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-ink-800 to-ink-900 p-7 transition-colors duration-500 hover:border-signal/40"
                  >
                    {/* hover glow */}
                    <span aria-hidden="true" className="absolute -right-16 -top-16 size-48 rounded-full bg-signal/0 blur-3xl transition-colors duration-700 group-hover:bg-signal/20" />
                    <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-signal transition-colors group-hover:border-signal/40">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {ICONS[item.visual]}
                      </svg>
                    </span>
                    <h3 className="mt-auto pt-12 font-display text-xl font-medium uppercase tracking-tight text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-mist">{item.body}</p>
                    <ul className="mt-4 space-y-1.5">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2 text-[13px] text-white/70">
                          <span aria-hidden="true" className="size-1 rounded-full bg-signal" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-fog">
                      Learn more
                      <span className="grid size-8 place-items-center rounded-full border border-white/10 text-white transition-all duration-500 group-hover:-rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink-950">
                        <Arrow />
                      </span>
                    </span>
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

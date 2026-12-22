"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { layers } from "@/content/site";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";
import { Arrow } from "./Hero";

type Visual = (typeof layers.items)[number]["visual"];

/** Code-drawn illustrations instead of stock photos (keeps the page fast and on-brand). */
function LayerVisual({ kind }: { kind: Visual }) {
  const common = "absolute inset-0 h-full w-full";
  if (kind === "network") {
    const nodes = [[40, 50], [110, 30], [170, 80], [80, 120], [150, 150], [210, 40], [230, 130], [30, 160]];
    const edges = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 4], [1, 5], [5, 6], [4, 6], [3, 7], [2, 6]];
    return (
      <svg viewBox="0 0 260 190" className={common} aria-hidden="true">
        {edges.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#3aa0d1" strokeOpacity=".35" strokeDasharray="3 4" className="animate-dash" />
        ))}
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={i === 2 ? 7 : 4} fill={i === 2 ? "#3aa0d1" : "#0c1117"} stroke="#3aa0d1" />
            {i === 2 && <circle cx={x} cy={y} r={7} fill="none" stroke="#3aa0d1" className="animate-pulse-ring" style={{ transformBox: "fill-box", transformOrigin: "center" }} />}
          </g>
        ))}
      </svg>
    );
  }
  if (kind === "cloud") {
    return (
      <svg viewBox="0 0 260 190" className={common} aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M ${10} ${150 - i * 12} C 70 ${110 - i * 14}, 120 ${160 - i * 10}, 180 ${120 - i * 13} S 250 ${110 - i * 11}, 255 ${100 - i * 12}`}
            fill="none"
            stroke="#0097cd"
            strokeOpacity={0.12 + i * 0.07}
            className="transition-transform duration-1000 ease-out-expo group-hover:-translate-y-2"
            style={{ transitionDelay: `${i * 40}ms` }}
          />
        ))}
      </svg>
    );
  }
  if (kind === "identity") {
    return (
      <svg viewBox="0 0 260 190" className={common} aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => {
          const r = 14 + i * 10;
          return (
            <path
              key={i}
              d={`M ${130 - r} 120 A ${r} ${r * 1.15} 0 0 1 ${130 + r} 120`}
              fill="none"
              stroke="#3aa0d1"
              strokeOpacity={0.75 - i * 0.07}
              strokeDasharray={i % 2 ? "18 6" : "40 8 6 8"}
              strokeLinecap="round"
              className="animate-dash"
              style={{ animationDuration: `${2 + i * 0.4}s` }}
            />
          );
        })}
      </svg>
    );
  }
  // response: radar sweep
  return (
    <svg viewBox="0 0 260 190" className={common} aria-hidden="true">
      <defs>
        <radialGradient id="radar-g">
          <stop offset="0" stopColor="#3aa0d1" stopOpacity=".5" />
          <stop offset="1" stopColor="#3aa0d1" stopOpacity="0" />
        </radialGradient>
      </defs>
      {[25, 50, 75].map((r) => (
        <circle key={r} cx="130" cy="95" r={r} fill="none" stroke="#3aa0d1" strokeOpacity=".22" />
      ))}
      <path d="M130 20v150M55 95h150" stroke="#3aa0d1" strokeOpacity=".15" />
      <g className="animate-spin" style={{ transformOrigin: "130px 95px", animationDuration: "4s" }}>
        <path d="M130 95 L130 20 A75 75 0 0 1 195 57 Z" fill="url(#radar-g)" />
      </g>
      <circle cx="168" cy="70" r="3.5" fill="#ff5d5d" />
      <circle cx="168" cy="70" r="3.5" fill="none" stroke="#ff5d5d" className="animate-pulse-ring" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
      <circle cx="100" cy="125" r="2.5" fill="#3aa0d1" />
    </svg>
  );
}

export default function Layers() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="layers-title" className="relative bg-ink-950 py-28 sm:py-36">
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
              <Link href="/services/" className="group flex h-full flex-col">
                <div className="relative aspect-[26/19] overflow-hidden border-b border-white/[0.06] bg-[radial-gradient(ellipse_at_50%_60%,rgb(58_160_209/0.08),transparent_70%)]">
                  <LayerVisual kind={item.visual} />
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

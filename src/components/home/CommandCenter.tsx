"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { command } from "@/content/site";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";

/*
 * An illustrative security dashboard built in HTML/SVG.
 * It starts tilted back in 3D and lays flat as the visitor scrolls,
 * echoing the "command center" reveal in the reference video.
 * The numbers are UI decoration, not claims about the client.
 */

const AREA =
  "M0 120 C 30 110 45 70 70 78 S 110 40 135 58 S 170 96 195 70 S 240 20 265 36 S 300 84 330 64 S 370 30 400 44 L 400 160 L 0 160 Z";
const LINE =
  "M0 120 C 30 110 45 70 70 78 S 110 40 135 58 S 170 96 195 70 S 240 20 265 36 S 300 84 330 64 S 370 30 400 44";

const NODES = [
  [200, 120], [80, 60], [330, 50], [70, 190], [320, 200], [150, 230], [260, 30],
] as const;

const ALERTS = [
  { t: "Brute-force login blocked", s: "High", c: "text-alert bg-alert/10 border-alert/30" },
  { t: "Outdated TLS on edge node", s: "Medium", c: "text-amber bg-amber/10 border-amber/30" },
  { t: "New admin session verified", s: "Low", c: "text-signal bg-signal/10 border-signal/30" },
  { t: "Suspicious DNS request isolated", s: "High", c: "text-alert bg-alert/10 border-alert/30" },
];

export default function CommandCenter() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 });
  const rotateX = useTransform(p, [0, 1], [32, 0]);
  const scale = useTransform(p, [0, 1], [0.82, 1]);
  const y = useTransform(p, [0, 1], [80, 0]);
  const glow = useTransform(p, [0, 1], [0, 1]);

  return (
    <section aria-labelledby="command-title" className="relative overflow-hidden bg-ink-950 pb-20 pt-10 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><p className="eyebrow">{command.eyebrow}</p></Reveal>
          <SplitHeading
            id="command-title"
            lines={command.title}
            className="mt-5 font-display text-[clamp(2.2rem,5.4vw,4.4rem)] font-medium leading-[1] tracking-[-0.03em]"
          />
          <Reveal delay={0.15}><p className="mt-6 text-mist">{command.subtitle}</p></Reveal>
        </div>

        <div ref={ref} className="relative mt-16 [perspective:1600px]">
          <motion.div aria-hidden="true" style={{ opacity: glow }} className="absolute inset-x-[10%] -bottom-10 top-1/3 rounded-full bg-signal/20 blur-[100px]" />
          <motion.div
            style={reduce ? undefined : { rotateX, scale, y, transformOrigin: "50% 0%" }}
            className="relative overflow-hidden rounded-[22px] border border-white/10 bg-gradient-to-b from-[#121a22] to-ink-900 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9)]"
            role="img"
            aria-label="Illustration of a security operations dashboard"
          >
            {/* top bar */}
            <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3 sm:px-6">
              <span className="flex gap-1.5">
                <i className="size-2.5 rounded-full bg-white/15" />
                <i className="size-2.5 rounded-full bg-white/15" />
                <i className="size-2.5 rounded-full bg-white/15" />
              </span>
              <div className="ml-2 hidden flex-1 items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-fog sm:flex sm:max-w-xs">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor"><circle cx="5" cy="5" r="3.5" /><path d="m8 8 3 3" /></svg>
                CVE-2026<span className="animate-blink text-signal">|</span>
              </div>
              <span className="ml-auto flex items-center gap-2 rounded-full border border-signal/30 bg-signal/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-signal">
                <span className="size-1.5 rounded-full bg-signal shadow-[0_0_6px_#3aa0d1]" /> Live
              </span>
            </div>

            <div className="grid grid-cols-[52px_1fr] sm:grid-cols-[64px_1fr]">
              {/* sidebar */}
              <div className="flex flex-col items-center gap-4 border-r border-white/[0.06] py-5">
                {Array.from({ length: 6 }, (_, i) => (
                  <span key={i} className={`grid size-8 place-items-center rounded-lg ${i === 0 ? "bg-signal/15 text-signal" : "text-white/30"}`}>
                    <span className="size-3.5 rounded-[3px] border-[1.5px] border-current" />
                  </span>
                ))}
              </div>

              <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-[1.4fr_1fr]">
                {/* KPIs */}
                <div className="grid grid-cols-3 gap-3 lg:col-span-2">
                  {[
                    { k: "Blocked attacks · 24h", v: "4,871", d: "+12%" },
                    { k: "System health", v: "97%", d: "stable" },
                    { k: "Open vulnerabilities", v: "18", d: "-64%" },
                  ].map((m) => (
                    <div key={m.k} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 sm:p-4">
                      <p className="truncate font-mono text-[9px] uppercase tracking-[0.12em] text-fog sm:text-[10px]">{m.k}</p>
                      <p className="mt-2 font-display text-xl font-medium sm:text-3xl">{m.v}</p>
                      <p className="mt-1 font-mono text-[10px] text-signal">{m.d}</p>
                    </div>
                  ))}
                </div>

                {/* threat topology */}
                <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-fog">Threat topology</p>
                  <svg viewBox="0 0 400 260" className="mt-2 w-full">
                    <defs>
                      <pattern id="cc-dots" width="10" height="10" patternUnits="userSpaceOnUse">
                        <circle cx="1" cy="1" r="1" fill="#ffffff" fillOpacity=".06" />
                      </pattern>
                    </defs>
                    <rect width="400" height="260" fill="url(#cc-dots)" />
                    {NODES.slice(1).map(([x, yy], i) => (
                      <g key={i}>
                        <path id={`cc-edge-${i}`} d={`M ${x} ${yy} L ${NODES[0][0]} ${NODES[0][1]}`} stroke="#3aa0d1" strokeOpacity=".3" />
                        <circle cx={x} cy={yy} r="5" fill="#0c1117" stroke={i === 1 ? "#ff5d5d" : "#3aa0d1"} />
                        {!reduce && (
                          <circle r="2.5" fill={i === 1 ? "#ff5d5d" : "#bfe6f8"}>
                            <animateMotion dur={`${1.8 + i * 0.3}s`} repeatCount="indefinite">
                              <mpath href={`#cc-edge-${i}`} />
                            </animateMotion>
                          </circle>
                        )}
                      </g>
                    ))}
                    <circle cx={NODES[0][0]} cy={NODES[0][1]} r="16" fill="#3aa0d1" fillOpacity=".15" stroke="#3aa0d1" />
                    <path d="M200 111 205 114v4c0 3-2 5-5 6.5-3-1.5-5-3.5-5-6.5v-4Z" fill="#3aa0d1" />
                  </svg>
                </div>

                {/* bandwidth + alerts */}
                <div className="flex flex-col gap-4">
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-fog">Traffic inspected</p>
                    <svg viewBox="0 0 400 160" className="mt-2 w-full" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="cc-area" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#3aa0d1" stopOpacity=".45" />
                          <stop offset="1" stopColor="#3aa0d1" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <motion.path d={AREA} fill="url(#cc-area)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.6 }} />
                      <motion.path d={LINE} fill="none" stroke="#3aa0d1" strokeWidth="2" initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }} />
                    </svg>
                  </div>
                  <ul className="space-y-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                    <li className="mb-1 font-mono text-[10px] uppercase tracking-[0.15em] text-fog">Recent alerts</li>
                    {ALERTS.map((a, i) => (
                      <motion.li
                        key={a.t}
                        className="flex items-center justify-between gap-3 text-xs"
                        initial={{ opacity: 0, x: 16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + i * 0.12, duration: 0.6 }}
                      >
                        <span className="truncate text-white/80">{a.t}</span>
                        <span className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase ${a.c}`}>{a.s}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

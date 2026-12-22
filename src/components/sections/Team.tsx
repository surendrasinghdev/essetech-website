"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { team, type Member } from "@/content/team";
import { mulberry32 } from "@/lib/random";
import { Reveal } from "@/components/ui/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

export const initials = (name: string) =>
  name
    .replace(/,.*$/, "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/** Generated monogram badge: arcs seeded from the name, initials in the centre. No photos needed. */
export function Avatar({ name, size = 96 }: { name: string; size?: number }) {
  const rand = mulberry32(hash(name));
  const arcs = Array.from({ length: 3 }, (_, i) => {
    const r = 44 - i * 7;
    const len = 2 * Math.PI * r;
    const seg = len * (0.25 + rand() * 0.45);
    return { r, dash: `${seg.toFixed(1)} ${(len - seg).toFixed(1)}`, rot: Math.round(rand() * 360), dur: 10 + i * 6 };
  });
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="shrink-0">
      <circle cx="50" cy="50" r="49" fill="#0c1117" stroke="#3aa0d1" strokeOpacity=".25" />
      {arcs.map((a, i) => (
        <g key={i} className="animate-spin-slow [animation-play-state:paused] group-hover:[animation-play-state:running]" style={{ transformOrigin: "50px 50px", animationDuration: `${a.dur}s` }}>
          <circle cx="50" cy="50" r={a.r} fill="none" stroke={i === 0 ? "#3aa0d1" : "#8fd3f2"} strokeOpacity={0.9 - i * 0.25} strokeWidth={i === 0 ? 2 : 1.2} strokeLinecap="round" strokeDasharray={a.dash} transform={`rotate(${a.rot} 50 50)`} />
        </g>
      ))}
      <text x="50" y="57" textAnchor="middle" fontFamily="var(--font-grotesk)" fontWeight="600" fontSize="22" fill="#fff">
        {initials(name)}
      </text>
    </svg>
  );
}

function BioDialog({ member, onClose }: { member: Member | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (member && ref.current && !ref.current.open) ref.current.showModal();
  }, [member]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-labelledby="bio-name"
      className="m-auto w-[min(680px,calc(100vw-2rem))] rounded-3xl border border-white/10 bg-ink-900 p-0 text-white shadow-[0_40px_120px_-20px_rgb(0_0_0/0.9)] backdrop:bg-ink-950/80 backdrop:backdrop-blur-sm"
    >
      {member && (
        <div className="max-h-[80dvh] overflow-y-auto p-7 sm:p-10" data-lenis-prevent>
          <div className="group flex items-center gap-5">
            <Avatar name={member.name} size={72} />
            <div>
              <h2 id="bio-name" className="font-display text-2xl font-medium">{member.name}</h2>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-signal-soft">{member.role}</p>
            </div>
          </div>
          <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-mist">
            {member.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <form method="dialog" className="mt-8">
            <button className="btn btn-outline btn-sm" type="submit">
              <span>Close</span>
              <span className="btn-chip" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </span>
            </button>
          </form>
        </div>
      )}
    </dialog>
  );
}

const FOUNDER_CERTS = [
  "Security Operations Center (SOC)",
  "AWS Cloud",
  "IT Auditing",
  "Governance, Risk & Compliance (GRC)",
  "Certified SAFe® 6 Agilist",
  "Registered Scrum Master",
  "Registered Product Owner",
  "ICAgile Certified Professional",
];

export function TeamSection() {
  const [active, setActive] = useState<Member | null>(null);
  const reduce = useReducedMotion();
  const [founder, ...rest] = team;

  return (
    <>
      {/* Founder spotlight */}
      <section aria-labelledby="founder-title" className="relative bg-ink-950 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <article className="group hud relative grid overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 lg:grid-cols-[0.9fr_1.4fr]">
              <div className="relative flex flex-col items-center justify-center gap-6 border-b border-white/[0.06] p-10 lg:border-b-0 lg:border-r">
                <div aria-hidden="true" className="grid-bg absolute inset-0 [mask-image:radial-gradient(circle,black,transparent_70%)]" />
                <div className="relative">
                  <span aria-hidden="true" className="absolute inset-0 rounded-full bg-signal/25 blur-3xl" />
                  <div className="relative"><Avatar name={founder.name} size={190} /></div>
                </div>
                <p className="relative font-mono text-[10px] uppercase tracking-[0.24em] text-fog">Founder</p>
              </div>
              <div className="p-8 sm:p-12">
                <p className="eyebrow">Founder</p>
                <h2 id="founder-title" className="mt-4 font-display text-3xl font-medium sm:text-4xl">{founder.name}</h2>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-signal-soft">{founder.role}</p>
                <p className="mt-6 leading-relaxed text-mist">{founder.bio[0]}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {FOUNDER_CERTS.map((c) => (
                    <li key={c} className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs text-white/75">{c}</li>
                  ))}
                </ul>
                <button type="button" onClick={() => setActive(founder)} className="btn btn-outline btn-sm mt-8">
                  <span>Read full bio</span>
                  <span className="btn-chip" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                </button>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Team grid */}
      <section aria-labelledby="team-title" className="relative bg-ink-950 pb-20 sm:pb-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex items-end justify-between gap-6">
            <h2 id="team-title" className="font-display text-2xl font-medium uppercase tracking-tight sm:text-3xl">Leadership & partners</h2>
            <span className="font-mono text-xs text-fog">{String(rest.length).padStart(2, "0")} members</span>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 [perspective:1400px]">
            {rest.map((m, i) => (
              <motion.li
                key={m.name}
                initial={reduce ? false : { opacity: 0, rotateX: -14, y: 40 }}
                whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.9, delay: (i % 4) * 0.08, ease: EASE }}
                style={{ transformOrigin: "top center" }}
              >
                <button
                  type="button"
                  onClick={() => setActive(m)}
                  aria-haspopup="dialog"
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-ink-800 to-ink-900 p-6 text-left transition-colors duration-500 hover:border-signal/40"
                >
                  <span aria-hidden="true" className="absolute -right-12 -top-12 size-36 rounded-full bg-signal/0 blur-3xl transition-colors duration-700 group-hover:bg-signal/20" />
                  <Avatar name={m.name} size={72} />
                  <h3 className="mt-6 font-display text-lg font-medium text-white">{m.name}</h3>
                  <p className="mt-1 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-signal-soft">{m.role}</p>
                  <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-mist">{m.bio[0]}</p>
                  <span className="mt-auto flex items-center justify-between pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-fog">
                    Read bio
                    <span className="grid size-8 place-items-center rounded-full border border-white/10 text-white transition-all duration-500 group-hover:-rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink-950">→</span>
                  </span>
                </button>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <BioDialog member={active} onClose={() => setActive(null)} />
    </>
  );
}

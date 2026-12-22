"use client";

import { ActionLink } from "@/components/ui/Button";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { hero } from "@/content/site";
import VaultCabinet from "./VaultCabinet";
import BinaryField from "./BinaryField";

const EASE = [0.16, 1, 0.3, 1] as const;

// One filing-cabinet "tile" (drawer face + handle + label plate) for the corridor walls.
const DRAWER_TILE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='104'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23262c2d'/%3E%3Cstop offset='1' stop-color='%23121617'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='150' height='104' fill='%23070909'/%3E%3Crect x='4' y='4' width='142' height='96' rx='3' fill='url(%23g)' stroke='%23343b3d'/%3E%3Crect x='12' y='12' width='126' height='80' rx='2' fill='none' stroke='%23000' stroke-opacity='.5'/%3E%3Crect x='60' y='22' width='30' height='18' rx='2' fill='%23161a1b' stroke='%234a5355'/%3E%3Crect x='64' y='26' width='22' height='10' fill='%23545e60'/%3E%3Crect x='55' y='50' width='40' height='7' rx='3.5' fill='%23394143'/%3E%3C/svg%3E\")";

// Status LEDs lit inside a few drawer label plates (tile = 150x104, plate at x64 y26, 22x10).
// A few per wall, one green and two red, each blinking on its own rhythm.
const LEDS = {
  left: [
    { col: 0, row: 5, c: "#3cf59b", dur: 3.4, delay: 0 },
    { col: 1, row: 3, c: "#ff5d5d", dur: 2.6, delay: 1.1 },
    { col: 2, row: 7, c: "#ff5d5d", dur: 4.1, delay: 2.2 },
  ],
  right: [
    { col: 0, row: 4, c: "#ff5d5d", dur: 3.1, delay: 0.6 },
    { col: 1, row: 6, c: "#3cf59b", dur: 3.8, delay: 1.7 },
    { col: 2, row: 8, c: "#ff5d5d", dur: 2.9, delay: 2.8 },
  ],
} as const;

function Led({ side, col, row, c, dur, delay }: { side: "left" | "right"; col: number; row: number; c: string; dur: number; delay: number }) {
  return (
    <span
      className="absolute h-[10px] w-[22px] animate-led rounded-[1px]"
      style={{
        [side]: col * 150 + 64,
        top: row * 104 + 26,
        backgroundColor: c,
        boxShadow: `0 0 6px ${c}, 0 0 16px ${c}, 0 0 34px ${c}88`,
        animationDuration: `${dur}s`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

// Loose sheets of paper drifting in the corridor (pure CSS).
const SHEETS = [
  { l: "6%", t: "58%", s: 74, r: -18, d: 0, b: 0 },
  { l: "15%", t: "78%", s: 52, r: 24, d: 1.4, b: 1 },
  { l: "80%", t: "54%", s: 88, r: 14, d: 0.6, b: 0 },
  { l: "89%", t: "76%", s: 60, r: -30, d: 2.1, b: 1 },
  { l: "72%", t: "86%", s: 46, r: 36, d: 3, b: 2 },
  { l: "24%", t: "90%", s: 40, r: -8, d: 2.6, b: 2 },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  const textY = useTransform(p, [0, 1], [0, -140]);
  const textOpacity = useTransform(p, [0, 0.45], [1, 0]);
  const cabScale = useTransform(p, [0, 1], [1, 1.18]);
  const cabY = useTransform(p, [0, 1], [0, 80]);
  const roomScale = useTransform(p, [0, 1], [1, 1.25]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="noise relative isolate flex min-h-[max(100svh,860px)] flex-col overflow-hidden bg-ink-950 pt-28 sm:pt-32"
    >
      {/* ---------- corridor of filing cabinets (CSS 3D) ---------- */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { scale: roomScale }}
        className="pointer-events-none absolute inset-0 -z-10 [perspective:900px] [perspective-origin:50%_42%]"
      >
        <div
          className="absolute -bottom-[10%] -top-[10%] left-0 w-[58%] origin-left [transform:rotateY(74deg)]"
          style={{ backgroundImage: DRAWER_TILE, backgroundSize: "150px 104px" }}
        >
          {LEDS.left.map((l, i) => (
            <Led key={i} side="left" {...l} />
          ))}
        </div>
        <div
          className="absolute -bottom-[10%] -top-[10%] right-0 w-[58%] origin-right [transform:rotateY(-74deg)]"
          style={{ backgroundImage: DRAWER_TILE, backgroundSize: "150px 104px", backgroundPosition: "right top" }}
        >
          {LEDS.right.map((l, i) => (
            <Led key={i} side="right" {...l} />
          ))}
        </div>
        <div
          className="absolute -left-[20%] -right-[20%] bottom-0 h-[70%] origin-bottom [transform:rotateX(80deg)] [mask-image:linear-gradient(to_top,black_35%,transparent)]"
          style={{
            background:
              "repeating-linear-gradient(90deg, transparent 0 139px, rgb(255 255 255 / .05) 139px 140px), repeating-linear-gradient(0deg, transparent 0 139px, rgb(255 255 255 / .05) 139px 140px), linear-gradient(to top, #1a2129, #080b0f)",
          }}
        />
        {/* depth fog: darken the vanishing point and the outer edges */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_32%_45%_at_50%_42%,#04070b_30%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,transparent_40%,#04070b_100%)]" />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ink-950 to-transparent" />
      </motion.div>

      {/* binary code drifting down the top band */}
      <BinaryField className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38%] w-full opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      {/* drifting paper sheets */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
        {SHEETS.map((s, i) => (
          <motion.span
            key={i}
            className="absolute block"
            style={{ left: s.l, top: s.t, width: s.s, height: s.s * 0.78, filter: s.b ? `blur(${s.b}px)` : undefined }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 0.55 - s.b * 0.12, y: 0 }}
            transition={{ duration: 1.6, delay: 0.8 + i * 0.15, ease: EASE }}
          >
            <span
              className="block size-full animate-float bg-gradient-to-br from-[#d9dedd] via-[#9aa2a1] to-[#5f6766] [clip-path:polygon(4%_0,100%_8%,94%_100%,0_88%)]"
              style={{ ["--r" as string]: `${s.r}deg`, animationDelay: `${s.d}s` }}
            />
          </motion.span>
        ))}
      </div>

      {/* ---------- copy ---------- */}
      <motion.div
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 text-center"
      >
        <motion.p
          className="eyebrow mb-6 inline-flex items-center gap-2 rounded-full border border-signal/25 bg-signal/[0.06] px-3.5 py-1.5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        >
          <span className="relative inline-flex size-1.5">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-signal" />
            <span className="relative size-1.5 rounded-full bg-signal" />
          </span>
          {hero.eyebrow}
        </motion.p>

        <h1
          id="hero-title"
          className="font-display text-[clamp(2.1rem,5.6vw,4.4rem)] font-semibold leading-[1] tracking-[-0.035em]"
        >
          {hero.title.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block text-gradient"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, delay: 0.35 + i * 0.12, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-mist sm:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
        >
          <ActionLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ActionLink>
          <ActionLink href={hero.secondaryCta.href} variant="outline">
            {hero.secondaryCta.label}
          </ActionLink>
        </motion.div>
      </motion.div>

      {/* ---------- the vault ---------- */}
      <motion.div
        style={reduce ? undefined : { scale: cabScale, y: cabY }}
        className="relative z-0 mt-4 w-full flex-1 origin-top px-2 sm:-mt-2 sm:px-6"
      >
        <VaultCabinet tags={hero.tags} />
      </motion.div>

      {/* hand-off into the next section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
    </section>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

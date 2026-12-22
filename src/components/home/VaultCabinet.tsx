"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { binaryString, mulberry32 } from "@/lib/random";

/*
 * The hero centerpiece: a holographic server/vault cabinet drawn entirely in SVG.
 * Sequence:
 *   1. the frame rails draw themselves
 *   2. five drawers materialise one by one, top to bottom (scan-wipe)
 *   3. handles light up, connector lines reach out to the feature tags
 *   4. idle loop: a scan beam sweeps down, drawers slide open/closed in turn,
 *      and data packets travel along the connectors
 */

const W = 800;
const H = 620;
const X0 = 290; // cabinet front, left
const X1 = 510; // cabinet front, right
const DW = 204; // drawer width
const DH = 92; // drawer height
const DX = 298; // drawer x
const drawerY = (i: number) => 80 + i * 100;
const DRAWERS = [0, 1, 2, 3, 4];

export const TAG_ANCHORS = [
  { side: "left", y: 175 },
  { side: "right", y: 262 },
  { side: "left", y: 395 },
  { side: "right", y: 520 },
] as const;
const TAG_GAP = 75; // connector length

const EASE = [0.16, 1, 0.3, 1] as const;

export default function VaultCabinet({ tags }: { tags: readonly string[] }) {
  const reduce = useReducedMotion();
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  // Deterministic binary "data" so SSR and client markup match.
  const bits = useMemo(() => {
    const r = mulberry32(7);
    return DRAWERS.map(() => [binaryString(r, 12), binaryString(r, 9), binaryString(r, 10), binaryString(r, 7)]);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), reduce ? 0 : 2600);
    return () => clearTimeout(t);
  }, [reduce]);

  useEffect(() => {
    if (!ready || reduce) return;
    const order = [2, 0, 3, 1, 4];
    let k = 0;
    const id = setInterval(() => {
      setOpenIdx((cur) => (cur === null ? order[k++ % order.length] : null));
    }, 1500);
    return () => clearInterval(id);
  }, [ready, reduce]);

  const t0 = reduce ? 0 : 0.5; // initial delay before the build starts
  const dur = (s: number) => (reduce ? 0 : s);

  return (
    <div className="relative mx-auto aspect-[800/620] w-full max-w-[820px]">
      {/* soft green bloom behind the cabinet */}
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-[8%] h-[92%] w-[42%] -translate-x-1/2 rounded-[40%] bg-signal/25 blur-[70px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: openIdx === null ? 0.75 : 1 }}
        transition={{ duration: dur(1.2), delay: openIdx === null && !ready ? t0 + 1.2 : 0 }}
      />

      <svg viewBox={`0 0 ${W} ${H}`} className="relative h-full w-full overflow-visible" role="img" aria-label="Animated secure vault cabinet">
        <defs>
          <linearGradient id="vc-drawer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3cf59b" stopOpacity=".42" />
            <stop offset="1" stopColor="#11c46a" stopOpacity=".26" />
          </linearGradient>
          <linearGradient id="vc-top" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#8dffc5" stopOpacity=".55" />
            <stop offset="1" stopColor="#3cf59b" stopOpacity=".08" />
          </linearGradient>
          <linearGradient id="vc-rail" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#3cf59b" stopOpacity=".15" />
            <stop offset=".5" stopColor="#3cf59b" stopOpacity=".45" />
            <stop offset="1" stopColor="#3cf59b" stopOpacity=".15" />
          </linearGradient>
          <linearGradient id="vc-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c8ffe3" stopOpacity="0" />
            <stop offset=".85" stopColor="#c8ffe3" stopOpacity=".55" />
            <stop offset="1" stopColor="#ffffff" stopOpacity=".95" />
          </linearGradient>
          <pattern id="vc-lines" width="4" height="3" patternUnits="userSpaceOnUse">
            <rect width="4" height="1" fill="#b6ffd9" fillOpacity=".22" />
          </pattern>
          <filter id="vc-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {DRAWERS.map((i) => (
            <clipPath id={`vc-clip-${i}`} key={i}>
              <motion.rect
                x={DX - 20}
                y={drawerY(i) - 20}
                width={DW + 40}
                initial={{ height: reduce ? DH + 40 : 0 }}
                animate={{ height: DH + 40 }}
                transition={{ duration: dur(0.7), delay: t0 + 0.7 + i * 0.16, ease: EASE }}
              />
            </clipPath>
          ))}
          <clipPath id="vc-beam-clip">
            <rect x={X0} y={66} width={X1 - X0} height={530} />
          </clipPath>
          {TAG_ANCHORS.map((a, i) => (
            <path
              key={i}
              id={`vc-wire-${i}`}
              d={
                a.side === "left"
                  ? `M ${X0 - TAG_GAP} ${a.y} H ${X0 - 22} L ${X0 - 8} ${a.y + 14} H ${X0}`
                  : `M ${X1 + TAG_GAP} ${a.y} H ${X1 + 22} L ${X1 + 8} ${a.y - 14} H ${X1}`
              }
            />
          ))}
        </defs>

        {/* floor reflection */}
        <motion.ellipse
          cx={400}
          cy={598}
          rx={170}
          ry={16}
          fill="#3cf59b"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.28 }}
          transition={{ duration: dur(1), delay: t0 + 1.4 }}
          style={{ filter: "blur(10px)" }}
        />

        {/* ---- frame: posts, cap and base ---- */}
        <g stroke="#3cf59b" strokeWidth="1.4" fill="none" filter="url(#vc-glow)">
          {[
            `M ${X0 - 14} 596 V 52 H ${X0}`,
            `M ${X1 + 14} 596 V 52 H ${X1}`,
            `M ${X0} 52 V 596`,
            `M ${X1} 52 V 596`,
            `M ${X0 - 20} 52 H ${X1 + 20} L ${X1 + 8} 66 H ${X0 - 8} Z`,
            `M ${X0 - 20} 596 H ${X1 + 20}`,
          ].map((d, i) => (
            <motion.path
              key={i}
              d={d}
              initial={{ pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: dur(1.1), delay: t0 + i * 0.08, ease: EASE }}
            />
          ))}
        </g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur(0.8), delay: t0 + 0.6 }}>
          <rect x={X0 - 14} y={66} width={14} height={530} fill="url(#vc-rail)" />
          <rect x={X1} y={66} width={14} height={530} fill="url(#vc-rail)" />
          {/* rack screw marks on the posts */}
          {Array.from({ length: 26 }, (_, k) => (
            <g key={k} fill="#8dffc5" fillOpacity=".5">
              <rect x={X0 - 9} y={74 + k * 20} width={4} height={2} />
              <rect x={X1 + 5} y={74 + k * 20} width={4} height={2} />
            </g>
          ))}
        </motion.g>

        {/* ---- drawers ---- */}
        {DRAWERS.map((i) => {
          const y = drawerY(i);
          const isOpen = openIdx === i;
          return (
            <g key={i} clipPath={`url(#vc-clip-${i})`}>
              {/* the "inside" revealed when a drawer slides out */}
              <motion.path
                d={`M ${DX} ${y} L ${DX + DW} ${y} L ${DX + DW + 6} ${y - 6} L ${DX - 6} ${y - 6} Z`}
                fill="url(#vc-top)"
                initial={false}
                animate={{ opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              />
              <motion.g
                initial={false}
                animate={isOpen ? { y: 7, scale: 1.045 } : { y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: EASE }}
                style={{ transformOrigin: `400px ${y + DH / 2}px`, transformBox: "view-box" }}
              >
                <rect x={DX} y={y} width={DW} height={DH} rx={3} fill="url(#vc-drawer)" stroke="#3cf59b" strokeOpacity=".9" />
                <rect x={DX} y={y} width={DW} height={DH} rx={3} fill="url(#vc-lines)" />
                <rect x={DX + 8} y={y + 8} width={DW - 16} height={DH - 16} rx={2} fill="none" stroke="#b6ffd9" strokeOpacity=".35" strokeWidth=".8" />
                {/* binary readouts */}
                <g fontFamily="ui-monospace, monospace" fontSize="7.5" fill="#d6ffe9" fillOpacity=".75">
                  <text x={DX + 14} y={y + 22}>{bits[i][0]}</text>
                  <text x={DX + 14} y={y + 32}>{bits[i][1]}</text>
                  <text x={DX + DW - 14} y={y + DH - 22} textAnchor="end">{bits[i][2]}</text>
                  <text x={DX + DW - 14} y={y + DH - 12} textAnchor="end">{bits[i][3]}</text>
                </g>
                {/* handle */}
                <motion.g
                  initial={{ opacity: reduce ? 1 : 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: dur(0.4), delay: t0 + 1.3 + i * 0.16 }}
                  filter="url(#vc-glow)"
                >
                  <rect x={376} y={y + DH / 2 - 10} width={48} height={20} rx={2} fill="#3cf59b" fillOpacity=".25" stroke="#8dffc5" />
                  <motion.rect
                    x={382}
                    y={y + DH / 2 - 5}
                    width={36}
                    height={10}
                    rx={1}
                    fill="#b6ffd9"
                    animate={{ fillOpacity: isOpen ? 1 : 0.7 }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.g>
                {/* activity LED */}
                <circle cx={DX + DW - 12} cy={y + 12} r={2} fill={isOpen ? "#ffffff" : "#3cf59b"} />
              </motion.g>
            </g>
          );
        })}

        {/* ---- scan beam (idle loop) ---- */}
        {ready && !reduce && (
          <g clipPath="url(#vc-beam-clip)">
            <rect
              x={X0}
              y={66}
              width={X1 - X0}
              height={52}
              fill="url(#vc-beam)"
              className="animate-scan"
              style={{ transformBox: "fill-box", mixBlendMode: "screen" }}
            />
          </g>
        )}

        {/* ---- connectors to the feature tags ---- */}
        <g className="hidden sm:inline">
          {TAG_ANCHORS.map((a, i) => (
            <motion.g
              key={i}
              initial={{ opacity: reduce ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: dur(0.6), delay: t0 + 2.1 + i * 0.12 }}
            >
              <use href={`#vc-wire-${i}`} fill="none" stroke="#3cf59b" strokeOpacity=".7" strokeDasharray="3 5" className="animate-dash" />
              <circle cx={a.side === "left" ? X0 : X1} cy={a.side === "left" ? a.y + 14 : a.y - 14} r={2.5} fill="#8dffc5" />
              {!reduce && (
                <rect width="5" height="5" x="-2.5" y="-2.5" fill="#d6ffe9" filter="url(#vc-glow)">
                  <animateMotion dur={`${2.2 + i * 0.35}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                    <mpath href={`#vc-wire-${i}`} />
                  </animateMotion>
                </rect>
              )}
            </motion.g>
          ))}
        </g>
      </svg>

      {/* ---- feature tags (HTML so text stays crisp & accessible) ---- */}
      <ul className="hidden sm:block">
        {TAG_ANCHORS.map((a, i) => {
          const edge = a.side === "left" ? X0 - TAG_GAP : X1 + TAG_GAP;
          const pos =
            a.side === "left"
              ? { right: `${100 - (edge / W) * 100}%` }
              : { left: `${(edge / W) * 100}%` };
          return (
            <motion.li
              key={tags[i]}
              className="absolute -translate-y-1/2 whitespace-nowrap rounded-full border border-white/15 bg-ink-950/85 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white shadow-[0_8px_30px_-8px_rgb(0_0_0/0.9)] backdrop-blur md:px-4 md:text-[11px]"
              style={{ top: `${(a.y / H) * 100}%`, ...pos }}
              initial={reduce ? false : { opacity: 0, x: a.side === "left" ? -16 : 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: t0 + 2.2 + i * 0.12, ease: EASE }}
            >
              <span className="mr-2 inline-block size-1.5 rounded-full bg-signal align-middle shadow-[0_0_8px_#3cf59b]" />
              {tags[i]}
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

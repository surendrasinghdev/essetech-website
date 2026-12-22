"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { serviceList } from "@/content/site";
import { team } from "@/content/team";
import { ICON } from "@/components/ui/Logo";

const B = "#3aa0d1";
const BS = "#8fd3f2";
const INK = "#0c1117";
const EASE = [0.16, 1, 0.3, 1] as const;

export type PageVisualKind = "orbit" | "matrix" | "constellation" | "terminal" | "signal" | "scan";

/** Large animated hero illustration for the inner pages. Pure SVG + motion. */
export function PageVisual({ kind }: { kind: PageVisualKind }) {
  const uid = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const draw = (delay = 0, duration = 1.4) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration, delay, ease: EASE },
        };
  const pop = (delay = 0) =>
    reduce ? {} : { initial: { scale: 0, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 0.7, delay, ease: EASE } };

  const frame = (children: React.ReactNode) => (
    <svg viewBox="0 0 520 460" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-glow`}>
          <stop offset="0" stopColor={B} stopOpacity=".35" />
          <stop offset="1" stopColor={B} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="260" cy="230" r="200" fill={`url(#${uid}-glow)`} />
      {children}
    </svg>
  );

  if (kind === "orbit") {
    // Brand mark at the core, three principles orbiting it (About page)
    const orbits = [
      { rx: 210, ry: 70, rot: -18, label: "TRUST", dur: 9 },
      { rx: 190, ry: 92, rot: 28, label: "INNOVATION", dur: 12 },
      { rx: 150, ry: 150, rot: 0, label: "EXCELLENCE", dur: 16 },
    ];
    return frame(
      <>
        {orbits.map((o, i) => {
          const d = `M ${260 - o.rx} 230 a ${o.rx} ${o.ry} 0 1 0 ${o.rx * 2} 0 a ${o.rx} ${o.ry} 0 1 0 ${-o.rx * 2} 0`;
          return (
            <g key={o.label} transform={`rotate(${o.rot} 260 230)`}>
              <motion.path id={`${uid}-o${i}`} d={d} fill="none" stroke={B} strokeOpacity=".35" strokeDasharray={i === 2 ? "2 6" : undefined} {...draw(0.2 + i * 0.25, 1.8)} />
              <g>
                <circle r="6" fill={BS} style={{ filter: `drop-shadow(0 0 8px ${B})` }} />
                <text x="12" y="4" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="2" fill="#e9eef3" transform={`rotate(${-o.rot})`}>
                  {o.label}
                </text>
                <animateMotion dur={`${o.dur}s`} repeatCount="indefinite" begin={`${i * -2}s`}>
                  <mpath href={`#${uid}-o${i}`} />
                </animateMotion>
              </g>
            </g>
          );
        })}
        <motion.g {...pop(0.1)} style={{ transformOrigin: "260px 230px" }}>
          <circle cx="260" cy="230" r="64" fill={INK} stroke={B} strokeOpacity=".6" />
          <circle cx="260" cy="230" r="64" fill="none" stroke={B} className="animate-pulse-ring" style={{ transformOrigin: "260px 230px" }} />
          {/* the real brand mark (traced from the client logo) */}
          <path d={ICON} fill={B} transform="translate(222.4 190) scale(.8)" />
        </motion.g>
      </>,
    );
  }

  if (kind === "matrix") {
    // Shield core wired to all eight services (Services page)
    const n = serviceList.length;
    return frame(
      <>
        <circle cx="260" cy="230" r="176" fill="none" stroke={B} strokeOpacity=".25" strokeDasharray="3 7" className="animate-spin-slow" style={{ transformOrigin: "260px 230px" }} />
        {serviceList.map((s, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          const x = 260 + Math.cos(a) * 176;
          const y = 230 + Math.sin(a) * 176;
          const d = `M260 230 L${x.toFixed(1)} ${y.toFixed(1)}`;
          return (
            <g key={s.slug}>
              <motion.path id={`${uid}-m${i}`} d={d} stroke={B} strokeOpacity=".4" strokeDasharray="2 5" {...draw(0.3 + i * 0.08, 1)} />
              <circle r="2.6" fill={BS}>
                <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${i * 0.3}s`}>
                  <mpath href={`#${uid}-m${i}`} />
                </animateMotion>
              </circle>
              <motion.g {...pop(0.6 + i * 0.08)} style={{ transformOrigin: `${x}px ${y}px` }}>
                <circle cx={x} cy={y} r="22" fill={INK} stroke={B} strokeOpacity=".7" />
                <text x={x} y={y + 4} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill={BS}>
                  {String(i + 1).padStart(2, "0")}
                </text>
              </motion.g>
            </g>
          );
        })}
        <motion.g {...pop(0.15)} style={{ transformOrigin: "260px 230px" }}>
          <path d="M260 168 312 188v42c0 33-21.8 57.6-52 71.2-30.2-13.6-52-38.2-52-71.2v-42l52-20Z" fill={INK} stroke={B} strokeWidth="2" />
          <path d="M260 168 312 188v42c0 33-21.8 57.6-52 71.2-30.2-13.6-52-38.2-52-71.2v-42l52-20Z" fill="none" stroke={B} className="animate-pulse-ring" style={{ transformOrigin: "260px 235px" }} />
          <path d="m238 232 15 15 30-32" fill="none" stroke={BS} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
      </>,
    );
  }

  if (kind === "constellation") {
    // Each team member is a node in the network (Team page)
    const pts = [
      [260, 120], [130, 170], [390, 165], [80, 300], [200, 270], [320, 290], [440, 300], [170, 390], [360, 395],
    ];
    const links = [[0, 1], [0, 2], [1, 4], [2, 5], [1, 3], [3, 7], [4, 5], [5, 6], [4, 7], [5, 8], [6, 8], [0, 4], [0, 5]];
    const initials = team.map((m) =>
      m.name
        .replace(/,.*$/, "")
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join(""),
    );
    return frame(
      <>
        {links.map(([a, b], i) => (
          <motion.path key={i} id={`${uid}-l${i}`} d={`M${pts[a][0]} ${pts[a][1]} L${pts[b][0]} ${pts[b][1]}`} stroke={B} strokeOpacity=".35" {...draw(0.2 + i * 0.06, 1.2)} />
        ))}
        {links.slice(0, 6).map((_, i) => (
          <circle key={i} r="2.4" fill={BS}>
            <animateMotion dur={`${2 + (i % 3) * 0.6}s`} repeatCount="indefinite" begin={`${i * 0.5}s`}>
              <mpath href={`#${uid}-l${i}`} />
            </animateMotion>
          </circle>
        ))}
        {pts.map(([x, y], i) => (
          <motion.g key={i} {...pop(0.5 + i * 0.07)} style={{ transformOrigin: `${x}px ${y}px` }}>
            <circle cx={x} cy={y} r={i === 0 ? 34 : 25} fill={INK} stroke={B} strokeOpacity={i === 0 ? 1 : 0.6} />
            {i === 0 && <circle cx={x} cy={y} r="34" fill="none" stroke={B} className="animate-pulse-ring" style={{ transformOrigin: `${x}px ${y}px` }} />}
            <text x={x} y={y + 5} textAnchor="middle" fontFamily="var(--font-grotesk)" fontWeight="600" fontSize={i === 0 ? 17 : 13} fill={i === 0 ? "#fff" : BS}>
              {initials[i] ?? ""}
            </text>
          </motion.g>
        ))}
      </>,
    );
  }

  if (kind === "terminal") {
    // Threat-intel console typing its feed (Blog page)
    const lines = [
      { t: "$ intel --feed latest", c: "#e9eef3" },
      { t: "› indexing reports …", c: "#6d7986" },
      { t: "› risk        ██████░░  assessments", c: BS },
      { t: "› monitoring  ████████  24/7 soc", c: BS },
      { t: "› response    █████░░░  playbooks", c: BS },
      { t: "✓ feed ready", c: "#7ee0a1" },
    ];
    return frame(
      <>
        <motion.g {...(reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease: EASE } })}>
          <rect x="40" y="70" width="440" height="300" rx="16" fill="#080c11" stroke="#ffffff" strokeOpacity=".1" />
          <path d="M40 106h440" stroke="#fff" strokeOpacity=".08" />
          {["#ff5d5d", "#ffb547", B].map((c, i) => (
            <circle key={c} cx={62 + i * 16} cy="88" r="4.5" fill={c} opacity=".8" />
          ))}
          <text x="260" y="92" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="#6d7986">essetech://intel</text>
          {lines.map((l, i) => (
            <text
              key={i}
              x="64"
              y={146 + i * 32}
              fontFamily="var(--font-mono)"
              fontSize="14"
              fill={l.c}
              style={reduce ? undefined : { animation: `type-in .9s steps(28) ${0.5 + i * 0.75}s both` }}
            >
              {l.t}
            </text>
          ))}
          <rect x="64" y={146 + lines.length * 32 - 13} width="9" height="16" fill={BS} className="animate-blink" />
        </motion.g>
      </>,
    );
  }

  if (kind === "scan") {
    // Radar sweeping for open roles and finding none (Careers page)
    const pings: [number, number, number][] = [[170, 160, 0.4], [350, 190, 1.6], [300, 320, 2.8], [190, 300, 3.6]];
    return frame(
      <>
        <defs>
          <linearGradient id={`${uid}-sweep`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={B} stopOpacity="0" />
            <stop offset="1" stopColor={B} stopOpacity=".45" />
          </linearGradient>
        </defs>
        {[60, 105, 150, 190].map((r, i) => (
          <motion.circle key={r} cx="260" cy="230" r={r} fill="none" stroke={B} strokeOpacity={0.35 - i * 0.06} strokeDasharray={i % 2 ? "3 7" : undefined} {...draw(i * 0.15, 1.6)} />
        ))}
        <path d="M70 230h380M260 40v380" stroke={B} strokeOpacity=".15" />
        <g className={reduce ? undefined : "animate-spin-slow"} style={{ transformOrigin: "260px 230px", animationDuration: "5s" }}>
          <path d="M260 230 L450 230 A190 190 0 0 0 394.4 95.6 Z" fill={`url(#${uid}-sweep)`} opacity=".7" />
          <path d="M260 230 L450 230" stroke={BS} strokeWidth="1.5" />
        </g>
        {pings.map(([x, y, d], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="#6d7986" style={reduce ? undefined : { animation: `led-soft 5s ease-in-out ${d}s infinite` }} opacity={reduce ? 0.4 : 0} />
        ))}
        <circle cx="260" cy="230" r="5" fill={BS} />
        <motion.g {...pop(0.8)}>
          <rect x="178" y="388" width="164" height="34" rx="17" fill={INK} stroke="#fff" strokeOpacity=".12" />
          <text x="260" y="410" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="2" fill={BS}>
            0 OPEN ROLES
          </text>
        </motion.g>
      </>,
    );
  }

  // signal: HQ pin broadcasting over a dotted map (Contact page)
  const dots: [number, number][] = [];
  for (let y = 60; y <= 400; y += 20)
    for (let x = 40; x <= 480; x += 20) {
      const dx = (x - 260) / 230;
      const dy = (y - 230) / 175;
      if (dx * dx + dy * dy < 1 && (x * 7 + y * 3) % 9 !== 0) dots.push([x, y]);
    }
  const remote: [number, number][] = [[110, 140], [420, 120], [400, 340], [130, 330], [470, 230]];
  return frame(
    <>
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" fill="#fff" opacity=".14" />
      ))}
      {remote.map(([x, y], i) => (
        <g key={i}>
          <motion.path id={`${uid}-s${i}`} d={`M${x} ${y} Q ${(x + 260) / 2} ${Math.min(y, 230) - 70} 260 230`} fill="none" stroke={B} strokeOpacity=".45" strokeDasharray="3 5" {...draw(0.4 + i * 0.12, 1.2)} />
          <circle r="2.6" fill={BS}>
            <animateMotion dur="2.2s" repeatCount="indefinite" begin={`${i * 0.45}s`}>
              <mpath href={`#${uid}-s${i}`} />
            </animateMotion>
          </circle>
          <circle cx={x} cy={y} r="4" fill={INK} stroke={BS} />
        </g>
      ))}
      {[0, 0.8, 1.6].map((d) => (
        <circle key={d} cx="260" cy="230" r="30" fill="none" stroke={B} className="animate-pulse-ring" style={{ transformOrigin: "260px 230px", animationDelay: `${d}s` }} />
      ))}
      <motion.g {...pop(0.2)} style={{ transformOrigin: "260px 230px" }}>
        <path d="M260 252c-14-16-24-28-24-41a24 24 0 0 1 48 0c0 13-10 25-24 41Z" fill={B} />
        <circle cx="260" cy="211" r="8" fill={INK} />
      </motion.g>
      <g fontFamily="var(--font-mono)" fontSize="10" fill="#a5b0bb">
        <text x="292" y="262">ATLANTA, GA</text>
        <text x="292" y="277" fill="#6d7986">33.84° N · 84.38° W</text>
      </g>
    </>,
  );
}

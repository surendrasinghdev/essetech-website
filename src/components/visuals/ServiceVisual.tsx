"use client";

import { useId } from "react";
import type { Service } from "@/content/site";

export type VisualKind = Service["visual"];

const B = "#3aa0d1";
const BS = "#8fd3f2";
const INK = "#0c1117";

/**
 * Code-drawn, looping illustrations for each service (no images, no video).
 * All motion is CSS/SMIL, so they cost almost nothing and respect reduced motion
 * through the global rule in globals.css.
 */
export function ServiceVisual({ kind, className = "absolute inset-0 h-full w-full" }: { kind: VisualKind; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const svg = (children: React.ReactNode) => (
    <svg viewBox="0 0 260 190" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {children}
    </svg>
  );

  switch (kind) {
    case "network": {
      const nodes = [[40, 50], [110, 30], [170, 80], [80, 120], [150, 150], [210, 40], [230, 130], [30, 160]];
      const edges = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 4], [1, 5], [5, 6], [4, 6], [3, 7], [2, 6]];
      return svg(
        <>
          {edges.map(([a, b], i) => (
            <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={B} strokeOpacity=".35" strokeDasharray="3 4" className="animate-dash" />
          ))}
          <path id={`${uid}-np`} d="M40 50 110 30 170 80 230 130" fill="none" />
          <circle r="2.5" fill={BS}>
            <animateMotion dur="3.2s" repeatCount="indefinite" rotate="auto">
              <mpath href={`#${uid}-np`} />
            </animateMotion>
          </circle>
          {nodes.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={i === 2 ? 7 : 4} fill={i === 2 ? B : INK} stroke={B} />
              {i === 2 && <circle cx={x} cy={y} r={7} fill="none" stroke={B} className="animate-pulse-ring" style={{ transformBox: "fill-box", transformOrigin: "center" }} />}
            </g>
          ))}
        </>,
      );
    }
    case "cloud":
      return svg(
        <>
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={`M 10 ${150 - i * 12} C 70 ${110 - i * 14}, 120 ${160 - i * 10}, 180 ${120 - i * 13} S 250 ${110 - i * 11}, 255 ${100 - i * 12}`}
              fill="none"
              stroke="#0097cd"
              strokeOpacity={0.12 + i * 0.07}
              strokeDasharray={i % 3 === 0 ? "2 5" : undefined}
              className={i % 3 === 0 ? "animate-dash" : undefined}
            />
          ))}
          <g transform="translate(108 62)">
            <path d="M14 40h34a13 13 0 0 0 2-25.9A19 19 0 0 0 13.6 12 14.5 14.5 0 0 0 14 40Z" fill={INK} stroke={B} strokeWidth="1.4" />
            <path d="m24 27 6 6 11-12" fill="none" stroke={BS} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </>,
      );
    case "identity":
      return svg(
        <>
          {Array.from({ length: 8 }, (_, i) => {
            const r = 14 + i * 10;
            return (
              <path
                key={i}
                d={`M ${130 - r} 120 A ${r} ${r * 1.15} 0 0 1 ${130 + r} 120`}
                fill="none"
                stroke={B}
                strokeOpacity={0.75 - i * 0.07}
                strokeDasharray={i % 2 ? "18 6" : "40 8 6 8"}
                strokeLinecap="round"
                className="animate-dash"
                style={{ animationDuration: `${2 + i * 0.4}s` }}
              />
            );
          })}
          <rect x="60" y="0" width="140" height="2" fill={BS} opacity=".6" className="animate-scan-y" style={{ ["--scan-distance" as string]: "160px" }} />
        </>,
      );
    case "radar":
      return svg(
        <>
          <defs>
            <radialGradient id={`${uid}-rg`}>
              <stop offset="0" stopColor={B} stopOpacity=".5" />
              <stop offset="1" stopColor={B} stopOpacity="0" />
            </radialGradient>
          </defs>
          {[25, 50, 75].map((r) => (
            <circle key={r} cx="130" cy="95" r={r} fill="none" stroke={B} strokeOpacity=".22" />
          ))}
          <path d="M130 20v150M55 95h150" stroke={B} strokeOpacity=".15" />
          <g className="animate-spin" style={{ transformOrigin: "130px 95px", animationDuration: "4s" }}>
            <path d="M130 95 L130 20 A75 75 0 0 1 195 57 Z" fill={`url(#${uid}-rg)`} />
          </g>
          <circle cx="168" cy="70" r="3.5" fill="#ff5d5d" />
          <circle cx="168" cy="70" r="3.5" fill="none" stroke="#ff5d5d" className="animate-pulse-ring" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
          <circle cx="100" cy="125" r="2.5" fill={B} />
        </>,
      );
    case "pulse":
      return svg(
        <>
          {Array.from({ length: 7 }, (_, i) => (
            <line key={`h${i}`} x1="10" x2="250" y1={25 + i * 23} y2={25 + i * 23} stroke="#fff" strokeOpacity=".04" />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <line key={`v${i}`} y1="20" y2="170" x1={10 + i * 24} x2={10 + i * 24} stroke="#fff" strokeOpacity=".04" />
          ))}
          {(() => {
            const d = "M10 100 H62 L72 100 L80 62 L90 138 L100 82 L108 100 H150 L158 100 L166 48 L176 150 L186 86 L194 100 H250";
            return (
              <>
                <path d={d} fill="none" stroke={B} strokeOpacity=".25" strokeWidth="1.5" strokeLinejoin="round" />
                <path d={d} fill="none" stroke={BS} strokeWidth="2" strokeLinejoin="round" pathLength={1} strokeDasharray=".22 .78" className="animate-ecg" style={{ filter: `drop-shadow(0 0 6px ${B})` }} />
              </>
            );
          })()}
          <g fontFamily="var(--font-mono)" fontSize="8" fill="#6d7986">
            <text x="14" y="32">EVENTS / SEC</text>
            <text x="200" y="32" fill={BS}>● LIVE</text>
          </g>
        </>,
      );
    case "shield":
      return svg(
        <>
          <defs>
            <clipPath id={`${uid}-sc`}>
              <path d="M130 30 172 46v34c0 27-17.6 46.6-42 57.6-24.4-11-42-30.6-42-57.6V46l42-16Z" />
            </clipPath>
          </defs>
          <circle cx="130" cy="88" r="74" fill="none" stroke={B} strokeOpacity=".25" strokeDasharray="2 6" className="animate-spin-slow" style={{ transformOrigin: "130px 88px" }} />
          <circle cx="130" cy="88" r="60" fill="none" stroke={B} strokeOpacity=".12" />
          <path d="M130 30 172 46v34c0 27-17.6 46.6-42 57.6-24.4-11-42-30.6-42-57.6V46l42-16Z" fill={INK} stroke={B} strokeWidth="1.5" />
          <g clipPath={`url(#${uid}-sc)`}>
            <rect x="80" y="26" width="100" height="16" fill={`url(#${uid}-sg)`} className="animate-scan-y" style={{ ["--scan-distance" as string]: "110px" }} />
          </g>
          <linearGradient id={`${uid}-sg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={B} stopOpacity="0" />
            <stop offset="1" stopColor={B} stopOpacity=".55" />
          </linearGradient>
          <path d="m114 84 11 11 22-24" fill="none" stroke={BS} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>,
      );
    case "data":
      return svg(
        <>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(0 ${i * 28})`}>
              <path d="M150 52v18c0 6 15 11 34 11s34-5 34-11V52" fill={INK} stroke={B} strokeOpacity=".8" />
              <ellipse cx="184" cy="52" rx="34" ry="11" fill={INK} stroke={B} />
            </g>
          ))}
          <ellipse cx="184" cy="52" rx="34" ry="11" fill={INK} stroke={BS} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <path id={`${uid}-d${i}`} d={`M20 ${50 + i * 30} C 70 ${50 + i * 30}, 100 ${88}, 146 ${92}`} fill="none" stroke={B} strokeOpacity=".22" strokeDasharray="2 4" />
              <text fontFamily="var(--font-mono)" fontSize="9" fill={BS}>
                {i % 2 ? "1" : "0"}
                <animateMotion dur={`${2.4 + i * 0.5}s`} repeatCount="indefinite" begin={`${i * 0.4}s`}>
                  <mpath href={`#${uid}-d${i}`} />
                </animateMotion>
              </text>
            </g>
          ))}
          <g transform="translate(170 118)">
            <rect x="0" y="10" width="28" height="22" rx="4" fill="#04070b" stroke={BS} />
            <path d="M6 10V6a8 8 0 0 1 16 0v4" fill="none" stroke={BS} strokeWidth="1.6" />
            <circle cx="14" cy="21" r="2.5" fill={BS} />
          </g>
        </>,
      );
    case "gauge": {
      const seg = (from: number, to: number) => {
        const p = (a: number) => [130 + 70 * Math.cos((a * Math.PI) / 180), 130 + 70 * Math.sin((a * Math.PI) / 180)];
        const [x1, y1] = p(from);
        const [x2, y2] = p(to);
        return `M${x1.toFixed(1)} ${y1.toFixed(1)} A70 70 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      };
      return svg(
        <>
          <path d={seg(180, 238)} fill="none" stroke={B} strokeWidth="10" strokeOpacity=".9" />
          <path d={seg(242, 298)} fill="none" stroke="#ffb547" strokeWidth="10" strokeOpacity=".75" />
          <path d={seg(302, 360)} fill="none" stroke="#ff5d5d" strokeWidth="10" strokeOpacity=".75" />
          {Array.from({ length: 19 }, (_, i) => {
            const a = ((180 + i * 10) * Math.PI) / 180;
            return <line key={i} x1={130 + 56 * Math.cos(a)} y1={130 + 56 * Math.sin(a)} x2={130 + (i % 3 ? 52 : 48) * Math.cos(a)} y2={130 + (i % 3 ? 52 : 48) * Math.sin(a)} stroke="#fff" strokeOpacity=".3" />;
          })}
          <g className="animate-needle" style={{ transformOrigin: "130px 130px" }}>
            <path d="M130 130 127 128 130 76 133 128Z" fill={BS} />
          </g>
          <circle cx="130" cy="130" r="6" fill={INK} stroke={BS} />
          <g fontFamily="var(--font-mono)" fontSize="8" fill="#6d7986">
            <text x="52" y="150">LOW</text>
            <text x="190" y="150">HIGH</text>
            <text x="108" y="168" fill={BS}>RISK SCORE</text>
          </g>
        </>,
      );
    }
  }
}

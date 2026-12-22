"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import BinaryField from "@/components/home/BinaryField";
import { ActionLink } from "@/components/ui/Button";

const EASE = [0.16, 1, 0.3, 1] as const;

type Crumb = { label: string; href?: string };

/** Shared hero for inner pages: breadcrumb, masked two-tone title, copy, CTA and an animated visual. */
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  cta,
  crumbs,
  visual,
  children,
}: {
  eyebrow: string;
  title: readonly string[];
  subtitle?: string;
  cta?: { label: string; href: string };
  crumbs: Crumb[];
  visual?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const vy = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const vr = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -6]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2]);

  const enter = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: EASE } };

  return (
    <section ref={ref} aria-labelledby="page-title" className="relative overflow-hidden bg-ink-950 pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div aria-hidden="true" className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)]" />
      <BinaryField className="pointer-events-none absolute inset-x-0 top-0 h-56 opacity-40 [mask-image:linear-gradient(black,transparent)]" density={14} />
      <div aria-hidden="true" className="absolute -right-40 top-10 size-[38rem] rounded-full bg-signal/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.2fr_0.9fr] lg:gap-8">
        <motion.div style={{ opacity: fade }}>
          <motion.nav aria-label="Breadcrumb" {...enter(0.05)}>
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fog">
              <li>
                <Link href="/" className="transition hover:text-white">Home</Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-white/20">/</span>
                  {c.href ? (
                    <Link href={c.href} className="transition hover:text-white">{c.label}</Link>
                  ) : (
                    <span aria-current="page" className="text-signal-soft">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </motion.nav>

          <motion.p
            {...enter(0.15)}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-signal/25 bg-signal/[0.06] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-signal-soft"
          >
            <span className="size-1.5 rounded-full bg-signal shadow-[0_0_10px_#3aa0d1]" />
            {eyebrow}
          </motion.p>

          <h1 id="page-title" className="mt-6 font-display text-[clamp(2.1rem,4vw,3.3rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
            {title.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${i === 0 ? "text-white" : "text-white/45"}`}
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, delay: 0.25 + i * 0.12, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {subtitle && (
            <motion.p {...enter(0.5)} className="mt-6 max-w-xl text-pretty leading-relaxed text-mist sm:text-lg">
              {subtitle}
            </motion.p>
          )}

          {(cta || children) && (
            <motion.div {...enter(0.62)} className="mt-9 flex flex-wrap items-center gap-3">
              {cta && <ActionLink href={cta.href}>{cta.label}</ActionLink>}
              {children}
            </motion.div>
          )}
        </motion.div>

        {visual && (
          <motion.div style={{ y: vy, rotate: vr }} className="relative mx-auto aspect-[52/46] w-full max-w-[560px]">
            {visual}
          </motion.div>
        )}
      </div>
    </section>
  );
}

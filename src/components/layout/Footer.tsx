"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { footer, site, about } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { ActionAnchor, ActionLink } from "@/components/ui/Button";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Mono "console" card that types out live service status lines. */
function StatusConsole() {
  const reduce = useReducedMotion();
  const lines = [
    { k: "soc.monitoring", v: "24/7", tone: "ok" },
    { k: "threat.intel", v: "active", tone: "ok" },
    { k: "incident.response", v: "on call", tone: "ok" },
    { k: "sam.gov / cage", v: "16GQ9", tone: "info" },
    { k: "hq", v: "Atlanta, GA", tone: "info" },
  ];
  return (
    <div className="hud relative overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900/80 font-mono text-[12.5px]">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-alert/80" />
          <span className="size-2 rounded-full bg-amber/80" />
          <span className="size-2 rounded-full bg-signal/80" />
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-fog">status://essetech</span>
      </div>
      <ul className="space-y-2.5 p-4">
        {lines.map((l, i) => (
          <motion.li
            key={l.k}
            className="flex items-center justify-between gap-4"
            initial={reduce ? false : { opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 + i * 0.12, ease: EASE }}
          >
            <span className="text-fog">
              <span className="text-signal">›</span> {l.k}
            </span>
            <span className={`flex items-center gap-2 ${l.tone === "ok" ? "text-signal-soft" : "text-white/80"}`}>
              {l.tone === "ok" && <span className="size-1.5 animate-pulse rounded-full bg-signal shadow-[0_0_8px_#3aa0d1]" />}
              {l.v}
            </span>
          </motion.li>
        ))}
        <li className="pt-1 text-fog">
          <span className="text-signal">$</span> <span className="inline-block h-3.5 w-2 translate-y-0.5 bg-signal-soft animate-blink" />
        </li>
      </ul>
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-signal/15 to-transparent animate-scan" />
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  // the giant wordmark fills with brand blue as the footer scrolls into view
  const fill = useTransform(scrollYProgress, [0.35, 1], reduce ? ["inset(0 0% 0 0)", "inset(0 0% 0 0)"] : ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const services = footer.columns.find((c) => c.title === "Services")!;
  const company = footer.columns.find((c) => c.title === "Company")!;

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/[0.06] bg-ink-950">
      <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-signal/70 to-transparent" />

      {/* contact band */}
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-20 lg:grid-cols-[1.25fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            <span className="block text-white">Ready when threats are.</span>
            <span className="block text-white/40">Let&apos;s secure what matters.</span>
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ActionLink href="/contact/">Schedule Appointment</ActionLink>
            <ActionAnchor href={site.phoneHref} variant="outline">
              {site.phone}
            </ActionAnchor>
          </div>
        </div>
        <StatusConsole />
      </div>

      {/* link grid */}
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="grid gap-10 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-7 sm:p-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.7fr_1.4fr_1.1fr]">
          <div>
            <Logo variant="full" className="h-auto w-full max-w-[15rem] sm:max-w-[18rem]" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">{footer.blurb}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {about.recognition.items.slice(0, 2).map((r) => (
                <li key={r.label} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                  {r.label}
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Company">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">{company.title}</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
              {company.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="group inline-flex items-center text-sm text-white/75 transition hover:text-white">
                    <span className="h-px w-0 bg-signal transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">{services.title}</h3>
            <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-1">
              {services.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="group inline-flex items-center text-sm text-white/75 transition hover:text-white">
                    <span className="h-px w-0 bg-signal transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">Contact</h3>
            <ul className="mt-5 space-y-5 text-sm">
              <li>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-fog">Email</span>
                <a href={`mailto:${site.email}`} className="mt-1 inline-block break-all text-white/85 transition hover:text-signal-soft">{site.email}</a>
              </li>
              <li>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-fog">Phone</span>
                <a href={site.phoneHref} className="mt-1 inline-block text-white/85 transition hover:text-signal-soft">{site.phone}</a>
              </li>
              <li>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-fog">Office</span>
                <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block leading-relaxed text-white/85 transition hover:text-signal-soft">
                  {site.address}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="relative mx-auto mt-8 flex max-w-6xl flex-col gap-3 px-5 text-xs text-fog sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {site.name}. All rights reserved.</p>
        <p className="font-mono uppercase tracking-[0.16em]">{site.tagline}</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          className="group inline-flex items-center gap-2 self-start rounded-full border border-white/10 px-3 py-1.5 text-white/70 transition hover:border-signal/50 hover:text-white sm:self-auto"
        >
          Back to top
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5">
            <path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* giant outlined wordmark that fills with blue on scroll */}
      <div aria-hidden="true" className="pointer-events-none relative mt-6 select-none overflow-hidden">
        <p className="translate-y-[18%] text-center font-display text-[20vw] font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgb(58_160_209/0.35)]">
          {site.shortName}
        </p>
        <motion.p
          style={{ clipPath: fill }}
          className="absolute inset-0 translate-y-[18%] bg-gradient-to-b from-signal/70 via-signal/25 to-transparent bg-clip-text text-center font-display text-[20vw] font-bold leading-none tracking-tighter text-transparent"
        >
          {site.shortName}
        </motion.p>
      </div>
    </footer>
  );
}

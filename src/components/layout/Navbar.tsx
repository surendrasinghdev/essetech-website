"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, services } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { ActionLink } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Line icons for the mobile menu, keyed by page. */
const NAV_ICON_PATHS: Record<string, string> = {
  "/": "M3 10.5 12 3l9 7.5M5 9v11h5v-6h4v6h5V9",
  "/about/": "M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3Zm0 6v.01M12 12v4",
  "/services/": "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  "/blog/": "M5 4h11l3 3v13H5zM9 9h6M9 13h6M9 17h4",
  "/team/": "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.5a6.5 6.5 0 0 1 3.5 5.5",
  "/contact/": "M3 6h18v12H3zM3 7l9 6 9-6",
};

function NavIcon({ href, active }: { href: string; active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-9 shrink-0 place-items-center rounded-xl border transition-colors ${
        active ? "border-signal/60 bg-signal/15 text-signal-soft" : "border-white/10 bg-white/[0.03] text-signal group-hover:border-signal/40"
      }`}
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d={NAV_ICON_PATHS[href] ?? NAV_ICON_PATHS["/"]} />
      </svg>
    </span>
  );
}

function ArrowRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-fog transition-transform group-hover:translate-x-0.5 group-hover:text-signal">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
      <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Horizontal mega menu: a featured card plus the eight services in three columns. */
function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <motion.div
      id="services-menu"
      initial={{ opacity: 0, y: -10, clipPath: "inset(0 0 100% 0 round 24px)" }}
      animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0 round 24px)" }}
      exit={{ opacity: 0, y: -6, transition: { duration: 0.18 } }}
      transition={{ duration: 0.55, ease: EASE }}
      className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-3xl border border-white/10 bg-ink-950/95 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl"
    >
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        {/* featured */}
        <div className="relative flex flex-col justify-between overflow-hidden border-r border-white/[0.06] bg-gradient-to-b from-signal/[0.08] to-transparent p-6">
          <div className="relative -mx-2 -mt-2 h-32">
            <ServiceVisual kind="radar" />
          </div>
          <div>
            <p className="font-display text-lg font-medium leading-snug text-white">Not sure where to start?</p>
            <p className="mt-2 text-sm leading-relaxed text-mist">A security assessment shows exactly where you stand and what to fix first.</p>
            <ActionLink href="/contact/" size="sm" className="mt-5" onClick={onNavigate}>
              Request Assessment
            </ActionLink>
          </div>
        </div>

        {/* columns */}
        <div className="grid grid-cols-3 gap-2 p-4">
          {services.tabs.map((group, gi) => (
            <div key={group.id}>
              <p className="px-3 pb-2 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-fog">{group.label}</p>
              <ul>
                {group.items.map((s, i) => (
                  <motion.li
                    key={s.slug}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 + gi * 0.05 + i * 0.04, ease: EASE }}
                  >
                    <Link
                      href={`/services/${s.slug}/`}
                      onClick={onNavigate}
                      className="group flex gap-3 rounded-2xl p-3 transition-colors hover:bg-white/[0.04] focus-visible:bg-white/[0.04]"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-signal transition-all duration-300 group-hover:border-signal/50 group-hover:bg-signal group-hover:text-ink-950 group-hover:shadow-[0_0_20px_-4px_#3aa0d1]">
                        <ServiceIcon kind={s.visual} size={19} />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-1.5 text-sm font-medium text-white">
                          {s.title}
                          <span aria-hidden="true" className="-translate-x-1 text-signal opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">→</span>
                        </span>
                        <span className="mt-0.5 block text-[12.5px] leading-snug text-fog">{s.points.join(" · ")}</span>
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-3 mt-1 flex items-center justify-between rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
            <p className="text-sm text-mist">
              <span className="mr-2 inline-block size-1.5 rounded-full bg-signal align-middle shadow-[0_0_8px_#3aa0d1]" />
              24/7 monitoring and incident response available
            </p>
            <Link href="/services/" onClick={onNavigate} className="font-mono text-xs uppercase tracking-[0.16em] text-signal-soft transition hover:text-white">
              All services →
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu
  const [mega, setMega] = useState(false); // desktop services menu
  const [mobileServices, setMobileServices] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Let other fixed UI (the chat hint) step aside while the mobile menu is open.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-menu-open", open);
    return () => document.documentElement.removeAttribute("data-menu-open");
  }, [open]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMega(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const closeAll = () => {
    setOpen(false);
    setMega(false);
  };
  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMega(true);
  };
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), 160);
  };

  const norm = (p: string) => (p.endsWith("/") ? p : `${p}/`);
  const isActive = (href: string) => (href === "/" ? norm(pathname) === "/" : norm(pathname).startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative mx-auto max-w-6xl" onMouseLeave={scheduleClose}>
        <motion.nav
          aria-label="Primary"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className={`flex items-center justify-between rounded-2xl py-2 pl-4 pr-2 transition-[background,border-color,box-shadow] duration-500 sm:pl-5 ${
            scrolled || open || mega
              ? "border border-white/10 bg-ink-950/85 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl"
              : "border border-white/[0.06] bg-white/[0.025]"
          }`}
        >
          <Link href="/" aria-label="EsseTech Secure home" className="shrink-0" onClick={closeAll}>
            <Logo className="h-7 w-auto sm:h-8" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) =>
              item.label === "Services" ? (
                <li key={item.href} onMouseEnter={openMega}>
                  <button
                    type="button"
                    aria-expanded={mega}
                    aria-controls="services-menu"
                    onClick={() => setMega((v) => !v)}
                    className={`group relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm transition-colors hover:text-white ${mega || isActive(item.href) ? "text-white" : "text-white/70"}`}
                  >
                    {item.label}
                    <Chevron open={mega} />
                    <span className={`absolute inset-x-3.5 -bottom-px h-px origin-left bg-signal transition-transform duration-500 ease-out-expo ${mega || isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                  </button>
                </li>
              ) : (
                <li key={item.href} onMouseEnter={scheduleClose}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`group relative rounded-full px-3.5 py-2 text-sm transition-colors hover:text-white ${isActive(item.href) ? "text-white" : "text-white/70"}`}
                  >
                    {item.label}
                    <span className={`absolute inset-x-3.5 -bottom-px h-px origin-left bg-signal transition-transform duration-500 ease-out-expo ${isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                  </Link>
                </li>
              ),
            )}
          </ul>

          <div className="flex items-center gap-2">
            <ActionLink href="/contact/" variant="light" size="sm" className="hidden sm:inline-flex" onClick={closeAll}>
              Schedule Appointment
            </ActionLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid size-10 place-items-center rounded-full border border-white/10 lg:hidden"
            >
              <span className={`absolute h-px w-4 bg-white transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-px w-4 bg-white transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </motion.nav>

        <div className="hidden lg:block" onMouseEnter={() => mega && openMega()}>
          <AnimatePresence>{mega && <MegaMenu onNavigate={closeAll} />}</AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-6xl overflow-y-auto rounded-2xl border border-white/10 bg-ink-950/95 p-3 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col">
              {nav.map((item, i) => (
                <motion.li key={item.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  {item.label === "Services" ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={mobileServices}
                        onClick={() => setMobileServices((v) => !v)}
                        className={`group flex w-full items-center gap-3.5 rounded-xl px-2.5 py-2.5 font-display text-lg hover:bg-white/5 ${isActive(item.href) ? "text-white" : "text-white/85"}`}
                      >
                        <NavIcon href={item.href} active={isActive(item.href)} />
                        <span className="flex-1 text-left">{item.label}</span>
                        <span className="text-fog"><Chevron open={mobileServices} /></span>
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileServices && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: EASE }}
                            className="ml-[1.9rem] grid grid-cols-1 gap-1 overflow-hidden border-l border-white/[0.08] pb-2 pl-3 sm:grid-cols-2"
                          >
                            {services.tabs.flatMap((g) => g.items).map((s) => (
                              <li key={s.slug}>
                                <Link href={`/services/${s.slug}/`} onClick={closeAll} className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm text-white/80 hover:bg-white/5">
                                  <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 text-signal">
                                    <ServiceIcon kind={s.visual} size={16} />
                                  </span>
                                  {s.title}
                                </Link>
                              </li>
                            ))}
                            <li className="sm:col-span-2">
                              <Link href="/services/" onClick={closeAll} className="block px-2 py-2 font-mono text-xs uppercase tracking-[0.16em] text-signal-soft">
                                All services →
                              </Link>
                            </li>
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`group flex items-center gap-3.5 rounded-xl px-2.5 py-2.5 font-display text-lg hover:bg-white/5 ${isActive(item.href) ? "bg-white/[0.04] text-white" : "text-white/85"}`}
                    >
                      <NavIcon href={item.href} active={isActive(item.href)} />
                      <span className="flex-1">{item.label}</span>
                      <ArrowRight />
                    </Link>
                  )}
                </motion.li>
              ))}
            </ul>
            <ActionLink href="/contact/" onClick={closeAll} className="mt-2 w-full justify-between">
              Schedule Appointment
            </ActionLink>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

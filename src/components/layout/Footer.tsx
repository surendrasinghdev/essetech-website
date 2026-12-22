import Link from "next/link";
import { footer, site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-950 pt-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.1fr_1.1fr]">
        <div>
          <Logo variant="full" className="h-14 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">{footer.blurb}</p>
          <a href={site.phoneHref} className="group mt-6 inline-flex flex-col">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">Call us anytime</span>
            <span className="mt-1 font-display text-2xl text-white transition group-hover:text-signal">{site.phone}</span>
          </a>
        </div>

        {footer.columns.map((col) => (
          <div key={col.title}>
            <h3 className="eyebrow !text-fog">{col.title}</h3>
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-white/75 transition hover:text-signal">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="eyebrow !text-fog">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/75">
            <li><a href={`mailto:${site.email}`} className="hover:text-signal">{site.email}</a></li>
            <li><a href={site.phoneHref} className="hover:text-signal">{site.phone}</a></li>
            <li><a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="text-mist hover:text-signal">{site.address}</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-6xl flex-col gap-3 border-t border-white/[0.06] px-5 py-6 text-xs text-fog sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {site.name}. All rights reserved.</p>
        <p className="font-mono">
          <span className="mr-2 inline-block size-1.5 rounded-full bg-signal align-middle shadow-[0_0_8px_#3aa0d1]" />
          All systems operational
        </p>
      </div>

      {/* Oversized wordmark, cropped at the bottom edge */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="translate-y-[22%] bg-gradient-to-b from-signal/40 via-signal/10 to-transparent bg-clip-text text-center font-display text-[22vw] font-bold leading-none tracking-tighter text-transparent">
          {site.shortName}
        </p>
      </div>
    </footer>
  );
}

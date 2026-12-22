import Link from "next/link";
import { footer, site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-950 pt-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo variant="full" className="h-14 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">{footer.newsletter}</p>
          {/* Static hosting: the form posts nowhere yet. TODO: connect a form service (e.g. Formspree) */}
          <form className="mt-5 flex max-w-sm items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1.5 focus-within:border-signal/50">
            <label htmlFor="footer-email" className="sr-only">Email address</label>
            <input
              id="footer-email"
              type="email"
              required
              placeholder="you@company.com"
              className="min-w-0 flex-1 bg-transparent px-3 text-sm text-white placeholder:text-fog focus:outline-none"
            />
            <button type="submit" className="rounded-full bg-signal px-4 py-2 text-sm font-semibold text-ink-950 transition hover:bg-signal-soft">
              Subscribe
            </button>
          </form>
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
            <li><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-signal">{site.phone}</a></li>
            <li className="text-mist">{site.address}</li>
          </ul>
          <ul className="mt-6 flex gap-2">
            {footer.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  className="inline-flex h-9 items-center rounded-full border border-white/10 px-3 text-xs text-white/70 transition hover:border-signal/50 hover:text-signal"
                >
                  {s.label}
                </a>
              </li>
            ))}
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

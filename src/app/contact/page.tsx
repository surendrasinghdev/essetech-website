import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { PageVisual } from "@/components/visuals/PageVisual";
import { ContactForm } from "@/components/sections/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { contactPage as page } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: page.hero.subtitle,
};

const ICONS = {
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  mail: <g><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></g>,
  pin: <g><path d="M12 21c-4-4.5-7-8-7-11a7 7 0 0 1 14 0c0 3-3 6.5-7 11Z" /><circle cx="12" cy="10" r="2.5" /></g>,
};

export default function ContactPage() {
  const cards = [
    { k: "Call us anytime", v: site.phone, href: site.phoneHref, icon: ICONS.phone },
    { k: "Email", v: site.email, href: `mailto:${site.email}`, icon: ICONS.mail },
    { k: "Our address", v: site.address, href: site.mapUrl, icon: ICONS.pin, ext: true },
  ];
  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        subtitle={page.hero.subtitle}
        crumbs={[{ label: "Contact" }]}
        visual={<PageVisual kind="signal" />}
      />

      <section aria-labelledby="form-title" className="relative bg-ink-950 pb-24 pt-4">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.85fr_1.3fr] lg:gap-12">
          <div className="flex flex-col gap-4">
            {cards.map((c, i) => (
              <Reveal key={c.k} delay={i * 0.08}>
                <a
                  href={c.href}
                  {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group relative flex items-center gap-5 overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-ink-800 to-ink-900 p-5 transition-colors duration-500 hover:border-signal/40"
                >
                  <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-signal/10 to-transparent transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-signal transition-all duration-500 group-hover:border-signal group-hover:bg-signal group-hover:text-ink-950">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{c.icon}</svg>
                  </span>
                  <span className="relative min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-fog">{c.k}</span>
                    <span className="mt-1 block break-words text-white">{c.v}</span>
                  </span>
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.25}>
              <div className="mt-4 rounded-2xl border border-white/[0.07] p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">What happens next</p>
                <ol className="mt-5 space-y-5">
                  {page.next.map((n, i) => (
                    <li key={n.title} className="flex gap-4">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full border border-signal/50 font-mono text-[11px] text-signal-soft">{i + 1}</span>
                      <span>
                        <span className="block text-sm font-medium text-white">{n.title}</span>
                        <span className="mt-0.5 block text-sm text-mist">{n.body}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <h2 id="form-title" className="font-display text-2xl font-medium sm:text-3xl">{page.formTitle}</h2>
              <p className="mt-3 max-w-xl text-mist">{page.formIntro}</p>
            </Reveal>
            <Reveal delay={0.1} className="mt-8">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

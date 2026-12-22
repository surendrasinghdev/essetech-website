import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import { VisualPanel } from "@/components/sections/VisualPanel";
import { SectionHead } from "@/components/sections/SectionHead";
import { CapabilityTrack } from "@/components/sections/CapabilityTrack";
import { Faq } from "@/components/sections/Faq";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";
import CTA from "@/components/home/CTA";
import { serviceList, services } from "@/content/site";
import { serviceDetails } from "@/content/services";
import { lines } from "@/lib/text";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceList.map((s) => ({ slug: s.slug }));
}

const find = (slug: string) => serviceList.find((s) => s.slug === slug);

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = find(slug);
  if (!s) return {};
  return { title: s.title, description: serviceDetails[slug].intro };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = find(slug);
  if (!s) notFound();
  const d = serviceDetails[slug];
  const group = services.tabs.find((t) => t.items.some((x) => x.slug === slug))!;
  const related = [
    ...group.items.filter((x) => x.slug !== slug),
    ...serviceList.filter((x) => !group.items.some((g) => g.slug === x.slug)),
  ].slice(0, 3);
  const heroTitle = d.heroTitle.endsWith(" Services") ? [d.heroTitle.replace(/ Services$/, ""), "Services"] : lines(d.heroTitle);

  return (
    <>
      <PageHero
        eyebrow={group.label}
        title={heroTitle}
        subtitle={d.intro}
        cta={{ label: d.ctaLabel, href: "/contact/" }}
        crumbs={[{ label: "Services", href: "/services/" }, { label: s.title }]}
        visual={
          <div className="flex h-full items-center">
            <VisualPanel kind={s.visual} label={s.title} className="w-full" />
          </div>
        }
      />

      {/* Overview + benefits */}
      <section aria-labelledby="overview-title" className="relative bg-ink-950 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <SectionHead id="overview-title" eyebrow="Overview" title={lines(d.overviewTitle)} />
            <Reveal delay={0.15}>
              <p className="leading-relaxed text-mist">{d.overview}</p>
            </Reveal>
          </div>
          <ul className="mt-14 grid gap-4 md:grid-cols-6">
            {d.benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.07} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
                <li className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-ink-800 to-ink-900 p-7 transition-colors duration-500 hover:border-signal/40">
                  <span aria-hidden="true" className="absolute -right-14 -top-14 size-40 rounded-full bg-signal/0 blur-3xl transition-colors duration-700 group-hover:bg-signal/20" />
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-signal transition-colors group-hover:border-signal/40">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg>
                    </span>
                    <span className="font-mono text-xs text-fog">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-10 font-display text-xl font-medium uppercase tracking-tight text-white">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{b.body}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Capabilities */}
      <section aria-labelledby="cap-title" className="relative overflow-hidden bg-ink-950 py-20 sm:py-24">
        <div aria-hidden="true" className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black,transparent)]" />
        <div className="relative mx-auto max-w-6xl px-5">
          <SectionHead id="cap-title" eyebrow="Capabilities" title={lines(d.capabilitiesTitle)} />
          <CapabilityTrack items={d.capabilities} />
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="relative bg-ink-950 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.9fr_1.4fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHead id="faq-title" eyebrow="FAQ" title={lines(d.faqTitle)} />
          </div>
          <Reveal>
            <Faq items={d.faq} />
          </Reveal>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="related-title" className="relative bg-ink-950 pb-20 pt-4 sm:pb-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex items-end justify-between gap-6">
            <h2 id="related-title" className="font-display text-2xl font-medium uppercase tracking-tight sm:text-3xl">Related services</h2>
            <Link href="/services/" className="font-mono text-xs uppercase tracking-[0.16em] text-signal-soft transition hover:text-white">All services →</Link>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.08}>
                <li className="h-full">
                  <Link href={`/services/${r.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900 transition-colors duration-500 hover:border-signal/40">
                    <div className="relative aspect-[26/14] overflow-hidden border-b border-white/[0.06] bg-[radial-gradient(ellipse_at_50%_60%,rgb(58_160_209/0.1),transparent_70%)]">
                      <ServiceVisual kind={r.visual} />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="flex items-center gap-2 text-signal">
                        <ServiceIcon kind={r.visual} size={18} />
                      </span>
                      <h3 className="mt-4 font-display text-lg font-medium uppercase tracking-tight text-white">{r.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-mist">{r.body}</p>
                      <span className="mt-auto flex items-center justify-between pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-fog">
                        Learn more
                        <span className="grid size-8 place-items-center rounded-full border border-white/10 text-white transition-all duration-500 group-hover:-rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink-950">→</span>
                      </span>
                    </div>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTA title={lines(d.closingTitle)} body={d.closing} button={{ label: d.closingCta, href: "/contact/" }} />
    </>
  );
}

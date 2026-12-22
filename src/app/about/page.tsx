import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { PageVisual } from "@/components/visuals/PageVisual";
import { SectionHead } from "@/components/sections/SectionHead";
import { VisualPanel } from "@/components/sections/VisualPanel";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { ActionLink } from "@/components/ui/Button";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";
import CTA from "@/components/home/CTA";
import { aboutPage as page } from "@/content/pages";
import { about } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: page.hero.subtitle,
};

const PRINCIPLE_VISUALS = ["shield", "network", "identity"] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        subtitle={page.hero.subtitle}
        cta={page.hero.cta}
        crumbs={[{ label: "About" }]}
        visual={<PageVisual kind="orbit" />}
      />

      {/* Who we are + mission / vision */}
      <section aria-labelledby="who-title" className="relative bg-ink-950 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <SectionHead id="who-title" eyebrow={page.who.eyebrow} title={page.who.title} intro={page.who.body} />
            <dl className="mt-10 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07]">
              {about.stats.map((s) => (
                <div key={s.label} className="flex flex-col bg-ink-900 p-6">
                  <dt className="order-2 mt-2 text-sm text-mist">{s.label}</dt>
                  <dd className="order-1 font-display text-4xl font-medium text-white sm:text-5xl">
                    <Counter value={s.value} />
                    <span className="text-signal">{s.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-4 self-center">
            {[
              { k: "Mission", v: page.who.mission },
              { k: "Vision", v: page.who.vision },
            ].map((m, i) => (
              <Reveal key={m.k} delay={i * 0.12}>
                <figure className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-ink-800 to-ink-900 p-8 sm:p-10">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-signal via-signal-soft to-transparent transition-transform duration-1000 ease-out-expo group-hover:scale-x-100" />
                  <span aria-hidden="true" className="absolute -right-10 -top-10 size-40 rounded-full bg-signal/10 blur-3xl transition-colors duration-700 group-hover:bg-signal/25" />
                  <figcaption className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-signal">
                    <span className="h-px w-6 bg-signal" /> Our {m.k}
                  </figcaption>
                  <blockquote className="relative mt-5 font-display text-xl font-medium leading-snug text-white sm:text-2xl">{m.v}</blockquote>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section aria-labelledby="principles-title" className="relative bg-ink-950 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead id="principles-title" center eyebrow="Founded on" title={["Trust, innovation", "and excellence"]} />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-3">
            {page.principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="bg-ink-900">
                <li className="group flex h-full flex-col">
                  <div className="relative aspect-[26/17] overflow-hidden border-b border-white/[0.06] bg-[radial-gradient(ellipse_at_50%_60%,rgb(58_160_209/0.1),transparent_70%)]">
                    <ServiceVisual kind={PRINCIPLE_VISUALS[i]} />
                    <span className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.2em] text-fog">0{i + 1}</span>
                  </div>
                  <div className="p-7">
                    <h3 className="font-display text-2xl font-medium uppercase tracking-tight">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{p.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Connect with experts */}
      <section aria-labelledby="connect-title" className="relative overflow-hidden bg-ink-950 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <VisualPanel kind="data" label="Protecting critical systems & data" />
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHead id="connect-title" eyebrow={page.connect.eyebrow} title={page.connect.title} />
            {page.connect.body.map((b, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08}>
                <p className="mt-5 max-w-xl leading-relaxed text-mist">{b}</p>
              </Reveal>
            ))}
            <Reveal delay={0.3} className="mt-8">
              <ActionLink href={page.connect.cta.href}>{page.connect.cta.label}</ActionLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section aria-labelledby="why-title" className="relative bg-ink-950 py-20 sm:py-24">
        <div aria-hidden="true" className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black,transparent)]" />
        <div className="relative mx-auto max-w-6xl px-5">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHead id="why-title" eyebrow={page.why.eyebrow} title={page.why.title} />
            <Reveal delay={0.15}>
              <p className="max-w-md leading-relaxed text-mist">{page.why.body}</p>
            </Reveal>
          </div>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.why.reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.08}>
                <li className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-ink-800 to-ink-900 p-7 transition-colors duration-500 hover:border-signal/40">
                  <span aria-hidden="true" className="absolute -bottom-16 -right-16 size-40 rounded-full bg-signal/0 blur-3xl transition-colors duration-700 group-hover:bg-signal/20" />
                  <span className="font-display text-5xl font-medium text-white/10 transition-colors duration-500 group-hover:text-signal/60">0{i + 1}</span>
                  <h3 className="mt-10 font-display text-lg font-medium uppercase tracking-tight text-white">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{r.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={0.1}>
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog">{about.recognition.title}</p>
              <ul className="flex flex-wrap gap-2">
                {about.recognition.items.map((r) => (
                  <li key={r.label} className="rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-white/80">
                    {r.label} <span className="ml-1 font-mono text-signal-soft">{r.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <CTA title={["Ready to strengthen", "your security posture?"]} button={{ label: "Schedule a Consultation", href: "/contact/" }} />
    </>
  );
}

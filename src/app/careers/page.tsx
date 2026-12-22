import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { PageVisual } from "@/components/visuals/PageVisual";
import { Reveal } from "@/components/ui/Reveal";
import { ActionLink } from "@/components/ui/Button";
import { careers } from "@/content/site";

export const metadata: Metadata = {
  title: "Careers",
  description: careers.body,
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={["Build your career", "in cybersecurity"]}
        subtitle={careers.body}
        crumbs={[{ label: "Careers" }]}
        visual={<PageVisual kind="scan" />}
      />

      <section aria-labelledby="openings-title" className="relative bg-ink-950 pb-24 pt-4">
        <div className="mx-auto max-w-4xl px-5">
          <Reveal>
            <div className="hud relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-ink-800 to-ink-900">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-3 font-mono text-[11px] text-fog">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-alert/70" />
                  <span className="size-2.5 rounded-full bg-amber/70" />
                  <span className="size-2.5 rounded-full bg-signal/70" />
                </span>
                <span>careers://open-positions</span>
              </div>
              <div className="px-6 py-12 text-center sm:px-12 sm:py-16">
                <p className="font-mono text-xs text-fog">
                  <span className="text-white/80">$ query --open-positions</span>
                  <br />
                  <span className="text-signal-soft">› 0 results</span>
                </p>
                <h2 id="openings-title" className="mx-auto mt-8 max-w-xl font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-medium leading-tight text-white">
                  Sorry, we don&rsquo;t have any openings right now.
                </h2>
                <p className="mx-auto mt-4 max-w-md text-mist">Please check back soon.</p>
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                  <ActionLink href="/team/" variant="outline">Meet our team</ActionLink>
                  <ActionLink href="/">Back to home</ActionLink>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-fog">Areas we work in</p>
              <ul className="mt-4 flex flex-wrap justify-center gap-2">
                {careers.areas.map((a) => (
                  <li key={a} className="rounded-full border border-white/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">{a}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

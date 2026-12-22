import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { PageVisual } from "@/components/visuals/PageVisual";
import { TeamSection } from "@/components/sections/Team";
import CTA from "@/components/home/CTA";
import { careers } from "@/content/site";
import { teamPage as page } from "@/content/pages";

export const metadata: Metadata = {
  title: "Team",
  description: page.hero.subtitle,
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        subtitle={page.hero.subtitle}
        cta={page.hero.cta}
        crumbs={[{ label: "Team" }]}
        visual={<PageVisual kind="constellation" />}
      />
      <TeamSection />
      <CTA title={["Build your career", "in cybersecurity."]} body={careers.body} button={{ label: "View open positions", href: "/contact/" }} />
    </>
  );
}

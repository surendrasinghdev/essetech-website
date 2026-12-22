import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { PageVisual } from "@/components/visuals/PageVisual";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import Process from "@/components/home/Process";
import CTA from "@/components/home/CTA";
import { servicesPage as page } from "@/content/pages";

export const metadata: Metadata = {
  title: "Services",
  description: page.hero.subtitle,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        subtitle={page.hero.subtitle}
        cta={page.hero.cta}
        crumbs={[{ label: "Services" }]}
        visual={<PageVisual kind="matrix" />}
      />
      <ServicesShowcase />
      <Process />
      <CTA />
    </>
  );
}

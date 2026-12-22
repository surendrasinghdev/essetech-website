import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import { PageVisual } from "@/components/visuals/PageVisual";
import { BlogFeed } from "@/components/sections/BlogFeed";
import CTA from "@/components/home/CTA";
import { blogPage as page } from "@/content/pages";

export const metadata: Metadata = {
  title: "Blog",
  description: page.hero.subtitle,
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        subtitle={page.hero.subtitle}
        cta={page.hero.cta}
        crumbs={[{ label: "Blog" }]}
        visual={<PageVisual kind="terminal" />}
      />
      <BlogFeed />
      <CTA />
    </>
  );
}

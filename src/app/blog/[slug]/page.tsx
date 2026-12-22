import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, sortedPosts, formatDate, readMinutes } from "@/content/blog";
import { site } from "@/content/site";
import { ReadingProgress, Toc } from "@/components/sections/ArticleChrome";
import { Faq } from "@/components/sections/Faq";
import { VisualPanel } from "@/components/sections/VisualPanel";
import { Reveal } from "@/components/ui/Reveal";
import { ActionLink } from "@/components/ui/Button";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, openGraph: { type: "article", title: p.title, description: p.excerpt } };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((x) => x.slug === slug);
  if (!post) notFound();
  const toc = [
    ...post.sections.map((s) => ({ id: slugify(s.heading), label: s.heading })),
    ...(post.faq ? [{ id: "faq", label: "Frequently asked questions" }] : []),
  ];
  const more = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <ReadingProgress />
      <article>
        <header className="relative overflow-hidden bg-ink-950 pb-12 pt-32 sm:pt-40">
          <div aria-hidden="true" className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
          <div className="relative mx-auto max-w-6xl px-5">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fog">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true" className="text-white/20">/</li>
                <li><Link href="/blog/" className="hover:text-white">Blog</Link></li>
                <li aria-hidden="true" className="text-white/20">/</li>
                <li aria-current="page" className="text-signal-soft">{post.category}</li>
              </ol>
            </nav>
            <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
              <Reveal>
                <p className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fog">
                  <span className="rounded-full border border-signal/30 bg-signal/10 px-2.5 py-1 text-signal-soft">{post.category}</span>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span>· {readMinutes(post)} min read</span>
                  <span>· {site.name}</span>
                </p>
                <h1 className="mt-6 font-display text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white">{post.title}</h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{post.excerpt}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <VisualPanel kind={post.visual} label={`${post.category} · briefing`} />
              </Reveal>
            </div>
          </div>
        </header>

        <div className="relative bg-ink-950 pb-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[230px_1fr] lg:gap-16">
            <aside className="hidden lg:block">
              <div className="sticky top-32">
                <Toc items={toc} />
              </div>
            </aside>

            <div className="max-w-3xl border-t border-white/[0.07] pt-10 text-[17px] leading-[1.8] text-white/80">
              {post.intro.map((p, i) => (
                <p key={i} className={i === 0 ? "text-xl leading-relaxed text-white/90 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.9] first-letter:text-signal" : "mt-6"}>
                  {p}
                </p>
              ))}

              {post.sections.map((s, i) => (
                <section key={s.heading} aria-labelledby={slugify(s.heading)} className="mt-14 scroll-mt-32">
                  <h2 id={slugify(s.heading)} className="scroll-mt-32 font-display text-2xl font-medium text-white sm:text-3xl">
                    <span className="mr-3 font-mono text-sm text-signal">{String(i + 1).padStart(2, "0")}</span>
                    {s.heading}
                  </h2>
                  {s.body.map((p, k) => (
                    <p key={k} className="mt-5">{p}</p>
                  ))}
                </section>
              ))}

              {post.faq && (
                <section aria-labelledby="faq" className="mt-16">
                  <h2 id="faq" className="scroll-mt-32 font-display text-2xl font-medium text-white sm:text-3xl">Frequently asked questions</h2>
                  <div className="mt-6 text-base">
                    <Faq items={post.faq} />
                  </div>
                </section>
              )}

              {post.closing && (
                <aside className="hud relative mt-16 overflow-hidden rounded-3xl border border-signal/25 bg-gradient-to-br from-signal/[0.12] via-ink-900 to-ink-900 p-8 sm:p-10">
                  <h2 className="font-display text-2xl font-medium text-white">{post.closing.heading}</h2>
                  <p className="mt-3 text-base leading-relaxed text-mist">{post.closing.body}</p>
                  <ActionLink href="/contact/" className="mt-7">Talk to our experts</ActionLink>
                </aside>
              )}
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section aria-labelledby="more-title" className="relative bg-ink-950 pb-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 id="more-title" className="border-t border-white/[0.07] pt-12 font-display text-2xl font-medium uppercase tracking-tight">Keep reading</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {more.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}/`} className="group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-ink-900 p-7 transition-colors duration-500 hover:border-signal/40">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fog">
                      <span className="text-signal-soft">{p.category}</span> · {formatDate(p.date)}
                    </p>
                    <h3 className="mt-4 font-display text-xl font-medium text-white">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-mist">{p.excerpt}</p>
                    <span className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-signal-soft transition group-hover:translate-x-1">Read article →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

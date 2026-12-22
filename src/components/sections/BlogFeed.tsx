"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { posts, sortedPosts, formatDate, readMinutes, type Post } from "@/content/blog";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";
import { ActionLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;
const CATS = ["All", "Risk", "Monitoring", "Response"] as const;

function Dossier({ post }: { post: Post }) {
  return (
    <Reveal>
      <article className="group grid overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 lg:grid-cols-[1.05fr_1fr]">
        <Link href={`/blog/${post.slug}/`} tabIndex={-1} aria-hidden="true" className="hud relative block min-h-[280px] overflow-hidden border-b border-white/[0.06] lg:border-b-0 lg:border-r">
          <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgb(58_160_209/0.16),transparent_70%)]" />
          <div className="absolute inset-6 transition-transform duration-1000 ease-out-expo group-hover:scale-105">
            <ServiceVisual kind={post.visual} />
          </div>
          <span className="absolute left-5 top-5 rounded border border-signal/40 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-signal-soft">Case file · 001</span>
          <span className="absolute bottom-5 right-5 -rotate-6 rounded border border-alert/50 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-alert/80">Featured</span>
        </Link>
        <div className="flex flex-col p-8 sm:p-12">
          <p className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fog">
            <span className="rounded-full border border-signal/30 bg-signal/10 px-2.5 py-1 text-signal-soft">{post.category}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>· {readMinutes(post)} min read</span>
          </p>
          <h2 className="mt-6 font-display text-[clamp(1.6rem,3vw,2.4rem)] font-medium leading-[1.12] tracking-[-0.01em] text-white">
            <Link href={`/blog/${post.slug}/`} className="transition-colors hover:text-signal-soft">{post.title}</Link>
          </h2>
          <p className="mt-5 leading-relaxed text-mist">{post.excerpt}</p>
          <div className="mt-auto pt-10">
            <ActionLink href={`/blog/${post.slug}/`}>Read the report</ActionLink>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/** Intel log: table-like rows with a preview that follows the cursor on desktop. */
function IntelLog() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [hover, setHover] = useState<Post | null>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 28 });
  const y = useSpring(my, { stiffness: 260, damping: 28 });
  const list = sortedPosts.filter((p) => cat === "All" || p.category === cat);

  return (
    <section aria-labelledby="log-title" className="relative bg-ink-950 pb-20 pt-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Intel log</p>
            <h2 id="log-title" className="mt-4 font-display text-3xl font-medium uppercase tracking-tight sm:text-4xl">All articles</h2>
          </div>
          <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
            {CATS.map((c) => {
              const count = c === "All" ? posts.length : posts.filter((p) => p.category === c).length;
              const on = cat === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setCat(c)}
                  className={`relative rounded-full border px-4 py-2 text-sm transition-colors ${on ? "border-signal text-ink-950" : "border-white/10 text-white/70 hover:border-white/25 hover:text-white"}`}
                >
                  {on && <motion.span layoutId="blog-cat" className="absolute inset-0 rounded-full bg-signal" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">
                    {c} <span className={on ? "text-ink-950/60" : "text-fog"}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="relative mt-10"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set(e.clientX - r.left);
            my.set(e.clientY - r.top);
          }}
          onMouseLeave={() => setHover(null)}
        >
          <div className="hidden grid-cols-[130px_120px_1fr_90px_40px] gap-6 border-b border-white/[0.08] pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-fog md:grid">
            <span>Date</span>
            <span>Topic</span>
            <span>Title</span>
            <span>Read</span>
            <span />
          </div>
          <ul>
            <AnimatePresence initial={false} mode="popLayout">
              {list.map((p, i) => (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.05, ease: EASE } }}
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
                  className="border-b border-white/[0.08]"
                >
                  <Link
                    href={`/blog/${p.slug}/`}
                    onMouseEnter={() => setHover(p)}
                    onFocus={() => setHover(null)}
                    className="group relative grid grid-cols-1 gap-2 overflow-hidden py-7 md:grid-cols-[130px_120px_1fr_90px_40px] md:items-center md:gap-6"
                  >
                    <span aria-hidden="true" className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-signal/10 to-transparent transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
                    <time dateTime={p.date} className="font-mono text-xs text-fog">{formatDate(p.date)}</time>
                    <span className="w-fit rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-signal-soft">{p.category}</span>
                    <span className="font-display text-xl font-medium leading-snug text-white transition-transform duration-500 ease-out-expo group-hover:translate-x-2 sm:text-2xl">{p.title}</span>
                    <span className="font-mono text-xs text-fog">{readMinutes(p)} min</span>
                    <span aria-hidden="true" className="hidden size-9 place-items-center rounded-full border border-white/10 text-white transition-all duration-500 group-hover:-rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink-950 md:grid">→</span>
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          {/* cursor-following preview (desktop, pointer only) */}
          {!reduce && (
            <motion.div aria-hidden="true" style={{ x, y }} className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:pointer-fine:block">
              <AnimatePresence>
                {hover && (
                  <motion.div
                    key={hover.slug}
                    initial={{ opacity: 0, scale: 0.8, rotate: -4 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="hud relative -ml-[130px] -mt-[150px] h-[190px] w-[260px] overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)] backdrop-blur"
                  >
                    <ServiceVisual kind={hover.visual} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

export function BlogFeed() {
  const featured = posts[0];
  return (
    <>
      <section aria-label="Featured article" className="relative bg-ink-950 pt-4">
        <div className="mx-auto max-w-6xl px-5">
          <Dossier post={featured} />
        </div>
      </section>
      <IntelLog />
    </>
  );
}

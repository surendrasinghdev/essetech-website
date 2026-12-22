"use client";

import { ActionLink } from "@/components/ui/Button";
import { useEffect, useRef } from "react";
import { cta } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

/** Flowing particle "data ribbon" on canvas (the reference's particle wave, simplified for speed). */
function ParticleWave({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const COLS = 150;
    const ROWS = 26;
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (let r = 0; r < ROWS; r++) {
        const rowT = r / ROWS;
        for (let c = 0; c < COLS; c++) {
          const u = c / (COLS - 1);
          const x = u * w;
          const base = h * (0.62 - rowT * 0.32);
          const y =
            base +
            Math.sin(u * 6 + t * 0.6 + r * 0.25) * h * 0.08 +
            Math.sin(u * 13 - t * 0.9 + r * 0.6) * h * 0.025 * (1 - rowT);
          const a = (0.12 + 0.55 * Math.sin(u * Math.PI) * (1 - rowT * 0.7)) * (r % 3 === 0 ? 1 : 0.55);
          ctx.fillStyle = `rgba(${r % 5 === 0 ? "58,160,209" : "220,235,230"},${a})`;
          const s = r % 5 === 0 ? 1.6 : 1.1;
          ctx.fillRect(x, y, s, s);
        }
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (reduce) {
      draw(0);
      return () => ro.disconnect();
    }
    let raf = 0;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (visible && !document.hidden) draw(t / 1000);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}

export default function CTA({
  title = cta.title,
  button = cta.button,
  body,
}: {
  title?: readonly [string, string] | readonly string[];
  button?: { label: string; href: string };
  body?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="relative bg-ink-950 px-3 pb-24 sm:px-5">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-white/[0.08] bg-gradient-to-b from-ink-850 to-ink-950">
        <ParticleWave className="absolute inset-0 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_20%_80%,rgb(4_7_11/0.9),transparent)]" />
        <div className="relative flex min-h-[420px] flex-col justify-end gap-8 p-8 sm:p-14 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 id="cta-title" className="max-w-2xl font-display text-[clamp(1.7rem,3.4vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.02em]">
              <span className="text-white">{title[0]}</span>{" "}
              {title[1] && <span className="text-white/45">{title[1]}</span>}
            </h2>
            {body && <p className="mt-4 max-w-xl leading-relaxed text-mist">{body}</p>}
          </Reveal>
          <Reveal delay={0.15} className="shrink-0">
            <ActionLink href={button.href}>{button.label}</ActionLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

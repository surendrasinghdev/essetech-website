"use client";

import { useEffect, useRef } from "react";

/**
 * Dim falling 0/1 columns drawn on a canvas.
 * Runs at ~24fps, pauses when off-screen or the tab is hidden,
 * and renders a single static frame for reduced-motion users.
 */
export default function BinaryField({
  className = "",
  color = "58, 160, 209",
  density = 18,
}: {
  className?: string;
  color?: string;
  density?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let cols: { y: number; speed: number; len: number }[] = [];
    const size = density;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${size * 0.62}px ui-monospace, monospace`;
      const n = Math.ceil(w / size);
      cols = Array.from({ length: n }, () => ({
        y: Math.random() * h,
        speed: 0.4 + Math.random() * 1.2,
        len: 6 + Math.floor(Math.random() * 18),
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i];
        for (let j = 0; j < c.len; j++) {
          const y = c.y - j * size;
          if (y < -size || y > h + size) continue;
          const a = (1 - j / c.len) * (j === 0 ? 0.55 : 0.16);
          ctx.fillStyle = `rgba(${color}, ${a})`;
          ctx.fillText(Math.random() > 0.5 ? "1" : "0", i * size, y);
        }
        c.y += c.speed * (size / 3);
        if (c.y - c.len * size > h) c.y = -Math.random() * h * 0.4;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (reduce) {
      draw();
      return () => ro.disconnect();
    }

    let raf = 0;
    let last = 0;
    let visible = true;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden || t - last < 42) return;
      last = t;
      draw();
    };
    raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [color, density]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}

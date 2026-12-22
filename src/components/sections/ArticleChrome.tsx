"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

/** Thin bar under the navbar showing how far through the article you are. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-signal-deep via-signal to-signal-soft shadow-[0_0_12px_#3aa0d1]"
    />
  );
}

/** Sticky table of contents that highlights the section in view. */
export function Toc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="font-mono text-[11px] uppercase tracking-[0.14em]">
      <p className="text-fog">On this page</p>
      <ol className="mt-4 space-y-1 border-l border-white/[0.08]">
        {items.map((i, n) => {
          const on = i.id === active;
          return (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={on ? "location" : undefined}
                className={`relative -ml-px block border-l py-2 pl-4 normal-case tracking-normal transition-colors ${on ? "border-signal text-white" : "border-transparent text-fog hover:text-white/80"}`}
              >
                <span className="mr-2 text-[10px] text-signal/70">{String(n + 1).padStart(2, "0")}</span>
                <span className="font-sans text-[13px]">{i.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

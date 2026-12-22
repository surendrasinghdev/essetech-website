"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

/** Round button with a ring that fills as you scroll; appears once you are past the first screen. */
export function BackToTop() {
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 600));

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          initial={{ opacity: 0, y: 12, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          className="group pointer-events-auto relative grid size-12 place-items-center rounded-full border border-white/10 bg-ink-900/90 text-white shadow-[0_10px_30px_-10px_rgb(0_0_0/0.8)] backdrop-blur transition-colors hover:border-signal/50"
        >
          <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden="true">
            <circle cx="24" cy="24" r="22" fill="none" stroke="#fff" strokeOpacity=".08" strokeWidth="2" />
            <motion.circle cx="24" cy="24" r="22" fill="none" stroke="#3aa0d1" strokeWidth="2" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
          </svg>
          <svg width="16" height="16" viewBox="0 0 12 12" aria-hidden="true" className="relative transition-transform duration-300 group-hover:-translate-y-0.5">
            <path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

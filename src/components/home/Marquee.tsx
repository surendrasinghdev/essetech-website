import { capabilities } from "@/content/site";

/** Infinite capability ticker (pure CSS, pauses on hover). */
export default function Marquee() {
  const row = [...capabilities, ...capabilities];
  return (
    <section aria-label="Capabilities" className="relative border-y border-white/[0.06] bg-ink-900 py-5">
      <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex shrink-0 animate-marquee items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
          {row.map((c, i) => (
            <li key={i} aria-hidden={i >= capabilities.length} className="flex items-center gap-10 whitespace-nowrap font-display text-lg text-white/60 sm:text-xl">
              {c}
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                <path d="M5 0 6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8Z" fill="#3aa0d1" />
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Link from "next/link";
import { careers } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Arrow } from "./Hero";

export default function Careers() {
  return (
    <section aria-labelledby="careers-title" className="relative bg-ink-950 px-5 pb-16">
      <div className="mx-auto grid max-w-6xl gap-10 border-t border-white/[0.06] pt-20 md:grid-cols-[1.1fr_1fr] md:items-end">
        <div>
          <Reveal><p className="eyebrow">{careers.eyebrow}</p></Reveal>
          <Reveal delay={0.05}>
            <h2 id="careers-title" className="mt-5 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-medium uppercase leading-[1.05] tracking-[-0.01em]">
              {careers.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-lg leading-relaxed text-mist">{careers.body}</p>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="flex flex-col gap-6 md:items-end">
          <ul className="flex flex-wrap gap-2 md:justify-end">
            {careers.areas.map((a) => (
              <li key={a} className="rounded-full border border-white/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">
                {a}
              </li>
            ))}
          </ul>
          <Link href={careers.cta.href} className="btn-ghost">
            {careers.cta.label}
            <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

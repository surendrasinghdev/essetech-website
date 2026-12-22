import { Reveal, SplitHeading } from "@/components/ui/Reveal";

/** Eyebrow + two-tone heading + optional intro, used by most sections. */
export function SectionHead({
  eyebrow,
  title,
  intro,
  id,
  center = false,
  className = "",
}: {
  eyebrow: string;
  title: readonly string[];
  intro?: string;
  id?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <SplitHeading
        id={id}
        lines={title}
        className="mt-5 font-display text-[clamp(1.9rem,4.2vw,3.3rem)] font-medium uppercase leading-[1.03] tracking-[-0.02em]"
      />
      {intro && (
        <Reveal delay={0.12}>
          <p className={`mt-6 text-pretty leading-relaxed text-mist ${center ? "mx-auto max-w-xl" : "max-w-xl"}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

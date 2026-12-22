import { ServiceVisual, type VisualKind } from "@/components/visuals/ServiceVisual";

/** Framed "console" panel holding an animated service visual, with HUD corners and a caption bar. */
export function VisualPanel({ kind, label, className = "" }: { kind: VisualKind; label?: string; className?: string }) {
  return (
    <div className={`hud relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-ink-800 to-ink-900 ${className}`}>
      <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgb(58_160_209/0.14),transparent_70%)]" />
      <div className="relative aspect-[26/19]">
        <ServiceVisual kind={kind} />
      </div>
      {label && (
        <div className="relative flex items-center justify-between border-t border-white/[0.06] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
          <span>{label}</span>
          <span className="flex items-center gap-2 text-signal-soft">
            <span className="size-1.5 animate-pulse rounded-full bg-signal" /> live
          </span>
        </div>
      )}
    </div>
  );
}

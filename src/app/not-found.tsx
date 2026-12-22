import { ActionLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-ink-950 px-5 pt-28 text-center">
      <div aria-hidden="true" className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-signal">Error 404 · access denied</p>
        <h1 className="mt-6 font-display text-[clamp(4rem,14vw,10rem)] font-semibold leading-none tracking-tighter text-white/90">404</h1>
        <p className="mx-auto mt-4 max-w-md text-mist">This page could not be found. It may have moved, or the link may be out of date.</p>
        <div className="mt-8 flex justify-center">
          <ActionLink href="/">Back to home</ActionLink>
        </div>
      </div>
    </section>
  );
}

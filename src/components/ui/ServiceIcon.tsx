import type { Service } from "@/content/site";

const PATHS: Record<Service["visual"], React.ReactNode> = {
  radar: <g><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="M12 12 18 6" /></g>,
  pulse: <path d="M3 12h4l2-5 4 10 2-5h6" />,
  shield: <g><path d="M12 3 19 6v5.5c0 4.4-2.9 7.7-7 9.5-4.1-1.8-7-5.1-7-9.5V6l7-3Z" /><path d="m9 12 2 2 4-4" /></g>,
  cloud: <path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18Z" />,
  identity: <g><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></g>,
  data: <g><ellipse cx="12" cy="6" rx="7" ry="2.8" /><path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" /></g>,
  network: <g><circle cx="12" cy="5" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="19" cy="18" r="2" /><path d="M11 6.8 6 16.2M13 6.8l5 9.4M7 18h10" /></g>,
  gauge: <g><path d="M4 16a8 8 0 1 1 16 0" /><path d="m12 16 4-5" /></g>,
};

/** Line icon for a service (24px grid, inherits currentColor). */
export function ServiceIcon({ kind, size = 22, className = "" }: { kind: Service["visual"]; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {PATHS[kind]}
    </svg>
  );
}

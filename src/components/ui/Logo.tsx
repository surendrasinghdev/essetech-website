import { site } from "@/content/site";

/** Placeholder wordmark (bracketed shield). TODO(content): swap for the client's real logo SVG. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M9 4H4v24h5" stroke="#3cf59b" strokeWidth="3" strokeLinecap="square" />
        <path d="M23 4h5v24h-5" stroke="#3cf59b" strokeWidth="3" strokeLinecap="square" />
        <path
          d="M16 8.5 21.5 11v4.6c0 3.6-2.3 6.3-5.5 7.9-3.2-1.6-5.5-4.3-5.5-7.9V11L16 8.5Z"
          fill="#3cf59b"
          fillOpacity=".18"
          stroke="#3cf59b"
          strokeWidth="1.6"
        />
        <path d="m13.6 15.6 1.7 1.7 3.2-3.4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-[1.15rem] font-semibold tracking-tight text-white">
        {site.name}
      </span>
    </span>
  );
}

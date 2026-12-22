import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "light";

function ArrowGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Round chip with two arrows that swap on hover (see .btn-chip in globals.css). */
export function BtnChip() {
  return (
    <span className="btn-chip" aria-hidden="true">
      <ArrowGlyph />
      <ArrowGlyph />
    </span>
  );
}

const cls = (variant: Variant, size: "sm" | "md", extra = "") =>
  `btn btn-${variant}${size === "sm" ? " btn-sm" : ""} ${extra}`.trim();

type LinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: "sm" | "md";
  className?: string;
  children: ReactNode;
};

/** Primary call-to-action link with the animated arrow chip. */
export function ActionLink({ variant = "primary", size = "md", className, children, ...rest }: LinkProps) {
  return (
    <Link className={cls(variant, size, className)} {...rest}>
      <span>{children}</span>
      <BtnChip />
    </Link>
  );
}

/** External / tel / mailto variant (plain anchor). */
export function ActionAnchor({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Omit<ComponentProps<"a">, "className"> & { variant?: Variant; size?: "sm" | "md"; className?: string }) {
  return (
    <a className={cls(variant, size, className)} {...rest}>
      <span>{children}</span>
      <BtnChip />
    </a>
  );
}

export function ActionButton({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Omit<ComponentProps<"button">, "className"> & { variant?: Variant; size?: "sm" | "md"; className?: string }) {
  return (
    <button className={cls(variant, size, className)} {...rest}>
      <span>{children}</span>
      <BtnChip />
    </button>
  );
}

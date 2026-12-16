import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type SurfaceVariant = "primary" | "secondary";

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`container ${className}`.trim()} {...props} />;
}

export function Section({ className = "", ...props }: ComponentProps<"section">) {
  return <section className={`section-block ${className}`.trim()} {...props} />;
}

export function Card({ className = "", ...props }: ComponentProps<"article">) {
  return <article className={className} {...props} />;
}

export function Badge({
  children,
  variant = "default",
  className = "",
}: {
  children: ReactNode;
  variant?: "default" | "popular";
  className?: string;
}) {
  const variantClass = variant === "popular" ? "popular-badge" : "tech-chip";
  return <span className={`${variantClass} ${className}`.trim()}>{children}</span>;
}

export function Button({
  children,
  variant = "primary",
  size,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  variant?: SurfaceVariant;
  size?: "small" | "default";
}) {
  return (
    <button
      className={`button button-${variant}${size === "small" ? " button-small" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  variant = "primary",
  size,
  className = "",
  ...props
}: ComponentProps<typeof Link> & {
  variant?: SurfaceVariant;
  size?: "small" | "default";
  className?: string;
}) {
  return (
    <Link
      className={`button button-${variant}${size === "small" ? " button-small" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </Link>
  );
}

export function Reveal({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`reveal-on-scroll ${className}`.trim()} {...props} />;
}

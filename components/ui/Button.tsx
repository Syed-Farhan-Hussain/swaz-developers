import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-navy text-ivory hover:bg-steel",
  gold: "bg-gold text-navy hover:bg-gold-light",
  secondary:
    "border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-ivory",
  light: "bg-ivory text-navy hover:bg-ivory-deep",
  outlineLight:
    "border border-ivory/35 text-ivory hover:border-gold hover:bg-gold hover:text-navy",
} as const;

export const buttonClasses = (
  variant: keyof typeof variants = "primary",
  className = "",
) =>
  `group inline-flex min-h-11 items-center justify-center gap-3 px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${variants[variant]} ${className}`;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  external?: boolean;
}) {
  const classes = buttonClasses(variant, className);
  const isNative = /^(https?:|tel:|mailto:)/.test(href);

  if (isNative) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

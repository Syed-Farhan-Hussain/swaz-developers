import type { ReactNode } from "react";

export function Eyebrow({
  children,
  index,
  dark = false,
}: {
  children: ReactNode;
  index?: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-4 text-xs font-medium uppercase tracking-[0.26em] ${
        dark ? "text-gold" : "text-steel"
      }`}
    >
      {index && <span className="tabular-nums text-gold">{index}</span>}
      <span
        aria-hidden
        className={`h-px w-10 ${dark ? "bg-gold/70" : "bg-gold"}`}
      />
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  index,
  title,
  intro,
  dark = false,
  className = "",
}: {
  id?: string;
  eyebrow: string;
  index?: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <Eyebrow index={index} dark={dark}>
        {eyebrow}
      </Eyebrow>
      <h2
        id={id}
        className={`mt-6 font-display text-4xl leading-[1.03] font-medium tracking-tight text-balance sm:text-5xl lg:text-6xl ${
          dark ? "text-ivory" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${
            dark ? "text-mist" : "text-slate"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

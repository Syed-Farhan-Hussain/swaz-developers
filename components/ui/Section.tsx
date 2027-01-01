import type { ReactNode } from "react";
import { Container } from "./Container";

const tones = {
  ivory: "bg-ivory text-graphite",
  deep: "bg-ivory-deep text-graphite",
  navy: "bg-navy text-ivory",
  steel: "bg-steel text-ivory",
} as const;

export function Section({
  children,
  id,
  tone = "ivory",
  className = "",
  labelledBy,
}: {
  children: ReactNode;
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-20 sm:py-28 lg:py-32 ${tones[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

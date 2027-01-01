import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <section
      aria-labelledby="page-title"
      className="relative overflow-hidden bg-navy text-ivory"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-blueprint opacity-70" />
      <Container className="relative grid gap-10 pt-16 pb-16 sm:pt-24 sm:pb-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h1
            id="page-title"
            className="mt-8 font-display text-5xl leading-[1] font-medium tracking-tight text-balance text-ivory sm:text-6xl lg:text-7xl"
          >
            {title}
          </h1>
        </div>
        {intro && (
          <p className="text-base leading-relaxed text-mist sm:text-lg lg:col-span-4">
            {intro}
          </p>
        )}
      </Container>
    </section>
  );
}

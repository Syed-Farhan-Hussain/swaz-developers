"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { services } from "@/lib/services";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/icons";

const serviceMedia = [
  {
    src: "/images/projects/1.jpeg",
    alt: "Twilight front elevation of a completed residential house",
    orientation: "portrait" as const,
  },
  {
    src: "/images/projects/25x50 for 3d.png",
    alt: "Custom 25x50 contemporary home elevation",
    orientation: "portrait" as const,
  },
  {
    src: "/images/projects/4.jpeg",
    alt: "Illuminated night rooftop terrace and modern architectural pavilion",
    orientation: "landscape" as const,
  },
  {
    src: "/images/projects/3.jpeg",
    alt: "Interior granite staircase, backlit stone niches, and warm amber cove ceiling",
    orientation: "landscape" as const,
  },
  {
    src: "/images/projects/25.50 1 bed for 3d.png",
    alt: "Contemporary three-storey architectural design front elevation",
    orientation: "portrait" as const,
  },
] as const;

export function ServicesOverview() {
  const [active, setActive] = useState(0);
  const currentMedia = serviceMedia[active] ?? serviceMedia[0];

  return (
    <Section tone="navy" labelledBy="services-title" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-blueprint opacity-20" />

      <div className="relative">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-ivory/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-gold">
              <span aria-hidden className="inline-block h-px w-8 bg-gold" />
              What We Do
            </p>
            <h2
              id="services-title"
              className="mt-3 font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.96] font-medium text-ivory"
            >
              Design, build &amp; finish.
            </h2>
          </div>
          <Link
            href="/services"
            className="text-xs font-medium uppercase tracking-[0.24em] text-gold transition-colors hover:text-ivory"
          >
            All Services →
          </Link>
        </Reveal>

        {/* Mobile clean visual preview */}
        <div className="mt-8 lg:hidden">
          <div
            className={`relative mx-auto overflow-hidden border border-ivory/15 bg-navy-deep ${
              currentMedia.orientation === "portrait"
                ? "max-w-sm aspect-[3/4]"
                : "aspect-[4/3]"
            }`}
          >
            {serviceMedia.map((media, i) => (
              <div
                key={media.src}
                className={`absolute inset-0 transition-all duration-700 ease-out ${
                  i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              >
                <Image
                  src={media.src}
                  alt={media.alt}
                  fill
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {services.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => setActive(i)}
                className={`shrink-0 border px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                  i === active
                    ? "border-gold bg-gold text-navy"
                    : "border-ivory/20 text-ivory/80"
                }`}
              >
                {s.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Minimalist Oversized Service Titles + Large Clean Visual Plate */}
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-center">
          <ul className="border-t border-ivory/15 lg:col-span-7">
            {services.map((service, i) => {
              const isSelected = i === active;
              return (
                <li key={service.slug} className="border-b border-ivory/15">
                  <Link
                    href={`/services#${service.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    data-cursor="EXPLORE"
                    className={`group flex items-center justify-between gap-6 py-7 transition-all duration-300 ${
                      isSelected ? "lg:pl-4 text-ivory" : "text-ivory/60 hover:text-ivory"
                    }`}
                  >
                    <div className="flex items-baseline gap-6">
                      <span
                        className={`text-xs font-medium tabular-nums transition-colors ${
                          isSelected ? "text-gold" : "text-mist/50"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-3xl leading-tight sm:text-5xl">
                        {service.title}
                      </h3>
                    </div>
                    <ArrowUpRight
                      width={26}
                      height={26}
                      className={`shrink-0 transition-all duration-300 ${
                        isSelected
                          ? "-translate-y-0.5 translate-x-0.5 text-gold"
                          : "text-ivory/30 group-hover:text-gold"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Clean Unobstructed Architectural Preview */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden border border-ivory/15 bg-navy-deep p-4 shadow-2xl shadow-black/40">
              {serviceMedia.map((media, i) => {
                const isCurrent = i === active;
                const boxClass =
                  media.orientation === "portrait"
                    ? "h-full w-full"
                    : "w-full aspect-[4/3]";

                return (
                  <div
                    key={media.src}
                    className={`absolute inset-4 flex items-center justify-center transition-all duration-700 ease-out ${
                      isCurrent ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                    style={{
                      clipPath: isCurrent
                        ? "inset(0% 0% 0% 0%)"
                        : "inset(6% 0% 6% 0%)",
                    }}
                  >
                    <div
                      className={`relative overflow-hidden transition-transform duration-700 ease-out ${boxClass} ${
                        isCurrent ? "scale-100" : "scale-105"
                      }`}
                    >
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="36vw"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { services } from "@/lib/services";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/icons";

const serviceMedia = [
  {
    src: "/images/projects/1.jpeg",
    alt: "Twilight front elevation of a completed residential house",
    orientation: "portrait" as const,
    plate: "Residential Exterior · Twilight",
  },
  {
    src: "/images/projects/2.jpeg",
    alt: "Custom home upper facade with vertical architectural fins and stone cladding",
    orientation: "portrait" as const,
    plate: "Custom Facade · Vertical Fins",
  },
  {
    src: "/images/projects/4.jpeg",
    alt: "Illuminated night rooftop terrace and modern architectural pavilion",
    orientation: "landscape" as const,
    plate: "Rooftop & Structural Upgrade",
  },
  {
    src: "/images/projects/3.jpeg",
    alt: "Interior granite staircase, backlit stone niches, and warm amber cove ceiling",
    orientation: "landscape" as const,
    plate: "Interior Finishing & Lighting",
  },
  {
    src: "/images/projects/5-cropped.jpeg",
    alt: "Contemporary three-storey architectural elevation concept render",
    orientation: "portrait" as const,
    plate: "Architectural Elevation Study",
  },
] as const;

export function ServicesOverview() {
  const [active, setActive] = useState(0);
  const current = services[active] ?? services[0];
  const currentMedia = serviceMedia[active] ?? serviceMedia[0];

  return (
    <Section tone="deep" labelledBy="services-title">
      <Reveal>
        <SectionHeading
          id="services-title"
          index="02"
          eyebrow="Capabilities"
          title="From first drawing to final finish."
          intro="Bring your own architectural design or work with our architects — we manage every discipline of residential building."
        />
      </Reveal>

      {/* Mobile / tablet clean architectural preview (zero heavy scrim over photo) */}
      <div className="mt-10 lg:hidden">
        <div
          className={`relative mx-auto overflow-hidden border border-navy/15 bg-navy shadow-xl shadow-navy/15 ${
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

        <div className="mt-3 flex items-baseline justify-between border-b border-navy/15 pb-3">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-steel">
            0{active + 1} · {current.shortTitle}
          </p>
          <p className="text-xs text-slate">{currentMedia.plate}</p>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {services.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => setActive(i)}
              className={`shrink-0 border px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                i === active
                  ? "border-navy bg-navy text-ivory"
                  : "border-navy/20 bg-ivory text-navy"
              }`}
            >
              0{i + 1} {s.shortTitle}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:items-start">
        <ul className="border-t border-navy/15 lg:col-span-7">
          {services.map((service, i) => {
            const isSelected = i === active;
            return (
              <li key={service.slug} className="border-b border-navy/15">
                <Link
                  href={`/services#${service.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group grid grid-cols-[auto_1fr_auto] items-start gap-x-6 gap-y-2 py-8 transition-all duration-300 sm:gap-x-8 ${
                    isSelected ? "text-navy lg:pl-4" : "text-graphite"
                  }`}
                >
                  <span
                    className={`pt-2 text-xs font-medium tabular-nums transition-colors ${
                      isSelected ? "text-gold" : "text-slate"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3
                      className={`font-display text-3xl leading-tight transition-colors duration-300 sm:text-4xl ${
                        isSelected ? "text-navy" : "text-graphite group-hover:text-steel"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-slate sm:text-base">
                      {service.summary}
                    </p>
                  </div>
                  <ArrowUpRight
                    width={24}
                    height={24}
                    className={`mt-2 transition-all duration-300 ${
                      isSelected
                        ? "-translate-y-0.5 translate-x-0.5 text-gold"
                        : "text-navy/35 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop sticky unobstructed architectural plate */}
        <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
          <div className="flex flex-col">
            <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden bg-navy-deep p-5 shadow-2xl shadow-navy/15">
              {serviceMedia.map((media, i) => {
                const isCurrent = i === active;
                const boxClass =
                  media.orientation === "portrait"
                    ? "h-full w-full"
                    : "w-full aspect-[4/3]";

                return (
                  <div
                    key={media.src}
                    className={`absolute inset-5 flex items-center justify-center transition-all duration-700 ease-out ${
                      isCurrent
                        ? "opacity-100"
                        : "pointer-events-none opacity-0"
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

            {/* Clean architectural plate caption below the frame */}
            <div className="mt-4 flex items-baseline justify-between border-t border-navy/15 pt-3.5">
              <div>
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-gold">
                  0{active + 1} · {current.shortTitle}
                </p>
                <p className="mt-1 font-display text-2xl text-navy">
                  {current.title}
                </p>
              </div>
              <p className="text-xs text-slate">{currentMedia.plate}</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

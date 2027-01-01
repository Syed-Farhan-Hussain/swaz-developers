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
    alt: "Twilight residential house construction exterior",
    imageClass: "object-center",
  },
  {
    src: "/images/projects/2.jpeg",
    alt: "Custom home construction facade and entrance approach",
    imageClass: "object-center",
  },
  {
    src: "/images/projects/3.jpeg",
    alt: "Illuminated exterior elevation and facade finish",
    imageClass: "object-center",
  },
  {
    src: "/images/projects/4.jpeg",
    alt: "Timber doors, ceiling cove lighting, and tile detailing",
    imageClass: "object-center",
  },
  {
    src: "/images/projects/5.jpeg",
    alt: "Contemporary three-storey architectural design elevation",
    imageClass: "object-center scale-[1.52]",
  },
] as const;

export function ServicesOverview() {
  const [active, setActive] = useState(0);
  const current = services[active] ?? services[0];

  return (
    <Section tone="deep" labelledBy="services-title">
      <Reveal>
        <SectionHeading
          id="services-title"
          index="02"
          eyebrow="Services"
          title="From first drawing to final finish."
          intro="Bring your own architectural design or work with our architects — we cover every stage of building a home."
        />
      </Reveal>

      {/* Mobile / tablet interactive visual preview */}
      <div className="mt-10 lg:hidden">
        <div className="relative aspect-[4/3] overflow-hidden bg-navy shadow-xl shadow-navy/15">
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
                className={`object-cover ${media.imageClass}`}
              />
            </div>
          ))}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-ivory">
            <div>
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-gold">
                0{active + 1} · {current.shortTitle}
              </p>
              <p className="mt-1 font-display text-2xl">{current.title}</p>
            </div>
          </div>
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

      <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:items-start">
        <ul className="border-t border-navy/15 lg:col-span-7">
          {services.map((service, i) => {
            const isSelected = i === active;
            return (
              <li key={service.slug} className="border-b border-navy/15">
                <Link
                  href={`/services#${service.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group grid grid-cols-[auto_1fr_auto] items-start gap-x-6 gap-y-2 py-7 transition-all duration-300 sm:gap-x-8 ${
                    isSelected ? "text-navy lg:pl-3" : "text-graphite"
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
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate sm:text-base">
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

        {/* Desktop sticky cross-fading architectural viewport */}
        <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
          <div className="relative aspect-[4/5] overflow-hidden bg-navy shadow-2xl shadow-navy/20">
            {serviceMedia.map((media, i) => (
              <div
                key={media.src}
                className={`absolute inset-0 transition-all duration-700 ease-out ${
                  i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                }`}
              >
                <Image
                  src={media.src}
                  alt={media.alt}
                  fill
                  sizes="40vw"
                  className={`object-cover ${media.imageClass}`}
                />
              </div>
            ))}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-navy/20"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-4 border border-gold/30"
            />
            <div className="absolute right-7 bottom-7 left-7 text-ivory">
              <p className="text-xs font-medium uppercase tracking-[0.26em] text-gold">
                0{active + 1} · {current.shortTitle}
              </p>
              <p className="mt-2 font-display text-3xl leading-tight">{current.title}</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

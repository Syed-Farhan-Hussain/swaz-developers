import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollFrame } from "@/components/ui/ScrollFrame";
import { ArrowRight } from "@/components/ui/icons";

const siteHighlights = [
  {
    src: "/images/projects/1.jpeg",
    alt: "Twilight front elevation of a completed SWAZ Developers residence",
    label: "01 · Exterior",
    title: "Twilight Frontage",
    aspect: "aspect-[3/4]",
    speed: 44,
  },
  {
    src: "/images/projects/2.jpeg",
    alt: "Low-angle view of vertical architectural fins and natural stone cladding",
    label: "02 · Elevation",
    title: "Stone & Vertical Fins",
    aspect: "aspect-[3/4]",
    speed: 68,
  },
  {
    src: "/images/projects/3.jpeg",
    alt: "Interior granite staircase, backlit stone niches, and amber cove lighting",
    label: "03 · Interior",
    title: "Granite & Cove Craft",
    aspect: "aspect-[3/4]",
    speed: 52,
  },
] as const;

export function AboutIntro() {
  return (
    <Section
      id="about-intro"
      tone="ivory"
      labelledBy="about-intro-title"
      className="py-20 sm:py-28"
    >
      {/* Clean Single-Row Editorial Header — Minimal Text */}
      <Reveal className="flex flex-col justify-between gap-6 border-b border-navy/15 pb-10 lg:flex-row lg:items-end">
        <div>
          <p className="flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-steel">
            <span aria-hidden className="inline-block h-px w-8 bg-gold" />
            Our Built Sites · Islamabad &amp; Rawalpindi
          </p>
          <h2
            id="about-intro-title"
            className="mt-4 font-display text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[0.96] font-medium tracking-tight text-navy"
          >
            Built with <em className="font-normal text-steel">architectural precision.</em>
          </h2>
        </div>

        <Link
          href="/projects"
          data-cursor="EXPLORE"
          className="group inline-flex items-center gap-3 self-start border-b border-navy pb-1.5 text-xs font-medium uppercase tracking-[0.24em] text-navy transition-colors hover:border-gold hover:text-steel lg:self-auto"
        >
          View All Sites
          <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </Reveal>

      {/* Bold 3-Column Full-Width Real Site Showcase */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {siteHighlights.map((item, idx) => (
          <figure
            key={item.src}
            data-cursor="VIEW"
            className={`group ${idx === 1 ? "lg:mt-10" : ""}`}
          >
            <Link href="/projects" className="block">
              <ScrollFrame
                src={item.src}
                alt={item.alt}
                sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                aspect={item.aspect}
                speed={item.speed}
                scaleFrom={1.14}
                className="w-full border border-navy/12 shadow-2xl shadow-navy/12"
              />
              <figcaption className="mt-4 flex items-baseline justify-between border-t border-navy/15 pt-3">
                <span className="font-display text-2xl text-navy transition-colors group-hover:text-steel">
                  {item.title}
                </span>
                <span className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-steel">
                  {item.label}
                </span>
              </figcaption>
            </Link>
          </figure>
        ))}
      </div>
    </Section>
  );
}

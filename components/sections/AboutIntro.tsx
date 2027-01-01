import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ParallaxFrame } from "@/components/ui/ParallaxFrame";
import { HairlineDivider } from "@/components/ui/HairlineDivider";
import { ArrowRight } from "@/components/ui/icons";

export function AboutIntro() {
  return (
    <Section id="about-intro" tone="ivory" labelledBy="about-intro-title">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-6">
          <SectionHeading
            id="about-intro-title"
            index="01"
            eyebrow="About SWAZ"
            title="Architecture and construction under one responsible roof."
          />

          <HairlineDivider tone="gold" className="my-8 max-w-xs" />

          <div className="max-w-xl space-y-5 text-base leading-relaxed text-slate sm:text-lg">
            <p>
              SWAZ Developers is a construction and architectural company focused on residential
              homes in Islamabad and Rawalpindi. We build new houses, custom residences,
              renovations and considered interiors.
            </p>
            <p>
              Whether you bring your own architectural drawings or develop them with our
              architects, we plan the work transparently and take full responsibility for
              building it properly.
            </p>
          </div>

          <Link
            href="/about"
            className="group mt-10 inline-flex items-center gap-3 border-b border-navy pb-1.5 text-sm font-medium text-navy transition-colors hover:border-gold hover:text-steel"
          >
            More about SWAZ Developers
            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Layered dual-photo parallax composition */}
        <div className="relative lg:col-span-6">
          <div className="relative pb-12 sm:pr-10 sm:pb-16">
            <ParallaxFrame
              src="/images/projects/2.jpeg"
              alt="Angled dusk view of a SWAZ Developers residence showing stone cladding, recessed porch, and dark steel gate"
              sizes="(min-width: 1024px) 44vw, 100vw"
              aspect="aspect-[4/5]"
              speed={26}
              className="group w-full shadow-2xl shadow-navy/15"
            />
            <div className="absolute right-0 bottom-0 w-[48%] border-4 border-ivory shadow-2xl shadow-navy/25 sm:w-[44%]">
              <ParallaxFrame
                src="/images/projects/4.jpeg"
                alt="Covered entrance porch with solid polished wood doors and warm recessed cove ceiling lighting"
                sizes="(min-width: 1024px) 22vw, 48vw"
                aspect="aspect-[4/5]"
                speed={46}
                delay={140}
                className="group w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

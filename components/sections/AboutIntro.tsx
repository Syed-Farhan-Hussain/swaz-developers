import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollFrame } from "@/components/ui/ScrollFrame";
import { HairlineDivider } from "@/components/ui/HairlineDivider";
import { ArrowRight } from "@/components/ui/icons";

export function AboutIntro() {
  return (
    <Section id="about-intro" tone="ivory" labelledBy="about-intro-title">
      <div className="grid items-start gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
          <SectionHeading
            id="about-intro-title"
            index="01"
            eyebrow="The Practice"
            title="Architecture and construction under one responsible roof."
          />

          <HairlineDivider tone="gold" className="my-8 max-w-[12rem]" />

          <div className="space-y-5 text-base leading-relaxed text-slate sm:text-lg">
            <p>
              SWAZ Developers is a residential construction and architectural practice
              serving Islamabad and Rawalpindi. We build custom houses, execute structural
              renovations, and craft refined interiors.
            </p>
            <p>
              Bring your own architectural drawings or develop them from the ground up with
              our architects — we plan transparently and take single-point responsibility for
              delivering the finished home.
            </p>
          </div>

          <Link
            href="/about"
            className="group mt-10 inline-flex items-center gap-3 border-b border-navy pb-1.5 text-sm font-medium text-navy transition-colors hover:border-gold hover:text-steel"
          >
            Explore our practice
            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Scroll-driven opposing architectural plates in their native aspect ratios */}
        <div className="grid gap-10 sm:grid-cols-12 lg:col-span-7">
          <figure className="group sm:col-span-7">
            <ScrollFrame
              src="/images/projects/1.jpeg"
              alt="Twilight front elevation of a completed residence with textured stone masonry, dark architectural fins, and solid espresso timber doors"
              sizes="(min-width: 1024px) 34vw, 100vw"
              aspect="aspect-[3/4]"
              speed={52}
              scaleFrom={1.16}
              className="w-full shadow-2xl shadow-navy/12"
            />
            <figcaption className="mt-3.5 flex items-baseline justify-between border-t border-navy/15 pt-3 text-xs">
              <span className="font-medium uppercase tracking-[0.2em] text-navy">
                Exterior Execution
              </span>
              <span className="text-slate">Stone, Steel &amp; Timber</span>
            </figcaption>
          </figure>

          <figure className="group sm:col-span-5 sm:mt-28">
            <ScrollFrame
              src="/images/projects/3.jpeg"
              alt="Interior living area featuring a polished black granite staircase, stainless railing, backlit stone niches, and warm amber cove ceiling"
              sizes="(min-width: 1024px) 24vw, 100vw"
              aspect="aspect-[4/3]"
              speed={74}
              scaleFrom={1.18}
              className="w-full shadow-2xl shadow-navy/12"
            />
            <figcaption className="mt-3.5 flex items-baseline justify-between border-t border-navy/15 pt-3 text-xs">
              <span className="font-medium uppercase tracking-[0.2em] text-navy">
                Interior Finishing
              </span>
              <span className="text-slate">Granite &amp; Cove Light</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </Section>
  );
}

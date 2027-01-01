import type { Metadata } from "next";
import { site } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollFrame } from "@/components/ui/ScrollFrame";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Process } from "@/components/sections/Process";
import { CallToAction } from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SWAZ Developers — a construction and architecture company building, renovating and designing homes in Islamabad and Rawalpindi.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>Building homes with care, clarity and craft.</>}
        intro={`${site.name} is a construction and architecture company serving families in Islamabad and Rawalpindi.`}
      />

      <Section labelledBy="who-title">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ScrollFrame
              src="/images/projects/1.jpeg"
              alt="Twilight residential exterior constructed by SWAZ Developers with stone cladding and warm lighting"
              sizes="(min-width: 1024px) 42vw, 100vw"
              aspect="aspect-[3/4]"
              speed={48}
              className="group border border-navy/12 shadow-2xl shadow-navy/15"
            />
          </div>
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <SectionHeading id="who-title" index="01" eyebrow="Who We Are" title="One team, from design to handover." />
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-slate">
              <p>
                We build residential houses and custom homes, renovate existing properties, and
                offer interior and architectural design. Our work is focused on the twin cities,
                which allows us to stay close to every site and every client.
              </p>
              <p>
                Clients come to us at different stages. Some already have architectural drawings
                and need a dependable team to build them. Others start with an empty plot and want
                help shaping the design. We are comfortable with both, and we plan each project
                around the client&apos;s requirements and budget.
              </p>
              <p>
                Our approach is simple: understand the project properly, quote it transparently,
                and build it with attention to quality at every stage.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="deep" labelledBy="areas-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              id="areas-title"
              index="02"
              eyebrow="Where We Work"
              title="Islamabad & Rawalpindi."
              intro="We take on residential projects across both cities. If your plot is nearby, get in touch and we can discuss whether we are the right fit."
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5 lg:col-start-8">
            <ul className="grid grid-cols-2 border-t border-l border-navy/15">
              {site.serviceAreas.map((city) => (
                <li key={city} className="border-r border-b border-navy/15 p-8 font-display text-3xl">
                  {city}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <WhyChooseUs index="03" />
      <Process index="04" />
      <CallToAction />
    </>
  );
}

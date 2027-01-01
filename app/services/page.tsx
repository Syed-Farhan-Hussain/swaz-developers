import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Process } from "@/components/sections/Process";
import { CallToAction } from "@/components/sections/CallToAction";
import { ArrowRight } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential house construction, custom homes, house renovation, interior design and architectural design in Islamabad and Rawalpindi.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything it takes to build a home."
        intro="Five services covering design, construction, renovation and interiors — available individually or as one complete project."
      />

      <nav aria-label="Services" className="border-b border-navy/10 bg-ivory">
        <ul className="mx-auto flex max-w-7xl gap-8 overflow-x-auto px-6 py-5 text-sm whitespace-nowrap sm:px-8 lg:px-12">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`#${s.slug}`} className="text-slate transition-colors hover:text-navy">
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((service, i) => (
        <Section
          key={service.slug}
          id={service.slug}
          tone={i % 2 === 0 ? "ivory" : "deep"}
          labelledBy={`${service.slug}-title`}
          className="py-16 sm:py-24 lg:py-28"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <span className="font-display text-7xl text-steel sm:text-8xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2
                id={`${service.slug}-title`}
                className="mt-6 font-display text-4xl leading-tight font-medium sm:text-5xl"
              >
                {service.title}
              </h2>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-6 lg:col-start-7 lg:pt-6">
              <p className="text-lg leading-relaxed text-slate">{service.description}</p>
              <ul className="mt-10 border-t border-navy/15">
                {service.points.map((point) => (
                  <li key={point} className="flex items-center gap-4 border-b border-navy/15 py-4">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-gold" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="group mt-10 inline-flex items-center gap-3 border-b border-navy pb-1 text-sm font-medium"
              >
                Enquire about {service.title.toLowerCase()}
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </Section>
      ))}

      <Section tone="navy" labelledBy="own-design-title" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-blueprint opacity-70" />
        <Reveal className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2
              id="own-design-title"
              className="font-display text-4xl leading-tight font-medium text-balance sm:text-5xl"
            >
              Already have your drawings? Or starting from an empty plot?
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
              You are welcome to bring your own architectural design for us to build, or to
              discuss our architectural design service. Either way, we will review your
              requirements and prepare a detailed quotation.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <ButtonLink href="/contact" variant="gold">
              Discuss Your Project
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </ButtonLink>
          </div>
        </Reveal>
      </Section>

      <Process index="" />
      <CallToAction />
    </>
  );
}

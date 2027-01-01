import Link from "next/link";
import { getProjects } from "@/lib/db";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollFrame } from "@/components/ui/ScrollFrame";
import { ArrowRight } from "@/components/ui/icons";
import { ResidenceShowcase } from "./ResidenceShowcase";
import { ProjectGrid } from "./ProjectGrid";

const DEFAULT_SEED_SLUGS = new Set([
  "contemporary-elevation",
  "twilight-stone-facade",
  "angled-facade-perspective",
  "night-elevation-lighting",
  "timber-entrance-detailing",
]);

export async function FeaturedProjects() {
  const dbProjects = await getProjects();
  const customProjects = dbProjects.filter(
    (p) => !DEFAULT_SEED_SLUGS.has(p.slug) && p.featured !== false,
  );

  return (
    <>
      {/* Sticky-Scroll 4-View Completed Residence Monograph */}
      <ResidenceShowcase />

      {/* High-Res 25'x50' Architectural Design Diptych — Visual First, Minimal Text */}
      <Section
        tone="ivory"
        labelledBy="elevation-study-title"
        className="py-20 sm:py-28"
      >
        <Reveal className="flex flex-col justify-between gap-6 border-b border-navy/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-steel">
              <span aria-hidden className="inline-block h-px w-8 bg-gold" />
              25&apos;×50&apos; · 5 Marla Architectural Design
            </p>
            <h2
              id="elevation-study-title"
              className="mt-4 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.96] font-medium text-navy"
            >
              Contemporary Three-Storey{" "}
              <em className="font-normal text-steel">Elevation.</em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-navy">
            <span className="border border-navy/20 px-3 py-1.5">4 Beds</span>
            <span className="border border-navy/20 px-3 py-1.5">2 Kitchens</span>
            <span className="border border-navy/20 px-3 py-1.5">Car Porch</span>
            <span className="border border-navy/20 px-3 py-1.5">Rooftop Mumty</span>
          </div>
        </Reveal>

        {/* Side-by-Side High-Resolution Renders */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-12">
          <figure className="group" data-cursor="VIEW">
            <Link href="/projects" className="block">
              <ScrollFrame
                src="/images/projects/25x50 for 3d.png"
                alt="Angled architectural elevation render of SWAZ Developers 25x50 three-storey contemporary residence"
                sizes="(min-width: 768px) 46vw, 100vw"
                aspect="aspect-[3/4]"
                speed={42}
                scaleFrom={1.1}
                className="w-full border border-navy/15 shadow-2xl shadow-navy/15"
              />
              <figcaption className="mt-4 flex items-baseline justify-between border-t border-navy/15 pt-3 text-xs">
                <span className="font-display text-2xl text-navy">
                  Perspective View
                </span>
                <span className="uppercase tracking-[0.22em] text-steel">
                  LED Contour &amp; Glass
                </span>
              </figcaption>
            </Link>
          </figure>

          <figure className="group md:mt-14" data-cursor="VIEW">
            <Link href="/projects" className="block">
              <ScrollFrame
                src="/images/projects/25.50 1 bed for 3d.png"
                alt="Front architectural elevation render of SWAZ Developers 25x50 three-storey residence"
                sizes="(min-width: 768px) 46vw, 100vw"
                aspect="aspect-[3/4]"
                speed={62}
                scaleFrom={1.12}
                className="w-full border border-navy/15 shadow-2xl shadow-navy/15"
              />
              <figcaption className="mt-4 flex items-baseline justify-between border-t border-navy/15 pt-3 text-xs">
                <span className="font-display text-2xl text-navy">
                  Front Elevation
                </span>
                <span className="uppercase tracking-[0.22em] text-steel">
                  25&apos;×50&apos; Full Facade
                </span>
              </figcaption>
            </Link>
          </figure>
        </div>

        <div className="mt-12 flex justify-end">
          <Link
            href="/contact"
            data-cursor="ENQUIRE"
            className="group inline-flex items-center gap-3 border-b border-navy pb-1.5 text-xs font-medium uppercase tracking-[0.24em] text-navy transition-colors hover:border-gold hover:text-steel"
          >
            Build This Design on Your Plot
            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Dynamically added Neon Postgres projects from /admin */}
        {customProjects.length > 0 && (
          <div className="mt-20 border-t border-navy/15 pt-14">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-steel">
              Recent Sites
            </p>
            <div className="mt-10">
              <ProjectGrid projects={customProjects} />
            </div>
          </div>
        )}
      </Section>
    </>
  );
}

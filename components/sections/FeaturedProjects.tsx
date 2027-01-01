import Link from "next/link";
import { getProjects } from "@/lib/db";
import { elevationStudy } from "@/lib/projects";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollFrame } from "@/components/ui/ScrollFrame";
import { HairlineDivider } from "@/components/ui/HairlineDivider";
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
  // Any additional projects added via /admin in Neon Postgres
  const customProjects = dbProjects.filter(
    (p) => !DEFAULT_SEED_SLUGS.has(p.slug) && p.featured !== false,
  );

  return (
    <>
      {/* Chapter 03A: Pinned sticky-scroll monograph for the 4-view residence */}
      <ResidenceShowcase />

      {/* Chapter 03B: Architectural Elevation Study (5-cropped.jpeg in crisp native 3:4 plate) */}
      <Section tone="ivory" labelledBy="elevation-study-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <figure className="group mx-auto max-w-md lg:max-w-none">
              <ScrollFrame
                src={elevationStudy.src}
                alt={elevationStudy.alt}
                sizes="(min-width: 1024px) 36vw, 92vw"
                aspect="aspect-[3/4]"
                speed={44}
                scaleFrom={1.12}
                className="w-full border border-navy/15 shadow-2xl shadow-navy/12"
              />
              <figcaption className="mt-3.5 flex items-baseline justify-between border-t border-navy/15 pt-3 text-xs">
                <span className="font-medium uppercase tracking-[0.2em] text-navy">
                  {elevationStudy.tag}
                </span>
                <span className="text-slate">3D Architectural Study</span>
              </figcaption>
            </figure>
          </div>

          <Reveal className="lg:col-span-7">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.26em] text-steel">
              <span aria-hidden className="inline-block h-px w-8 bg-gold" />
              {elevationStudy.eyebrow}
            </p>
            <h2
              id="elevation-study-title"
              className="mt-5 font-display text-4xl leading-[1.02] font-medium text-navy sm:text-5xl lg:text-6xl"
            >
              {elevationStudy.title}
            </h2>
            <HairlineDivider tone="gold" className="my-8 max-w-[12rem]" />
            <p className="max-w-xl text-base leading-relaxed text-slate sm:text-lg">
              {elevationStudy.summary}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate">
              Every elevation we design is calibrated for plot proportions, climate,
              daylight, and evening lighting — ready to move directly from architectural
              drawings into on-site execution.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 border-b border-navy pb-1.5 text-sm font-medium text-navy transition-colors hover:border-gold hover:text-steel"
              >
                Explore all architectural studies
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="text-xs font-medium uppercase tracking-[0.22em] text-steel transition-colors hover:text-navy"
              >
                Discuss a custom design
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Dynamically added Neon Postgres projects from /admin */}
        {customProjects.length > 0 && (
          <div className="mt-24 border-t border-navy/15 pt-16">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-steel">
              Recent Additions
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

import { Suspense } from "react";
import type { Metadata } from "next";
import { getProjects } from "@/lib/db";
import { elevationStudy } from "@/lib/projects";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollFrame } from "@/components/ui/ScrollFrame";
import { HairlineDivider } from "@/components/ui/HairlineDivider";
import { ResidenceShowcase } from "@/components/sections/ResidenceShowcase";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { CallToAction } from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Residential construction, custom home elevations, interior finishing, and architectural detailing by SWAZ Developers in Islamabad and Rawalpindi.",
  alternates: { canonical: "/projects" },
};

const DEFAULT_SEED_SLUGS = new Set([
  "contemporary-elevation",
  "twilight-stone-facade",
  "angled-facade-perspective",
  "night-elevation-lighting",
  "timber-entrance-detailing",
]);

async function AdditionalProjectsGallery() {
  const dbProjects = await getProjects();
  const customProjects = dbProjects.filter((p) => !DEFAULT_SEED_SLUGS.has(p.slug));
  if (customProjects.length === 0) return null;

  return (
    <Section tone="deep" labelledBy="additional-projects-title">
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-steel">
          Portfolio Archive
        </p>
        <h2
          id="additional-projects-title"
          className="mt-4 font-display text-4xl font-medium text-navy sm:text-5xl"
        >
          Additional Projects
        </h2>
      </Reveal>
      <div className="mt-14">
        <ProjectGrid projects={customProjects} filterable />
      </div>
    </Section>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected Work"
        title="Built with architectural craft."
        intro="Scroll through four perspectives of a completed residential build, followed by our contemporary elevation study. Click any photograph to inspect it uncropped."
      />

      {/* Unified 4-view monograph of the single completed residence */}
      <ResidenceShowcase />

      {/* Contemporary 3-Storey Elevation Study (5-cropped.jpeg in crisp portrait plate) */}
      <Section tone="ivory" labelledBy="projects-elevation-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.26em] text-steel">
              <span aria-hidden className="inline-block h-px w-8 bg-gold" />
              {elevationStudy.eyebrow}
            </p>
            <h2
              id="projects-elevation-title"
              className="mt-5 font-display text-4xl leading-[1.02] font-medium text-navy sm:text-5xl"
            >
              {elevationStudy.title}
            </h2>
            <HairlineDivider tone="gold" className="my-8 max-w-[12rem]" />
            <p className="max-w-lg text-base leading-relaxed text-slate sm:text-lg">
              {elevationStudy.summary}
            </p>
          </Reveal>

          <div className="lg:col-span-6">
            <figure className="group mx-auto max-w-md">
              <ScrollFrame
                src={elevationStudy.src}
                alt={elevationStudy.alt}
                sizes="(min-width: 1024px) 36vw, 92vw"
                aspect="aspect-[3/4]"
                speed={42}
                scaleFrom={1.12}
                className="w-full border border-navy/15 shadow-2xl shadow-navy/12"
              />
              <figcaption className="mt-3.5 flex items-baseline justify-between border-t border-navy/15 pt-3 text-xs">
                <span className="font-medium uppercase tracking-[0.2em] text-navy">
                  {elevationStudy.tag}
                </span>
                <span className="text-slate">Architectural Concept</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </Section>

      {/* Any additional projects added via /admin in Neon Postgres */}
      <Suspense fallback={null}>
        <AdditionalProjectsGallery />
      </Suspense>

      <CallToAction />
    </>
  );
}

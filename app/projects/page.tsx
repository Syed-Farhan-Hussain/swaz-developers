import { Suspense } from "react";
import type { Metadata } from "next";
import { getProjects } from "@/lib/db";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { CallToAction } from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Residential construction, custom home elevations, and architectural detailing by SWAZ Developers in Islamabad and Rawalpindi.",
  alternates: { canonical: "/projects" },
};

async function ProjectsGallery() {
  const projects = await getProjects();
  return <ProjectGrid projects={projects} filterable />;
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Built with craft."
        intro="Explore our residential facades, architectural designs, and finishing details. Select any photograph to open the full-screen view."
      />
      <Section tone="ivory">
        <h2 className="sr-only">Project gallery</h2>
        <Suspense
          fallback={
            <div className="py-12 text-sm text-slate">Loading projects...</div>
          }
        >
          <ProjectsGallery />
        </Suspense>
      </Section>
      <CallToAction />
    </>
  );
}

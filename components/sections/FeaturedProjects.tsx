import Link from "next/link";
import { getProjects } from "@/lib/db";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/icons";
import { ProjectGrid } from "./ProjectGrid";

export async function FeaturedProjects() {
  const allProjects = await getProjects();
  const featured = allProjects.filter((p) => p.featured);
  const items = (featured.length ? featured : allProjects).slice(0, 4);

  return (
    <Section tone="ivory" labelledBy="projects-title">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <SectionHeading
            id="projects-title"
            index="03"
            eyebrow="Featured Work"
            title="Homes crafted with precision."
            intro="A look at our residential exteriors, architectural elevations, and entrance detailing. Select any photograph to inspect it up close."
          />
        </Reveal>
        <Link
          href="/projects"
          className="group inline-flex items-center gap-3 self-start border-b border-navy pb-1.5 text-sm font-medium text-navy transition-colors hover:border-gold hover:text-steel lg:self-auto"
        >
          View all photographs
          <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
      <div className="mt-16">
        <ProjectGrid projects={items} />
      </div>
    </Section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Project, ProjectCategory } from "@/lib/projects";
import { ScrollFrame } from "@/components/ui/ScrollFrame";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight, CloseIcon } from "@/components/ui/icons";

const categories: ("All" | ProjectCategory)[] = [
  "All",
  "Exterior",
  "Architectural Design",
  "Detailing",
];

function resolveCover(cover: string): string {
  // Automatically serve the clean cropped derivative if an older DB record references 5.jpeg
  if (cover === "/images/projects/5.jpeg") {
    return "/images/projects/5-cropped.jpeg";
  }
  return cover;
}

function resolveAspect(cover: string): "aspect-[4/3]" | "aspect-[3/4]" {
  if (cover.endsWith("/3.jpeg") || cover.endsWith("/4.jpeg")) {
    return "aspect-[4/3]";
  }
  return "aspect-[3/4]";
}

export function ProjectGrid({
  projects,
  filterable = false,
}: {
  projects: Project[];
  filterable?: boolean;
}) {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % visible.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + visible.length) % visible.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, visible.length]);

  const activeProject = lightboxIndex !== null ? visible[lightboxIndex] : null;

  return (
    <div>
      {filterable && (
        <div
          role="tablist"
          aria-label="Filter projects"
          className="mb-14 flex flex-wrap gap-3 border-b border-navy/15 pb-6"
        >
          {categories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setFilter(cat);
                  setLightboxIndex(null);
                }}
                className={`min-h-10 border px-5 py-2 text-xs font-medium uppercase tracking-[0.2em] transition-colors ${
                  isActive
                    ? "border-navy bg-navy text-ivory"
                    : "border-navy/20 bg-transparent text-navy hover:border-gold hover:text-steel"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Clean editorial gallery: unobstructed photography + museum captions below */}
      <ul className="grid gap-x-10 gap-y-16 md:grid-cols-12">
        {visible.map((project, i) => {
          const coverSrc = resolveCover(project.cover);
          const aspect = resolveAspect(coverSrc);
          const isLandscape = aspect === "aspect-[4/3]";

          const colClass = isLandscape
            ? "md:col-span-7"
            : i % 2 === 1
              ? "md:col-span-5 md:mt-16"
              : "md:col-span-5";

          return (
            <li key={project.slug} className={colClass}>
              <article className="group">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  aria-label={`Inspect ${project.title}`}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <ScrollFrame
                    src={coverSrc}
                    alt={project.coverAlt}
                    sizes={
                      isLandscape
                        ? "(min-width: 768px) 58vw, 100vw"
                        : "(min-width: 768px) 42vw, 100vw"
                    }
                    aspect={aspect}
                    speed={i % 2 === 0 ? 44 : 62}
                    scaleFrom={1.14}
                    className="w-full border border-navy/12 shadow-xl shadow-navy/10"
                  />

                  {/* Editorial caption below the frame — zero dark scrim over image */}
                  <div className="mt-5 border-t border-navy/15 pt-4 transition-colors duration-300 group-hover:border-gold">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-steel">
                        {String(i + 1).padStart(2, "0")} · {project.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[0.68rem] uppercase tracking-[0.2em] text-navy/60 transition-colors group-hover:text-gold">
                        View
                        <ArrowUpRight width={14} height={14} />
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl leading-tight text-navy transition-colors group-hover:text-steel sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      {project.summary}
                    </p>
                  </div>
                </button>
              </article>
            </li>
          );
        })}
      </ul>

      {/* Clean Fullscreen Deep Navy Lightbox (zero cropping) */}
      {activeProject && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-navy-deep/96 p-5 text-ivory backdrop-blur-md sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-gold">
              {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
              {String(visible.length).padStart(2, "0")} · {activeProject.tag}
            </p>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery view"
              className="flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <CloseIcon width={22} height={22} />
            </button>
          </div>

          <div
            className="mx-auto my-4 grid w-full max-w-6xl flex-1 items-center gap-8 overflow-hidden lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative mx-auto h-[58vh] w-full overflow-hidden border border-ivory/15 bg-navy lg:col-span-7 lg:h-[70vh]">
              <Image
                src={resolveCover(activeProject.cover)}
                alt={activeProject.coverAlt}
                fill
                sizes="(min-width: 1024px) 58vw, 95vw"
                className="object-contain object-center"
              />
            </div>

            <div className="space-y-5 lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.26em] text-gold">
                {activeProject.category}
              </p>
              <h3 className="font-display text-3xl leading-tight text-ivory sm:text-5xl">
                {activeProject.title}
              </h3>
              <p className="text-sm leading-relaxed text-mist sm:text-base">
                {activeProject.summary}
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  onClick={() => setLightboxIndex(null)}
                  className="inline-flex min-h-11 items-center gap-3 bg-gold px-6 py-3 text-sm font-medium text-navy transition-colors hover:bg-gold-light"
                >
                  Request a Quotation
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </div>

          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 border-t border-ivory/15 pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex - 1 + visible.length) % visible.length)
              }
              className="min-h-11 border border-ivory/25 px-5 py-2 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % visible.length)}
              className="min-h-11 border border-ivory/25 px-5 py-2 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {visible.length === 0 && (
        <div className="border border-navy/15 bg-ivory-deep/60 p-10 text-center">
          <p className="font-display text-3xl text-navy">
            No photographs in this category yet.
          </p>
          <ButtonLink href="/contact" className="mt-6">
            Discuss Your Project
          </ButtonLink>
        </div>
      )}
    </div>
  );
}

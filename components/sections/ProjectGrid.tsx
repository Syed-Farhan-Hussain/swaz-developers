"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Project, ProjectCategory } from "@/lib/projects";
import { ParallaxFrame } from "@/components/ui/ParallaxFrame";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight, CloseIcon } from "@/components/ui/icons";

const categories: ("All" | ProjectCategory)[] = [
  "All",
  "Exterior",
  "Architectural Design",
  "Detailing",
];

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
          className="mb-12 flex flex-wrap gap-3 border-b border-navy/15 pb-6"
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

      <ul className="grid gap-8 md:grid-cols-12 md:gap-10">
        {visible.map((project, i) => {
          // Editorial asymmetric grid rhythm
          const layoutClass =
            visible.length >= 4
              ? i === 0
                ? "md:col-span-7"
                : i === 1
                  ? "md:col-span-5 md:mt-16"
                  : i === 2
                    ? "md:col-span-5"
                    : i === 3
                      ? "md:col-span-7 md:mt-12"
                      : "md:col-span-8 md:col-start-3"
              : i % 2 === 1
                ? "md:col-span-6 md:mt-14"
                : "md:col-span-6";

          const aspect =
            visible.length >= 4 && (i === 0 || i === 3 || i === 4)
              ? "aspect-[4/3]"
              : "aspect-[4/5]";

          const sizes =
            visible.length >= 4 && (i === 0 || i === 3 || i === 4)
              ? "(min-width: 768px) 60vw, 100vw"
              : "(min-width: 768px) 44vw, 100vw";

          return (
            <li key={project.slug} className={layoutClass}>
              <article className="group">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  aria-label={`Inspect ${project.title}`}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <ParallaxFrame
                    src={project.cover}
                    alt={project.coverAlt}
                    sizes={sizes}
                    aspect={aspect}
                    speed={i % 2 === 0 ? 24 : 36}
                    delay={(i % 2) * 100}
                    imageClass={project.imageClass}
                    className="shadow-xl shadow-navy/15"
                  >
                    {/* Gradient scrim */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95"
                    />
                    {/* Animated gold inner frame on hover */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-4 border border-gold/0 transition-colors duration-500 group-hover:border-gold/55"
                    />
                    {/* Top index & tag */}
                    <div className="absolute top-5 right-5 left-5 flex items-center justify-between gap-4">
                      <span className="border border-gold/45 bg-navy/80 px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-gold backdrop-blur-sm">
                        {project.tag}
                      </span>
                      <span className="text-xs font-medium tabular-nums text-ivory/80">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    {/* Bottom title & view prompt */}
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-ivory sm:p-8">
                      <div className="transition-transform duration-500 group-hover:-translate-y-1">
                        <h3 className="font-display text-2xl leading-tight sm:text-3xl lg:text-4xl">
                          {project.title}
                        </h3>
                        <p className="mt-2 max-w-md text-xs leading-relaxed text-ivory/80 sm:text-sm">
                          {project.summary}
                        </p>
                      </div>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ivory/30 bg-navy/60 text-gold backdrop-blur-sm transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-navy">
                        <ArrowUpRight width={20} height={20} />
                      </span>
                    </div>
                  </ParallaxFrame>
                </button>
              </article>
            </li>
          );
        })}
      </ul>

      {/* Fullscreen Deep Navy Lightbox */}
      {activeProject && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-navy/96 p-5 text-ivory backdrop-blur-md sm:p-8"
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
            <div className="relative mx-auto aspect-[4/5] max-h-[68vh] w-full max-w-2xl overflow-hidden border border-ivory/15 bg-navy-deep lg:col-span-7">
              <Image
                src={activeProject.cover}
                alt={activeProject.coverAlt}
                fill
                sizes="(min-width: 1024px) 55vw, 95vw"
                className={`object-cover object-center ${activeProject.imageClass ?? ""}`}
              />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.26em] text-gold">
                {activeProject.category}
              </p>
              <h3 className="font-display text-3xl leading-tight text-ivory sm:text-5xl">
                {activeProject.title}
              </h3>
              <p className="text-sm leading-relaxed text-mist sm:text-base">
                {activeProject.summary}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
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
          <p className="font-display text-3xl text-navy">No photographs in this category yet.</p>
          <ButtonLink href="/contact" className="mt-6">
            Discuss Your Project
          </ButtonLink>
        </div>
      )}
    </div>
  );
}

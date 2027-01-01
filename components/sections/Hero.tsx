"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site, whatsappLink } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "@/components/ui/icons";
import {
  Hero3DScene,
  type ClickableFloor,
  type FloorFocus,
  type SceneMode,
} from "./Hero3DScene";

const MODES: { id: SceneMode; label: string }[] = [
  { id: "night", label: "Night" },
  { id: "blueprint", label: "Blueprint" },
];

const FLOORS: { id: FloorFocus; label: string }[] = [
  { id: "all", label: "Overview" },
  { id: "ground", label: "Ground" },
  { id: "first", label: "First" },
  { id: "roof", label: "Roof" },
];

export function Hero() {
  const [mode, setMode] = useState<SceneMode>("night");
  const [floorFocus, setFloorFocus] = useState<FloorFocus>("all");
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const h = rect.height || window.innerHeight || 1;
      const p = Math.max(0, Math.min(1, -rect.top / h));
      scrollProgressRef.current = p;

      if (!reducedMotion && titleRef.current) {
        const lift = -p * 68;
        const opacity = Math.max(0.12, 1 - p * 1.15);
        titleRef.current.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0)`;
        titleRef.current.style.opacity = opacity.toFixed(3);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function handle3DFloorClick(floor: ClickableFloor) {
    setFloorFocus(floor);
  }

  const isInside = floorFocus !== "all";

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative -mt-20 flex min-h-[100svh] flex-col justify-between overflow-hidden bg-navy pt-24 text-ivory"
    >
      {/* Full-bleed interactive 25'x50' Three.js residence (Night mode by default) */}
      <Hero3DScene
        mode={mode}
        floorFocus={floorFocus}
        scrollProgressRef={scrollProgressRef}
        onFloorClick={handle3DFloorClick}
      />

      {/* Subtle peripheral vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-navy-deep/48"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-deep/55 via-transparent to-transparent"
      />

      {/* Top Editorial Bar: Clean Single-Row Controls on Desktop & Mobile */}
      <Container className="pointer-events-none relative z-10 flex flex-col gap-3 pt-3 sm:flex-row sm:items-center sm:justify-between sm:pt-4">
        <div className="hero-rise hero-rise-1 hidden items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.26em] text-ivory/80 sm:flex">
          <span aria-hidden className="inline-block h-px w-8 bg-gold" />
          <span>{site.serviceAreas.join(" · ")}</span>
        </div>

        <div className="hero-rise hero-rise-1 pointer-events-auto flex w-full items-center justify-between gap-1.5 sm:w-auto sm:justify-end sm:gap-2">
          <div
            role="tablist"
            aria-label="Inspect floor level"
            className="flex shrink-0 items-center border border-ivory/20 bg-navy-deep/80 backdrop-blur-md"
          >
            {FLOORS.map((f) => {
              const active = floorFocus === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFloorFocus(f.id)}
                  className={`px-2 py-1.5 text-[0.55rem] font-medium uppercase tracking-[0.12em] transition-colors sm:px-3 sm:py-2 sm:text-[0.62rem] sm:tracking-[0.2em] ${
                    active ? "bg-ivory text-navy" : "text-ivory/75 hover:text-gold"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div
            role="tablist"
            aria-label="Architectural 3D view mode"
            className="flex shrink-0 items-center border border-ivory/20 bg-navy-deep/80 backdrop-blur-md"
          >
            {MODES.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(m.id)}
                  className={`px-2 py-1.5 text-[0.55rem] font-medium uppercase tracking-[0.12em] transition-colors sm:px-3 sm:py-2 sm:text-[0.62rem] sm:tracking-[0.2em] ${
                    active ? "bg-gold text-navy" : "text-ivory/75 hover:text-gold"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>
      </Container>

      {/* Bottom Monumental Typography — Clean & Uncluttered */}
      <Container className="pointer-events-none relative z-10 mt-auto pb-8 pt-20 sm:pb-12">
        <div
          ref={titleRef}
          className="grid items-end gap-8 will-change-transform lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <p className="hero-rise hero-rise-1 text-[0.7rem] font-medium uppercase tracking-[0.3em] text-gold">
              Architecture · Construction · Interiors
            </p>
            <h1
              id="hero-title"
              className="mt-4 font-display text-[clamp(3.6rem,10.5vw,9.2rem)] leading-[0.88] font-medium tracking-tight text-ivory"
            >
              <span className="block overflow-hidden pb-1">
                <span className="hero-line hero-line-1">We Build</span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="hero-line hero-line-2">
                  Your <em className="font-normal text-gold">Dreams.</em>
                </span>
              </span>
            </h1>
          </div>

          <div className="hero-rise hero-rise-3 pointer-events-auto flex flex-col items-start gap-4 lg:col-span-4 lg:items-end lg:text-right">
            {isInside && (
              <button
                type="button"
                onClick={() => setFloorFocus("all")}
                className="border border-ivory/35 bg-navy-deep/75 px-3.5 py-2 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
              >
                ← Exit Interior
              </button>
            )}

            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/contact"
                data-cursor="ENQUIRE"
                className="group inline-flex items-center gap-3 border-b border-gold pb-1.5 text-xs font-medium uppercase tracking-[0.24em] text-gold transition-colors hover:border-ivory hover:text-ivory"
              >
                Request a Quotation
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium uppercase tracking-[0.24em] text-ivory/75 transition-colors hover:text-gold"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Minimalist Architectural Scroll Rail */}
      <div className="relative z-10 border-t border-ivory/15 bg-navy-deep/75 backdrop-blur-md">
        <Container className="flex items-center justify-between py-4 text-[0.65rem] font-medium uppercase tracking-[0.26em] text-mist">
          <span>SWAZ Developers</span>
          <a
            href="#about-intro"
            className="inline-flex items-center gap-3 text-ivory/85 transition-colors hover:text-gold"
          >
            <span>Scroll</span>
            <span aria-hidden className="relative h-5 w-px overflow-hidden bg-ivory/25">
              <span className="scroll-indicator-line absolute inset-0 bg-gold" />
            </span>
          </a>
        </Container>
      </div>
    </section>
  );
}

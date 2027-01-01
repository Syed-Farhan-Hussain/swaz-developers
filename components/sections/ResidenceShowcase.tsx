"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { residenceMonograph, type ResidenceChapter } from "@/lib/projects";
import { Container } from "@/components/ui/Container";
import { ScrollFrame } from "@/components/ui/ScrollFrame";
import { ArrowRight, CloseIcon } from "@/components/ui/icons";

/**
 * Sticky-scroll architectural monograph for the 4 views of the completed residence.
 * Desktop: pinned full-viewport stage where scroll progress continuously scrubs
 * clip-path transitions, scale settle, ghost numeral depth, and synchronized copy,
 * paired with subtle 2.5D pointer perspective tilt on the active architectural plate.
 */
export function ResidenceShowcase() {
  const chapters = residenceMonograph.chapters;
  const stageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lightboxChapter, setLightboxChapter] = useState<ResidenceChapter | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = stage.getBoundingClientRect();
      const scrollable = stage.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = -rect.top / scrollable;
      const p = Math.max(0, Math.min(1, raw));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
      }

      const idx = Math.min(chapters.length - 1, Math.floor(p * chapters.length));
      setActiveIndex(idx);
      setScrollProgress(p);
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
  }, [chapters.length]);

  useEffect(() => {
    if (!lightboxChapter) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxChapter(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxChapter]);

  function jumpToChapter(index: number) {
    const stage = stageRef.current;
    if (!stage) {
      setActiveIndex(index);
      return;
    }
    const scrollable = stage.offsetHeight - window.innerHeight;
    if (scrollable <= 0) {
      setActiveIndex(index);
      return;
    }
    const targetTop =
      window.scrollY +
      stage.getBoundingClientRect().top +
      (index / chapters.length) * scrollable +
      8;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  }

  function handleViewportMove(e: PointerEvent<HTMLDivElement>) {
    const el = tiltRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    const rotY = nx * 7;
    const rotX = ny * -6;
    el.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
  }

  function handleViewportLeave() {
    if (tiltRef.current) {
      tiltRef.current.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
    }
  }

  const active = chapters[activeIndex] ?? chapters[0];

  return (
    <section
      aria-labelledby="residence-monograph-title"
      className="relative bg-navy text-ivory"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-blueprint opacity-25"
      />

      {/* Desktop Pinned Sticky-Scroll Stage */}
      <div ref={stageRef} className="relative hidden lg:block lg:h-[340vh]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          {/* Monumental ghost chapter numeral drifting behind */}
          <span
            aria-hidden
            className="pointer-events-none absolute -right-8 bottom-4 select-none font-display text-[22rem] leading-none font-semibold text-ivory/[0.03] transition-transform duration-500"
            style={{
              transform: `translate3d(0, ${((0.5 - scrollProgress) * 60).toFixed(1)}px, 0)`,
            }}
          >
            {active.index}
          </span>

          <Container className="relative z-10 w-full">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Left: Editorial Narrative & Synchronized Chapter Index */}
              <div className="lg:col-span-5">
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.26em] text-gold">
                  <span aria-hidden className="inline-block h-px w-8 bg-gold" />
                  {residenceMonograph.eyebrow}
                </p>

                <h2
                  id="residence-monograph-title"
                  className="mt-5 font-display text-5xl leading-[0.96] font-medium text-ivory xl:text-6xl"
                >
                  {residenceMonograph.title}
                </h2>

                {/* Active Chapter Synchronized Copy + Continuous Gold Progress Rail */}
                <div className="relative mt-8 flex gap-6 border-t border-ivory/15 pt-7">
                  <div className="relative w-[2px] shrink-0 bg-ivory/15">
                    <div
                      ref={progressBarRef}
                      className="h-full w-full origin-top scale-y-0 bg-gold will-change-transform"
                    />
                  </div>

                  <div className="min-h-[11.5rem] flex-1">
                    <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
                      View {active.index} / 0{chapters.length} · {active.label}
                    </p>
                    <h3 className="mt-2 font-display text-3xl leading-tight text-ivory transition-all duration-500">
                      {active.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-mist">
                      {active.detail}
                    </p>
                    <p className="mt-4 text-[0.7rem] uppercase tracking-[0.22em] text-ivory/60">
                      {active.specs}
                    </p>
                  </div>
                </div>

                {/* Clickable Chapter Tabs */}
                <div className="mt-8 flex flex-wrap gap-2">
                  {chapters.map((ch, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => jumpToChapter(idx)}
                        className={`border px-3.5 py-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] transition-colors ${
                          isCurrent
                            ? "border-gold bg-gold text-navy"
                            : "border-ivory/20 text-ivory/75 hover:border-gold/60 hover:text-ivory"
                        }`}
                      >
                        {ch.index} · {ch.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8">
                  <Link
                    href="/projects"
                    data-cursor="EXPLORE"
                    className="group inline-flex items-center gap-3 border-b border-ivory/40 pb-1.5 text-xs font-medium uppercase tracking-[0.24em] text-ivory transition-colors hover:border-gold hover:text-gold"
                  >
                    Inspect full gallery
                    <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Right: Clean, Unobstructed Native-Ratio Architectural Viewport with 2.5D Tilt */}
              <div className="flex flex-col items-center lg:col-span-7">
                <div
                  onPointerMove={handleViewportMove}
                  onPointerLeave={handleViewportLeave}
                  className="relative flex h-[74vh] w-full items-center justify-center"
                >
                  <div
                    ref={tiltRef}
                    className="relative flex h-full w-full items-center justify-center transition-transform duration-300 ease-out will-change-transform"
                  >
                    {chapters.map((ch, idx) => {
                      const isCurrent = idx === activeIndex;
                      const segStart = idx / chapters.length;
                      const segLen = 1 / chapters.length;
                      const localP = Math.max(
                        0,
                        Math.min(1, (scrollProgress - segStart) / segLen),
                      );
                      const dynamicScale = isCurrent ? 1.08 - localP * 0.08 : 1.12;

                      const frameSizeClass =
                        ch.orientation === "portrait"
                          ? "h-full max-h-[72vh] aspect-[3/4]"
                          : "w-full max-w-[96%] aspect-[4/3]";

                      return (
                        <button
                          key={ch.id}
                          type="button"
                          data-cursor="VIEW"
                          onClick={() => setLightboxChapter(ch)}
                          aria-label={`Inspect ${ch.title} full screen`}
                          aria-hidden={!isCurrent}
                          tabIndex={isCurrent ? 0 : -1}
                          className={`group absolute flex items-center justify-center transition-all duration-700 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                            isCurrent
                              ? "pointer-events-auto opacity-100"
                              : "pointer-events-none opacity-0"
                          } ${frameSizeClass}`}
                          style={{
                            clipPath: isCurrent
                              ? "inset(0% 0% 0% 0%)"
                              : "inset(9% 0% 9% 0%)",
                          }}
                        >
                          <div className="relative h-full w-full overflow-hidden border border-ivory/15 bg-navy-deep shadow-2xl shadow-black/50">
                            <div
                              className="relative h-full w-full transition-transform duration-300 ease-out"
                              style={{ transform: `scale(${dynamicScale.toFixed(4)})` }}
                            >
                              <Image
                                src={ch.src}
                                alt={ch.alt}
                                fill
                                sizes="(min-width: 1024px) 52vw, 100vw"
                                className="object-cover object-center"
                              />
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Unobstructed Museum Caption Beneath Image */}
                <div className="mt-4 flex w-full max-w-xl items-center justify-between text-[0.68rem] uppercase tracking-[0.22em] text-mist">
                  <span>
                    {active.index} · {active.title}
                  </span>
                  <span className="text-gold">Click plate to enlarge</span>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </div>

      {/* Mobile & Tablet Clean Editorial Sequence (Native Aspect Ratios) */}
      <div className="relative py-20 lg:hidden">
        <Container>
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.26em] text-gold">
            <span aria-hidden className="inline-block h-px w-8 bg-gold" />
            {residenceMonograph.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-medium text-ivory sm:text-5xl">
            {residenceMonograph.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist sm:text-base">
            {residenceMonograph.subtitle}
          </p>

          <div className="mt-12 space-y-14">
            {chapters.map((ch) => (
              <figure key={ch.id} className="group">
                <button
                  type="button"
                  onClick={() => setLightboxChapter(ch)}
                  className="block w-full text-left"
                >
                  <ScrollFrame
                    src={ch.src}
                    alt={ch.alt}
                    sizes="100vw"
                    aspect={ch.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"}
                    speed={32}
                    className="w-full border border-ivory/15 shadow-xl shadow-black/35"
                  />
                </button>
                <figcaption className="mt-4 border-t border-ivory/15 pt-4">
                  <p className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-gold">
                    View {ch.index} · {ch.label}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl text-ivory">{ch.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{ch.detail}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </div>

      {/* Clean Fullscreen Lightbox */}
      {lightboxChapter && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxChapter.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-navy-deep/96 p-5 text-ivory backdrop-blur-md sm:p-8"
          onClick={() => setLightboxChapter(null)}
        >
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
              View {lightboxChapter.index} · {lightboxChapter.label}
            </p>
            <button
              type="button"
              onClick={() => setLightboxChapter(null)}
              aria-label="Close full-screen view"
              className="flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <CloseIcon width={22} height={22} />
            </button>
          </div>

          <div
            className="mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`relative w-full overflow-hidden border border-ivory/15 bg-navy ${
                lightboxChapter.orientation === "portrait"
                  ? "max-w-lg aspect-[3/4] max-h-[76vh]"
                  : "max-w-4xl aspect-[4/3] max-h-[76vh]"
              }`}
            >
              <Image
                src={lightboxChapter.src}
                alt={lightboxChapter.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>

          <div
            className="mx-auto w-full max-w-4xl border-t border-ivory/15 pt-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display text-2xl text-ivory">{lightboxChapter.title}</p>
            <p className="mt-1 text-xs text-mist">{lightboxChapter.detail}</p>
          </div>
        </div>
      )}
    </section>
  );
}

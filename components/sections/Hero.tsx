"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site, whatsappLink } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ArrowRight, WhatsAppIcon } from "@/components/ui/icons";

const heroSlides = [
  {
    src: "/images/projects/1.jpeg",
    alt: "Twilight residential elevation with stone cladding, dark vertical fins, and warm architectural lighting",
    caption: "Residential Exterior · Dusk Elevation",
    imageClass: "object-center",
  },
  {
    src: "/images/projects/5.jpeg",
    alt: "Contemporary three-storey architectural house exterior with warm linear lighting and glass balconies",
    caption: "Architectural Design · Contemporary Elevation",
    imageClass: "object-center scale-[1.52]",
  },
  {
    src: "/images/projects/3.jpeg",
    alt: "Night-time residential elevation with illuminated stone facade and warm porch lighting",
    caption: "Custom Construction · Night Elevation",
    imageClass: "object-center",
  },
] as const;

export function Hero() {
  const [active, setActive] = useState(0);
  const bgRef = useRef<HTMLDivElement>(null);

  // Subtle auto-advance that respects reduced motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, []);

  // Subtle vertical parallax on the hero backdrop
  useEffect(() => {
    const el = bgRef.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = Math.min(window.scrollY, window.innerHeight);
      const factor = window.innerWidth < 768 ? 0.14 : 0.28;
      el.style.transform = `translate3d(0, ${(y * factor).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      aria-labelledby="hero-title"
      className="relative -mt-20 flex min-h-[100svh] flex-col justify-between overflow-hidden bg-navy pt-20 text-ivory"
    >
      {/* Full-bleed cross-fading architectural photography with parallax */}
      <div
        ref={bgRef}
        aria-hidden
        className="pointer-events-none absolute -inset-y-12 inset-x-0 will-change-transform"
      >
        {heroSlides.map((slide, i) => {
          const isCurrent = i === active;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${
                isCurrent ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className={isCurrent ? "hero-ken-burns h-full w-full" : "h-full w-full"}>
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className={`object-cover ${slide.imageClass}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Deep Navy atmospheric veil + architectural grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/70 to-navy/45"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/60"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-blueprint opacity-40" />

      {/* Main editorial headline & CTAs */}
      <Container className="relative z-10 flex flex-1 flex-col justify-center py-16 sm:py-24">
        <div className="max-w-4xl">
          <div className="hero-rise hero-rise-1">
            <Eyebrow dark>
              Construction &amp; Architecture · {site.serviceAreas.join(" & ")}
            </Eyebrow>
          </div>

          <h1
            id="hero-title"
            className="mt-7 font-display text-[clamp(3.4rem,9.2vw,8.25rem)] leading-[0.92] font-medium tracking-tight text-ivory"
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

          <p className="hero-rise hero-rise-2 mt-7 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            {site.name} designs, builds and renovates distinctive residential homes across
            Islamabad and Rawalpindi — from your own architectural drawings or crafted with
            our architects.
          </p>

          <div className="hero-rise hero-rise-3 mt-10 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/contact" variant="gold">
              Request a Quotation
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </ButtonLink>
            <ButtonLink href={whatsappLink()} variant="outlineLight" external>
              <WhatsAppIcon />
              Chat on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </Container>

      {/* Bottom architectural control strip: reel switcher + scroll cue */}
      <div className="hero-rise hero-rise-4 relative z-10 border-t border-ivory/15 bg-navy/45 backdrop-blur-sm">
        <Container className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2" role="tablist" aria-label="Featured elevations">
              {heroSlides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Show elevation ${i + 1}: ${slide.caption}`}
                  onClick={() => setActive(i)}
                  className={`group flex items-center gap-2 px-2 py-1.5 text-xs font-medium tabular-nums transition-colors ${
                    i === active ? "text-gold" : "text-ivory/55 hover:text-ivory"
                  }`}
                >
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span
                    aria-hidden
                    className={`block h-[2px] transition-all duration-500 ${
                      i === active ? "w-8 bg-gold" : "w-3 bg-ivory/25 group-hover:bg-ivory/60"
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="hidden text-xs uppercase tracking-[0.22em] text-ivory/75 md:inline">
              {heroSlides[active].caption}
            </span>
          </div>

          <a
            href="#about-intro"
            className="hidden items-center gap-3 text-[0.7rem] uppercase tracking-[0.28em] text-ivory/75 transition-colors hover:text-gold sm:inline-flex"
          >
            <span>Scroll to explore</span>
            <span aria-hidden className="relative h-6 w-px overflow-hidden bg-ivory/25">
              <span className="scroll-indicator-line absolute inset-0 bg-gold" />
            </span>
          </a>
        </Container>
      </div>
    </section>
  );
}

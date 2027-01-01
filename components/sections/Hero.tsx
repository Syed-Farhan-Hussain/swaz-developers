"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { site, whatsappLink } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ArrowRight, WhatsAppIcon } from "@/components/ui/icons";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const primaryFrameRef = useRef<HTMLDivElement>(null);
  const primaryMediaRef = useRef<HTMLDivElement>(null);
  const secondaryFrameRef = useRef<HTMLDivElement>(null);

  // Genuine scroll-scrubbed hero choreography (0 -> 1 across first viewport)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const h = rect.height || window.innerHeight || 1;
      // 0 at top of page, 1 when hero has scrolled out
      const p = Math.max(0, Math.min(1, -rect.top / h));
      const isMobile = window.innerWidth < 1024;

      if (copyRef.current) {
        const copyY = p * (isMobile ? 24 : 56);
        const copyOpacity = Math.max(0.18, 1 - p * 0.85);
        copyRef.current.style.transform = `translate3d(0, ${copyY.toFixed(1)}px, 0)`;
        copyRef.current.style.opacity = copyOpacity.toFixed(3);
      }

      if (primaryFrameRef.current) {
        const frameY = -p * (isMobile ? 24 : 64);
        primaryFrameRef.current.style.transform = `translate3d(0, ${frameY.toFixed(1)}px, 0)`;
      }

      if (primaryMediaRef.current) {
        const scale = 1 + p * 0.12;
        primaryMediaRef.current.style.transform = `scale(${scale.toFixed(4)})`;
      }

      if (secondaryFrameRef.current) {
        const secY = -p * (isMobile ? 42 : 118);
        secondaryFrameRef.current.style.transform = `translate3d(0, ${secY.toFixed(1)}px, 0)`;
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

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative -mt-20 flex min-h-[100svh] flex-col justify-between overflow-hidden bg-navy pt-24 text-ivory"
    >
      {/* Subtle architectural coordinate grid & ambient steel glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-blueprint opacity-35"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-[36rem] w-[36rem] rounded-full bg-steel/25 blur-3xl"
      />

      <Container className="relative z-10 flex flex-1 items-center py-10 sm:py-14 lg:py-16">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Monumental Editorial Typography */}
          <div ref={copyRef} className="will-change-transform lg:col-span-6 xl:col-span-7">
            <div className="hero-rise hero-rise-1">
              <Eyebrow dark>
                Architecture &amp; Construction · {site.serviceAreas.join(" & ")}
              </Eyebrow>
            </div>

            <h1
              id="hero-title"
              className="mt-7 font-display text-[clamp(3.3rem,7.8vw,7.4rem)] leading-[0.9] font-medium tracking-tight text-ivory"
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

            <p className="hero-rise hero-rise-2 mt-7 max-w-lg text-base leading-relaxed text-mist sm:text-lg">
              {site.name} crafts bespoke residential homes, custom elevations, renovations,
              and interiors across Islamabad and Rawalpindi — from your drawings or designed
              from first principles with our architects.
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

            {/* Quiet architectural specification strip */}
            <div className="hero-rise hero-rise-4 mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-ivory/15 pt-6">
              <div>
                <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-gold">
                  Discipline
                </p>
                <p className="mt-1.5 text-xs text-ivory/85 sm:text-sm">
                  Design &amp; Build
                </p>
              </div>
              <div>
                <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-gold">
                  Focus
                </p>
                <p className="mt-1.5 text-xs text-ivory/85 sm:text-sm">
                  Residential Homes
                </p>
              </div>
              <div>
                <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-gold">
                  Region
                </p>
                <p className="mt-1.5 text-xs text-ivory/85 sm:text-sm">
                  ISB · RWP
                </p>
              </div>
            </div>
          </div>

          {/* Right: Clean, Unobstructed Portrait Architectural Composition */}
          <div className="relative lg:col-span-6 xl:col-span-5">
            <div className="relative mx-auto max-w-md pb-12 sm:pl-10 lg:max-w-none">
              {/* Architectural gold corner registration marks */}
              <div
                aria-hidden
                className="pointer-events-none absolute -top-3 -right-3 hidden h-10 w-10 border-t border-r border-gold/60 sm:block"
              />

              {/* Primary Portrait Plate (3:4 native ratio, zero dark scrim) */}
              <div
                ref={primaryFrameRef}
                className="hero-rise hero-rise-2 relative aspect-[3/4] w-full overflow-hidden border border-ivory/15 bg-navy-deep shadow-2xl shadow-black/40 will-change-transform"
              >
                <div
                  ref={primaryMediaRef}
                  className="relative h-full w-full will-change-transform"
                >
                  <Image
                    src="/images/projects/2.jpeg"
                    alt="Low-angle twilight view of a SWAZ Developers residence showing vertical architectural fins, stone cladding, and warm recessed lighting"
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 92vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Clean plate caption below primary frame */}
              <div className="mt-3 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.22em] text-mist">
                <span>Plate 01 · Twilight Facade</span>
                <span className="text-gold">3:4 Original</span>
              </div>

              {/* Secondary floating parallax plate (native 3:4 portrait) */}
              <div
                ref={secondaryFrameRef}
                className="hero-rise hero-rise-3 absolute bottom-0 left-0 hidden w-[42%] overflow-hidden border-2 border-navy bg-navy-deep shadow-2xl shadow-black/50 will-change-transform sm:block"
              >
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/images/projects/1.jpeg"
                    alt="Front twilight elevation and entrance approach of the completed residence"
                    fill
                    priority
                    sizes="18vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Editorial Control Bar */}
      <div className="relative z-10 border-t border-ivory/12 bg-navy-deep/60 backdrop-blur-sm">
        <Container className="flex items-center justify-between py-4">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.26em] text-mist">
            SWAZ Developers · Architectural Construction Studio
          </p>
          <a
            href="#about-intro"
            className="inline-flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.26em] text-ivory/80 transition-colors hover:text-gold"
          >
            <span>Scroll to explore</span>
            <span aria-hidden className="relative h-5 w-px overflow-hidden bg-ivory/25">
              <span className="scroll-indicator-line absolute inset-0 bg-gold" />
            </span>
          </a>
        </Container>
      </div>
    </section>
  );
}

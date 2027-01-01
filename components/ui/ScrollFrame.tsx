"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Genuine scroll-linked architectural image frame.
 * Continuously scrubs scale, vertical parallax travel, and optional aperture clip-path
 * based on the element's live viewport progress (0 -> 1).
 * Automatically falls back to a crisp static frame when prefers-reduced-motion is enabled.
 */
export function ScrollFrame({
  src,
  alt,
  sizes,
  aspect = "aspect-[3/4]",
  speed = 48,
  scaleFrom = 1.16,
  scaleTo = 1.0,
  aperture = true,
  priority = false,
  imageClass = "",
  className = "",
  children,
}: {
  src: string;
  alt: string;
  sizes: string;
  aspect?: string;
  /** Total parallax travel in px on desktop (automatically scaled down on mobile). */
  speed?: number;
  scaleFrom?: number;
  scaleTo?: number;
  /** Subtle scroll-scrubbed inset clip-path that opens to full frame as it enters center view. */
  aperture?: boolean;
  priority?: boolean;
  imageClass?: string;
  className?: string;
  children?: ReactNode;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      frame.style.clipPath = "inset(0% 0% 0% 0%)";
      media.style.transform = "translate3d(0, 0, 0) scale(1)";
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      // Progress 0 when top enters bottom of viewport, 1 when bottom leaves top of viewport
      const total = vh + rect.height;
      const raw = (vh - rect.top) / total;
      const p = Math.max(0, Math.min(1, raw));

      // Parallax centered around midpoint (-0.5 -> +0.5)
      const isMobile = window.innerWidth < 768;
      const travel = isMobile ? speed * 0.4 : speed;
      const y = (p - 0.5) * travel;

      // Continuous scale settle as frame travels into focus (0 -> 0.55)
      const focusP = Math.max(0, Math.min(1, p / 0.55));
      const scale = scaleFrom + (scaleTo - scaleFrom) * focusP;

      media.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;

      if (aperture) {
        // Opens smoothly from subtle 5% architectural inset to 0% by 32% progress
        const openP = Math.max(0, Math.min(1, p / 0.34));
        const eased = 1 - Math.pow(1 - openP, 3);
        const insetY = (1 - eased) * 5.5;
        const insetX = (1 - eased) * 2.5;
        frame.style.clipPath = `inset(${insetY.toFixed(2)}% ${insetX.toFixed(2)}% ${insetY.toFixed(2)}% ${insetX.toFixed(2)}%)`;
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
  }, [speed, scaleFrom, scaleTo, aperture]);

  return (
    <div
      ref={frameRef}
      className={`relative overflow-hidden bg-navy-deep ${aspect} ${className}`}
    >
      <div
        ref={mediaRef}
        className="absolute -inset-y-10 inset-x-0 will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04] ${imageClass}`}
        />
      </div>
      {children}
    </div>
  );
}

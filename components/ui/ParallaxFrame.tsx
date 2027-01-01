"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Cinematic architectural image frame with:
 * - Curtain clip-path reveal + inner scale-down on scroll entry
 * - Smooth GPU-accelerated vertical scroll parallax (auto-scaled on mobile)
 * - Respects prefers-reduced-motion
 */
export function ParallaxFrame({
  src,
  alt,
  sizes,
  aspect = "aspect-[4/5]",
  speed = 28,
  delay = 0,
  priority = false,
  imageClass = "",
  className = "",
  children,
}: {
  src: string;
  alt: string;
  sizes: string;
  aspect?: string;
  /** Maximum parallax travel in px on desktop (automatically halved on mobile). */
  speed?: number;
  delay?: number;
  priority?: boolean;
  imageClass?: string;
  className?: string;
  children?: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(priority);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (!priority) {
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      io.observe(el);
      return () => io.disconnect();
    }
  }, [priority]);

  useEffect(() => {
    const el = containerRef.current;
    const track = trackRef.current;
    if (!el || !track || speed === 0) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom < -100 || rect.top > vh + 100) return;

      // Normalized progress from -1 (below viewport) to 1 (above viewport)
      const center = rect.top + rect.height / 2;
      const progress = Math.max(-1, Math.min(1, (vh / 2 - center) / (vh / 2 + rect.height / 2)));
      const amplitude = window.innerWidth < 768 ? speed * 0.45 : speed;
      track.style.transform = `translate3d(0, ${(progress * amplitude).toFixed(2)}px, 0)`;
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
  }, [speed]);

  return (
    <div
      ref={containerRef}
      data-visible={visible}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`curtain-frame relative overflow-hidden bg-navy ${aspect} ${className}`}
    >
      <div
        ref={trackRef}
        className="absolute -inset-y-10 inset-x-0 will-change-transform"
      >
        <div className="curtain-media relative h-full w-full">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={`object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06] ${imageClass}`}
          />
        </div>
      </div>
      {children}
    </div>
  );
}

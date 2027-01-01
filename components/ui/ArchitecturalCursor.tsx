"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Refined desktop-only architectural cursor:
 * - Precision Champagne Gold center point + damped trailing ring
 * - Morphs into an editorial label pill on elements with [data-cursor="..."]
 * - Automatically disabled on touch devices, /admin routes, and prefers-reduced-motion
 */
export function ArchitecturalCursor() {
  const pathname = usePathname();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let visible = false;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        visible = true;
        setActive(true);
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>("[data-cursor]");
      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor || null);
        setHoveringInteractive(true);
      } else {
        setLabel(null);
        const interactive = target?.closest("a, button, input, select, textarea, [role='tab']");
        setHoveringInteractive(Boolean(interactive));
      }
    };

    const onLeave = () => {
      visible = false;
      setActive(false);
      setLabel(null);
      setHoveringInteractive(false);
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      {/* Precision gold center dot */}
      <div
        ref={dotRef}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-[70] hidden h-1.5 w-1.5 rounded-full bg-gold transition-opacity duration-200 lg:block ${
          active && !label ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Damped outer architectural ring / editorial label pill */}
      <div
        ref={ringRef}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-[69] hidden items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-300 ease-out lg:flex ${
          !active
            ? "h-8 w-8 border-transparent opacity-0"
            : label
              ? "h-16 w-16 border-gold bg-navy/90 text-gold shadow-lg shadow-navy/30 backdrop-blur-sm opacity-100"
              : hoveringInteractive
                ? "h-11 w-11 border-gold bg-gold/10 opacity-100"
                : "h-8 w-8 border-gold/55 bg-transparent opacity-85"
        }`}
      >
        {label && (
          <span className="text-[0.58rem] font-medium uppercase tracking-[0.22em] text-gold">
            {label}
          </span>
        )}
      </div>
    </>
  );
}

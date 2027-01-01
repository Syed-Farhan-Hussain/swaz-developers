"use client";

import { useEffect, useRef, useState } from "react";

/** Animated architectural hairline that draws from left to right when scrolled into view. */
export function HairlineDivider({
  tone = "gold",
  className = "",
}: {
  tone?: "gold" | "navy" | "ivory";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const color =
    tone === "gold"
      ? "bg-gold/60"
      : tone === "ivory"
        ? "bg-ivory/20"
        : "bg-navy/15";

  return (
    <div
      ref={ref}
      aria-hidden
      data-visible={visible}
      className={`hairline-draw h-px w-full ${color} ${className}`}
    />
  );
}

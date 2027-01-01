import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ light = false, onClick }: { light?: boolean; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${site.name} — Home`}
      className={`group flex items-center gap-3.5 ${light ? "text-ivory" : "text-navy"}`}
    >
      {/* Bespoke SWAZ Architectural Monogram Emblem */}
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center border transition-colors duration-300 ${
          light
            ? "border-gold/60 bg-navy-deep/80 group-hover:border-gold"
            : "border-navy/25 bg-navy text-ivory group-hover:border-gold"
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          className="h-7 w-7"
          fill="none"
          aria-hidden="true"
        >
          {/* Cantilevered architectural roof line */}
          <path
            d="M5 12L18 5L31 12"
            stroke="#C5A46D"
            strokeWidth="1.8"
            strokeLinecap="square"
          />
          {/* Sculptural SWAZ monolith pillars */}
          <path
            d="M9 30V15.5H15V30"
            stroke={light ? "#F4F2ED" : "#F4F2ED"}
            strokeWidth="1.6"
          />
          <path
            d="M21 30V13.5H27V30"
            stroke={light ? "#F4F2ED" : "#F4F2ED"}
            strokeWidth="1.6"
          />
          {/* Gold architectural horizon datum */}
          <line
            x1="5"
            y1="30"
            x2="31"
            y2="30"
            stroke="#C5A46D"
            strokeWidth="1.6"
          />
          {/* Central gold vertical accent */}
          <line
            x1="18"
            y1="10"
            x2="18"
            y2="30"
            stroke="#C5A46D"
            strokeWidth="1.2"
            strokeOpacity="0.85"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-display text-2xl font-semibold tracking-[0.14em] sm:text-[1.65rem]">
          {site.shortName}
        </span>
        <span
          className={`mt-1 text-[0.58rem] font-medium uppercase tracking-[0.38em] ${
            light ? "text-gold/90" : "text-steel"
          }`}
        >
          Developers
        </span>
      </span>
    </Link>
  );
}

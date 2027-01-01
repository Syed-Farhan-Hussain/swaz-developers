import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ light = false, onClick }: { light?: boolean; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${site.name} — Home`}
      className={`group flex items-baseline gap-2 ${light ? "text-ivory" : "text-navy"}`}
    >
      <span className="font-display text-3xl leading-none font-semibold tracking-[0.08em]">
        {site.shortName}
      </span>
      <span
        className={`text-[0.65rem] font-medium uppercase tracking-[0.35em] ${
          light ? "text-mist" : "text-slate"
        }`}
      >
        Developers
      </span>
    </Link>
  );
}

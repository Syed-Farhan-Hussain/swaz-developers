import { ArchitecturalDrawing } from "./ArchitecturalDrawing";

/**
 * Clearly labelled architectural placeholder frame used until real company
 * photography is supplied. Preserves final aspect ratios so swapping in
 * real images requires no layout changes.
 */
export function PlaceholderFrame({
  label = "Project photography coming soon",
  tag = "Architectural Study",
  aspect = "aspect-[4/5]",
  dark = true,
  className = "",
}: {
  label?: string;
  tag?: string;
  aspect?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden ${aspect} ${
        dark
          ? "bg-gradient-to-br from-navy via-navy to-steel text-ivory"
          : "bg-ivory-deep text-navy"
      } ${className}`}
    >
      <div
        aria-hidden
        className={`absolute inset-0 ${dark ? "bg-blueprint" : "bg-blueprint-light"}`}
      />
      <ArchitecturalDrawing
        className={`absolute inset-0 h-full w-full p-6 sm:p-10 ${
          dark ? "text-gold/55" : "text-navy/45"
        }`}
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-4 border ${
          dark ? "border-gold/25" : "border-navy/15"
        }`}
      />
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between gap-4">
        <span
          className={`text-[0.65rem] font-medium uppercase tracking-[0.26em] ${
            dark ? "text-gold" : "text-steel"
          }`}
        >
          {tag}
        </span>
        <span
          aria-hidden
          className={`h-px w-8 ${dark ? "bg-gold/50" : "bg-navy/30"}`}
        />
      </div>
      <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between gap-4">
        <p
          className={`text-xs tracking-wide ${
            dark ? "text-mist" : "text-slate"
          }`}
        >
          {label}
        </p>
      </div>
    </div>
  );
}

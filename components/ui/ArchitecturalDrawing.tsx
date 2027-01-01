import { useId } from "react";

/**
 * Abstract line elevation of a modern residence. Used as a neutral visual
 * until real project photography is supplied — it is not a depiction of
 * any specific completed project.
 */
export function ArchitecturalDrawing({ className = "" }: { className?: string }) {
  const gridId = useId();

  return (
    <svg
      viewBox="0 0 480 560"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      className={className}
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0v24" strokeOpacity={0.12} />
        </pattern>
      </defs>
      <rect width="480" height="560" fill={`url(#${gridId})`} stroke="none" />

      {/* Dimension lines */}
      <g strokeOpacity={0.45}>
        <path d="M70 100h360M70 94v12M430 94v12M250 96v8" />
        <path d="M36 140v330M30 140h12M30 470h12M30 250h12" />
      </g>

      {/* Ground & plinth */}
      <path d="M16 478h448" strokeWidth={1.25} />
      <path d="M56 470h368v8H56z" />

      {/* Lower volume */}
      <path d="M70 250h240v220H70z" strokeWidth={1.25} />
      {/* Entrance */}
      <path d="M104 360h48v110h-48zM140 412v8" />
      <path d="M92 352h72" strokeOpacity={0.6} />
      {/* Large glazing */}
      <path d="M186 296h104v174H186zM238 296v174M186 383h104" strokeOpacity={0.8} />
      {/* Vertical fins */}
      <path d="M84 266v80M92 266v80M100 266v80M108 266v80M116 266v80M124 266v80" strokeOpacity={0.4} />

      {/* Upper cantilevered volume */}
      <path d="M150 150h270v100H150z" strokeWidth={1.25} />
      <path d="M140 140h292" strokeWidth={1.5} />
      {/* Ribbon window */}
      <path d="M176 172h214v52H176zM229 172v52M282 172v52M336 172v52" strokeOpacity={0.8} />

      {/* Supporting column & terrace */}
      <path d="M404 250v220" strokeWidth={1.25} />
      <path d="M310 300h94M310 306h94" strokeOpacity={0.5} />
      <path d="M318 306v-28M334 306v-28M350 306v-28M366 306v-28M382 306v-28M398 306v-28M310 278h94" strokeOpacity={0.35} />

      {/* Landscaping */}
      <circle cx="446" cy="432" r="26" strokeOpacity={0.4} />
      <path d="M446 458v20" strokeOpacity={0.4} />
      <path d="M24 470c10-14 22-14 30 0" strokeOpacity={0.4} />
    </svg>
  );
}

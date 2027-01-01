"use client";

import { useEffect, useState } from "react";
import { CloseIcon } from "@/components/ui/icons";
import type { FloorFocus } from "./Hero3DScene";

export type PlanFloor = Exclude<FloorFocus, "all">;

const PDF_URL = "/images/projects/25X50%201%20BED%20FLOOR%20PLAN%20(2)-3.pdf";

const FLOOR_META: Record<
  PlanFloor,
  {
    title: string;
    subtitle: string;
    pdfPage: number;
    dimensions: string;
    rooms: { name: string; size: string }[];
  }
> = {
  ground: {
    title: "Ground Floor Plan",
    subtitle: "25'-0\" × 50'-0\" · Scale 1\" = 8'",
    pdfPage: 1,
    dimensions: "Covered 25'×40' · 5' Front Open · 5' Backyard",
    rooms: [
      { name: "Car Porch", size: "12'-0\" × 15'-9\"" },
      { name: "Drawing Room", size: "11'-6\" × 10'-9\"" },
      { name: "Lounge / Dining", size: "23'-6\" × 12'-0\"" },
      { name: "Ground Bedroom", size: "11'-9\" × 15'-0\"" },
      { name: "Kitchen", size: "6'-0\" × 15'-0\"" },
      { name: "Attached Bath", size: "5'-0\" × 9'-0\"" },
      { name: "Powder / Bath", size: "5'-0\" × 6'-0\"" },
      { name: "Backyard", size: "5'-0\" Wide" },
    ],
  },
  first: {
    title: "First Floor Plan",
    subtitle: "25'-0\" × 40'-0\" · Scale 1\" = 8'",
    pdfPage: 2,
    dimensions: "3 Bedrooms · Central Living · Front & Rear 2'-6\" Shades",
    rooms: [
      { name: "Front Bedroom", size: "11'-0\" × 10'-4½\"" },
      { name: "Rear Bedroom (Left)", size: "12'-1½\" × 10'-1½\"" },
      { name: "Rear Bedroom (Right)", size: "11'-0\" × 13'-0\"" },
      { name: "Living Hall", size: "23'-6\" × 12'-0\"" },
      { name: "Kitchen", size: "6'-10½\" × 10'-4½\"" },
      { name: "Front Bath + Dress", size: "4'-10½\" × 6'-0\"" },
      { name: "Rear Bath (Left)", size: "7'-0\" × 4'-6\"" },
      { name: "Rear Bath (Right)", size: "6'-6\" × 4'-6\"" },
    ],
  },
  roof: {
    title: "Top Roof Plan",
    subtitle: "25'-0\" × 45'-0\" · Scale 1/8\" = 1'-0\"",
    pdfPage: 3,
    dimensions: "Left-Aligned Mumty & Room · Open Sloped Terrace · O.H.W.T.",
    rooms: [
      { name: "Mumty (Stair Tower)", size: "11'-0\" × 10'-10½\"" },
      { name: "Rooftop Room", size: "11'-0\" × 10'-6\"" },
      { name: "Rooftop Bath", size: "7'-0\" × 4'-6\"" },
      { name: "Overhead Water Tank", size: "6' × 5' × 5'" },
      { name: "Front Open Terrace", size: "14'-4½\" Deep" },
      { name: "Side Shade", size: "1'-6\" Wide" },
    ],
  },
};

export function FloorPlanDrawer({
  floor,
  onSelectFloor,
  onClose,
}: {
  floor: PlanFloor | null;
  onSelectFloor: (f: PlanFloor) => void;
  onClose: () => void;
}) {
  const [viewMode, setViewMode] = useState<"blueprint" | "pdf">("blueprint");

  useEffect(() => {
    if (!floor) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [floor, onClose]);

  if (!floor) return null;

  const meta = FLOOR_META[floor];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={meta.title}
      className="fixed inset-0 z-50 flex items-center justify-end bg-navy-deep/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-3xl flex-col border-l border-gold/30 bg-navy text-ivory shadow-2xl"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/15 px-6 py-5">
          <div>
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.26em] text-gold">
              25&apos;×50&apos; Architectural Inner Map · {meta.subtitle}
            </p>
            <h2 className="mt-1 font-display text-3xl text-ivory">{meta.title}</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close floor plan"
            className="flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <CloseIcon width={20} height={20} />
          </button>
        </div>

        {/* Floor switcher + Blueprint/PDF toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/10 bg-navy-deep/60 px-6 py-3">
          <div className="flex items-center gap-1.5">
            {(["ground", "first", "roof"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => onSelectFloor(f)}
                className={`border px-3 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] transition-colors ${
                  floor === f
                    ? "border-gold bg-gold text-navy"
                    : "border-ivory/20 text-ivory/75 hover:border-gold/60 hover:text-ivory"
                }`}
              >
                {f === "ground" ? "Ground Floor" : f === "first" ? "First Floor" : "Top Roof"}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode("blueprint")}
              className={`border px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.2em] ${
                viewMode === "blueprint"
                  ? "border-ivory bg-ivory text-navy"
                  : "border-ivory/20 text-ivory/70 hover:text-ivory"
              }`}
            >
              Blueprint
            </button>
            <button
              type="button"
              onClick={() => setViewMode("pdf")}
              className={`border px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.2em] ${
                viewMode === "pdf"
                  ? "border-ivory bg-ivory text-navy"
                  : "border-ivory/20 text-ivory/70 hover:text-ivory"
              }`}
            >
              Original PDF
            </button>
            <a
              href={`${PDF_URL}#page=${meta.pdfPage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gold/50 px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-navy"
            >
              Open PDF ↗
            </a>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {viewMode === "pdf" ? (
            <div className="h-[72vh] w-full border border-ivory/15 bg-white">
              <iframe
                key={meta.pdfPage}
                src={`${PDF_URL}#page=${meta.pdfPage}&view=FitH`}
                title={`${meta.title} CAD PDF`}
                className="h-full w-full"
              />
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-12 md:items-start">
              {/* Architectural Scale Blueprint SVG matching exact PDF layout */}
              <div className="border border-gold/30 bg-navy-deep p-4 md:col-span-7">
                <FloorBlueprintSVG floor={floor} />
              </div>

              {/* Measured Room Schedule */}
              <div className="md:col-span-5">
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-gold">
                  Measured Schedule
                </p>
                <p className="mt-1.5 text-xs text-mist">{meta.dimensions}</p>

                <ul className="mt-5 divide-y divide-ivory/12 border-t border-b border-ivory/12">
                  {meta.rooms.map((r) => (
                    <li
                      key={r.name}
                      className="flex items-baseline justify-between gap-4 py-2.5 text-xs"
                    >
                      <span className="text-ivory/90">{r.name}</span>
                      <span className="font-mono text-[0.72rem] text-gold">
                        {r.size}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-[0.7rem] leading-relaxed text-mist">
                  Exact dimensions from SWAZ Developers&apos; 25&apos;×50&apos; architectural
                  working drawings. Switch to{" "}
                  <button
                    type="button"
                    onClick={() => setViewMode("pdf")}
                    className="text-gold underline"
                  >
                    Original PDF
                  </button>{" "}
                  for full CAD annotations.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Clean architectural blueprint SVG drawn to the exact 25'x50' proportions
 * of the 3-page CAD PDF (viewBox 0 0 250 500 -> 10 units = 1 ft).
 */
function FloorBlueprintSVG({ floor }: { floor: PlanFloor }) {
  const stroke = "#c5a46d";
  const thin = "rgba(197, 164, 109, 0.45)";
  const fillRoom = "rgba(41, 73, 109, 0.25)";
  const fillAccent = "rgba(197, 164, 109, 0.12)";

  return (
    <svg
      viewBox="0 0 280 540"
      className="mx-auto max-h-[66vh] w-full"
      role="img"
      aria-label={`${floor} floor blueprint`}
    >
      {/* Outer plot dimension labels */}
      <text x="140" y="14" textAnchor="middle" fill="#c5a46d" fontSize="9" letterSpacing="1.5">
        25&apos;-0&quot;
      </text>
      <text
        x="11"
        y="270"
        textAnchor="middle"
        fill="#c5a46d"
        fontSize="9"
        letterSpacing="1.5"
        transform="rotate(-90 11 270)"
      >
        50&apos;-0&quot;
      </text>

      <g transform="translate(22, 22)">
        {/* Outer Plot Boundary (250 x 500) */}
        <rect x="0" y="0" width="240" height="490" fill="none" stroke={stroke} strokeWidth="1.6" />

        {floor === "ground" && (
          <>
            {/* Backyard 5' */}
            <rect x="0" y="0" width="240" height="48" fill="none" stroke={thin} strokeDasharray="3 3" />
            <text x="120" y="28" textAnchor="middle" fill="#b8c3d1" fontSize="8">
              BACKYARD 5&apos; WIDE
            </text>

            {/* Kitchen 6'x15' */}
            <rect x="0" y="48" width="58" height="148" fill={fillRoom} stroke={stroke} strokeWidth="1.2" />
            <text x="29" y="118" textAnchor="middle" fill="#f4f2ed" fontSize="8">KITCHEN</text>
            <text x="29" y="130" textAnchor="middle" fill="#c5a46d" fontSize="7">6&apos;×15&apos;</text>

            {/* Ground Bed 11'9"x15' */}
            <rect x="58" y="48" width="124" height="148" fill={fillAccent} stroke={stroke} strokeWidth="1.2" />
            <text x="120" y="118" textAnchor="middle" fill="#f4f2ed" fontSize="9">BEDROOM</text>
            <text x="120" y="131" textAnchor="middle" fill="#c5a46d" fontSize="7.5">11&apos;-9&quot;×15&apos;-0&quot;</text>

            {/* 2 Baths (right rear) */}
            <rect x="182" y="48" width="58" height="88" fill={fillRoom} stroke={stroke} strokeWidth="1.2" />
            <text x="211" y="88" textAnchor="middle" fill="#f4f2ed" fontSize="7.5">BATH</text>
            <text x="211" y="99" textAnchor="middle" fill="#c5a46d" fontSize="6.5">5&apos;×9&apos;</text>

            <rect x="182" y="136" width="58" height="60" fill={fillRoom} stroke={stroke} strokeWidth="1.2" />
            <text x="211" y="164" textAnchor="middle" fill="#f4f2ed" fontSize="7.5">BATH</text>
            <text x="211" y="175" textAnchor="middle" fill="#c5a46d" fontSize="6.5">5&apos;×6&apos;</text>

            {/* Lounge / Dining 23'6"x12' + Stairs */}
            <rect x="0" y="196" width="240" height="118" fill={fillRoom} stroke={stroke} strokeWidth="1.2" />
            {/* Staircase treads on left */}
            <rect x="0" y="196" width="54" height="118" fill="none" stroke={thin} />
            {Array.from({ length: 10 }).map((_, i) => (
              <line key={i} x1="0" y1={206 + i * 10} x2="54" y2={206 + i * 10} stroke={thin} strokeWidth="0.7" />
            ))}
            <text x="27" y="305" textAnchor="middle" fill="#c5a46d" fontSize="7">STAIRS UP</text>
            <text x="145" y="252" textAnchor="middle" fill="#f4f2ed" fontSize="9.5">LOUNGE / DINING</text>
            <text x="145" y="265" textAnchor="middle" fill="#c5a46d" fontSize="7.5">23&apos;-6&quot;×12&apos;-0&quot;</text>

            {/* Car Porch 12'x15'9" */}
            <rect x="0" y="314" width="118" height="128" fill="none" stroke={stroke} strokeWidth="1.2" />
            <text x="59" y="376" textAnchor="middle" fill="#f4f2ed" fontSize="9">CAR PORCH</text>
            <text x="59" y="389" textAnchor="middle" fill="#c5a46d" fontSize="7.5">12&apos;-0&quot;×15&apos;-9&quot;</text>

            {/* Drawing Room 11'6"x10'9" */}
            <rect x="118" y="314" width="122" height="128" fill={fillAccent} stroke={stroke} strokeWidth="1.2" />
            <text x="179" y="376" textAnchor="middle" fill="#f4f2ed" fontSize="9">DRAWING</text>
            <text x="179" y="389" textAnchor="middle" fill="#c5a46d" fontSize="7.5">11&apos;-6&quot;×10&apos;-9&quot;</text>

            {/* Front 5' Open + Main Gate */}
            <rect x="0" y="442" width="240" height="48" fill="none" stroke={thin} strokeDasharray="3 3" />
            <text x="120" y="468" textAnchor="middle" fill="#b8c3d1" fontSize="8">
              FRONT OPEN 5&apos;-0&quot; · MAIN GATE
            </text>
          </>
        )}

        {floor === "first" && (
          <>
            {/* Rear Shade */}
            <rect x="0" y="0" width="240" height="28" fill="none" stroke={thin} strokeDasharray="3 3" />
            <text x="120" y="17" textAnchor="middle" fill="#b8c3d1" fontSize="7.5">SHADE 2&apos;-6&quot; WIDE</text>

            {/* Rear Baths */}
            <rect x="0" y="28" width="90" height="52" fill={fillRoom} stroke={stroke} strokeWidth="1.2" />
            <text x="45" y="54" textAnchor="middle" fill="#f4f2ed" fontSize="7.5">BATH 7&apos;×4&apos;-6&quot;</text>
            <rect x="150" y="28" width="90" height="52" fill={fillRoom} stroke={stroke} strokeWidth="1.2" />
            <text x="195" y="54" textAnchor="middle" fill="#f4f2ed" fontSize="7.5">BATH 6&apos;-6&quot;×4&apos;-6&quot;</text>

            {/* 2 Rear Bedrooms */}
            <rect x="0" y="80" width="122" height="122" fill={fillAccent} stroke={stroke} strokeWidth="1.2" />
            <text x="61" y="138" textAnchor="middle" fill="#f4f2ed" fontSize="9">BEDROOM</text>
            <text x="61" y="151" textAnchor="middle" fill="#c5a46d" fontSize="7">12&apos;-1½&quot;×10&apos;-1½&quot;</text>

            <rect x="122" y="80" width="118" height="122" fill={fillAccent} stroke={stroke} strokeWidth="1.2" />
            <text x="181" y="138" textAnchor="middle" fill="#f4f2ed" fontSize="9">BEDROOM</text>
            <text x="181" y="151" textAnchor="middle" fill="#c5a46d" fontSize="7">11&apos;-0&quot;×13&apos;-0&quot;</text>

            {/* Living 23'6"x12' + Stairs */}
            <rect x="0" y="202" width="240" height="124" fill={fillRoom} stroke={stroke} strokeWidth="1.2" />
            <rect x="0" y="202" width="54" height="124" fill="none" stroke={thin} />
            {Array.from({ length: 10 }).map((_, i) => (
              <line key={i} x1="0" y1={212 + i * 10} x2="54" y2={212 + i * 10} stroke={thin} strokeWidth="0.7" />
            ))}
            <text x="145" y="260" textAnchor="middle" fill="#f4f2ed" fontSize="9.5">LIVING HALL</text>
            <text x="145" y="273" textAnchor="middle" fill="#c5a46d" fontSize="7.5">23&apos;-6&quot;×12&apos;-0&quot;</text>

            {/* Front Kitchen + Dress/Bath + Front Bed */}
            <rect x="0" y="326" width="70" height="122" fill={fillRoom} stroke={stroke} strokeWidth="1.2" />
            <text x="35" y="384" textAnchor="middle" fill="#f4f2ed" fontSize="8">KITCHEN</text>
            <text x="35" y="396" textAnchor="middle" fill="#c5a46d" fontSize="6.5">6&apos;-10½&quot;×10&apos;-4½&quot;</text>

            <rect x="70" y="326" width="52" height="46" fill={fillRoom} stroke={stroke} strokeWidth="1.2" />
            <text x="96" y="352" textAnchor="middle" fill="#f4f2ed" fontSize="7">DRESS</text>
            <rect x="70" y="372" width="52" height="76" fill={fillRoom} stroke={stroke} strokeWidth="1.2" />
            <text x="96" y="408" textAnchor="middle" fill="#f4f2ed" fontSize="7">BATH</text>
            <text x="96" y="419" textAnchor="middle" fill="#c5a46d" fontSize="6">4&apos;-10&quot;×6&apos;</text>

            <rect x="122" y="326" width="118" height="122" fill={fillAccent} stroke={stroke} strokeWidth="1.2" />
            <text x="181" y="384" textAnchor="middle" fill="#f4f2ed" fontSize="9">FRONT BED</text>
            <text x="181" y="397" textAnchor="middle" fill="#c5a46d" fontSize="7">11&apos;-0&quot;×10&apos;-4½&quot;</text>

            {/* Front Balcony Shade */}
            <rect x="0" y="448" width="240" height="42" fill="none" stroke={thin} strokeDasharray="3 3" />
            <text x="120" y="472" textAnchor="middle" fill="#b8c3d1" fontSize="8">
              FRONT BALCONY &amp; SHADE 2&apos;-6&quot;
            </text>
          </>
        )}

        {floor === "roof" && (
          <>
            {/* Bath 7'x4'6" */}
            <rect x="0" y="24" width="84" height="52" fill={fillRoom} stroke={stroke} strokeWidth="1.2" />
            <text x="42" y="52" textAnchor="middle" fill="#f4f2ed" fontSize="7.5">BATH 7&apos;×4&apos;-6&quot;</text>

            {/* Overhead Water Tank (rear right) */}
            <rect x="160" y="30" width="62" height="54" fill={fillRoom} stroke={stroke} strokeWidth="1.2" />
            <text x="191" y="55" textAnchor="middle" fill="#f4f2ed" fontSize="7.5">O.H.W.T.</text>
            <text x="191" y="67" textAnchor="middle" fill="#c5a46d" fontSize="6.5">6&apos;×5&apos;×5&apos;</text>

            {/* Rooftop Room 11'x10'6" */}
            <rect x="0" y="76" width="116" height="118" fill={fillAccent} stroke={stroke} strokeWidth="1.2" />
            <text x="58" y="132" textAnchor="middle" fill="#f4f2ed" fontSize="9">ROOM</text>
            <text x="58" y="145" textAnchor="middle" fill="#c5a46d" fontSize="7.5">11&apos;-0&quot;×10&apos;-6&quot;</text>

            {/* Mumty 11'x10'10.5" */}
            <rect x="0" y="194" width="116" height="122" fill={fillRoom} stroke={stroke} strokeWidth="1.2" />
            <text x="58" y="252" textAnchor="middle" fill="#f4f2ed" fontSize="9">MUMTY</text>
            <text x="58" y="265" textAnchor="middle" fill="#c5a46d" fontSize="7.5">11&apos;-0&quot;×10&apos;-10½&quot;</text>

            {/* Open Sloped Roof Terrace */}
            <text x="178" y="250" textAnchor="middle" fill="#b8c3d1" fontSize="9">OPEN ROOF</text>
            <text x="178" y="264" textAnchor="middle" fill="#c5a46d" fontSize="7.5">TERRACE + PARAPET GRILLS</text>

            <text x="120" y="405" textAnchor="middle" fill="#b8c3d1" fontSize="8.5">
              FRONT TERRACE (14&apos;-4½&quot; DEEP)
            </text>
          </>
        )}
      </g>
    </svg>
  );
}

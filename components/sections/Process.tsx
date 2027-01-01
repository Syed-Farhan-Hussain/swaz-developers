"use client";

import { useState } from "react";
import { processSteps } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { HairlineDivider } from "@/components/ui/HairlineDivider";

export function Process({ index = "05" }: { index?: string }) {
  const [active, setActive] = useState(0);
  const current = processSteps[active] ?? processSteps[0];

  return (
    <Section tone="ivory" labelledBy="process-title" className="py-24 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.26em] text-steel">
            <span aria-hidden className="inline-block h-px w-8 bg-gold" />
            {index ? `${index} · ` : ""}Working Sequence
          </p>
          <h2
            id="process-title"
            className="mt-5 font-display text-4xl leading-[0.98] font-medium text-navy sm:text-5xl lg:text-6xl"
          >
            From blueprint to handover.
          </h2>
        </Reveal>
        <Reveal delay={80} className="lg:col-span-5">
          <p className="text-sm leading-relaxed text-slate sm:text-base">
            Five disciplined stages — select any phase below to see how we move from initial
            consultation to final keys.
          </p>
        </Reveal>
      </div>

      <HairlineDivider tone="gold" className="my-12" />

      {/* Interactive Architectural Stage Selector */}
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <ol className="border-t border-navy/15 lg:col-span-7">
          {processSteps.map((step, i) => {
            const isSelected = i === active;
            return (
              <li key={step.title} className="border-b border-navy/15">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`flex w-full items-baseline justify-between gap-6 py-6 text-left transition-all duration-300 ${
                    isSelected ? "lg:pl-4" : "opacity-65 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-baseline gap-6">
                    <span
                      className={`font-display text-2xl tabular-nums transition-colors sm:text-3xl ${
                        isSelected ? "text-gold" : "text-slate"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-display text-2xl leading-tight sm:text-3xl ${
                        isSelected ? "text-navy" : "text-graphite"
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                  <span
                    aria-hidden
                    className={`h-px transition-all duration-500 ${
                      isSelected ? "w-10 bg-gold" : "w-4 bg-navy/20"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ol>

        {/* Active Stage Architectural Detail Card */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="border border-navy/15 bg-navy p-8 text-ivory shadow-2xl shadow-navy/15 sm:p-10">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-gold">
              Stage {String(active + 1).padStart(2, "0")} / 0{processSteps.length}
            </p>
            <p className="mt-4 font-display text-6xl leading-none text-gold/25">
              {String(active + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-4 font-display text-3xl leading-tight text-ivory sm:text-4xl">
              {current.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-mist sm:text-base">
              {current.text}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

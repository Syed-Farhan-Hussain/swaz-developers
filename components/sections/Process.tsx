import { processSteps } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Process({ index = "05" }: { index?: string }) {
  return (
    <Section tone="ivory" labelledBy="process-title">
      <Reveal>
        <SectionHeading
          id="process-title"
          index={index}
          eyebrow="Working Process"
          title="From blueprint to handover."
          intro="Five clear stages, with you involved in every decision."
        />
      </Reveal>

      <div className="relative mt-16">
        {/* Horizontal architectural rule on desktop */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-3 right-0 left-0 hidden h-px bg-navy/15 lg:block"
        />
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {processSteps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 75} className="relative pt-8 lg:pt-10">
                <span
                  aria-hidden
                  className="absolute top-0 left-0 flex h-6 w-6 items-center justify-center border border-gold bg-ivory"
                >
                  <span className="h-1.5 w-1.5 bg-navy" />
                </span>
                <span className="font-display text-4xl text-gold sm:text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-medium text-navy">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

import { whyChooseUs } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChooseUs({ index = "04" }: { index?: string }) {
  return (
    <Section tone="navy" labelledBy="why-title" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-blueprint opacity-70" />
      <div className="relative">
        <Reveal>
          <SectionHeading
            id="why-title"
            index={index}
            eyebrow="Why Choose SWAZ"
            title="Built on clarity, care and accountability."
            dark
          />
        </Reveal>
        <ul className="mt-16 grid border-t border-l border-ivory/15 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => (
            <li
              key={item.title}
              className="border-r border-b border-ivory/15 transition-colors duration-300 hover:bg-steel/30"
            >
              <Reveal delay={(i % 3) * 80} className="h-full p-8 sm:p-10">
                <span className="text-xs font-medium tabular-nums text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-display text-2xl text-ivory sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-mist sm:text-base">
                  {item.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

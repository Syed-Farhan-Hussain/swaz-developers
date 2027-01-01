import { whyChooseUs } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { HairlineDivider } from "@/components/ui/HairlineDivider";

export function WhyChooseUs({ index = "04" }: { index?: string }) {
  return (
    <Section tone="navy" labelledBy="why-title" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-blueprint opacity-30" />

      <div className="relative grid gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Sticky left editorial title */}
        <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.26em] text-gold">
            <span aria-hidden className="inline-block h-px w-8 bg-gold" />
            {index ? `${index} · ` : ""}Studio Principles
          </p>
          <h2
            id="why-title"
            className="mt-5 font-display text-4xl leading-[0.98] font-medium text-ivory sm:text-5xl"
          >
            Built on clarity, care &amp; accountability.
          </h2>
          <HairlineDivider tone="gold" className="my-8 max-w-[9rem]" />
          <p className="text-sm leading-relaxed text-mist sm:text-base">
            Every residence is managed with direct engineering oversight, transparent
            specifications, and disciplined finishing standards.
          </p>
        </Reveal>

        {/* Asymmetrical typographic ledger — replaces generic 3x2 card grid */}
        <ol className="border-t border-ivory/15 lg:col-span-8">
          {whyChooseUs.map((item, i) => (
            <li
              key={item.title}
              className="group border-b border-ivory/15 transition-colors duration-500 hover:bg-steel/20"
            >
              <Reveal
                delay={(i % 3) * 60}
                className="grid gap-4 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-4 sm:py-10"
              >
                <span className="font-display text-3xl text-gold/80 transition-colors group-hover:text-gold sm:col-span-2 sm:text-4xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl leading-tight text-ivory transition-transform duration-300 group-hover:translate-x-1 sm:col-span-4 sm:text-3xl">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-mist sm:col-span-6 sm:text-base">
                  {item.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

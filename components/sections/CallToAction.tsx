import { site, whatsappLink } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { HairlineDivider } from "@/components/ui/HairlineDivider";
import { ArrowRight, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

export function CallToAction() {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative overflow-hidden bg-navy text-ivory"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-blueprint opacity-45"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-steel/30 blur-3xl"
      />

      <Container className="relative py-24 sm:py-32">
        <Reveal className="border border-ivory/15 bg-navy-deep/65 p-8 sm:p-14 lg:p-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow dark>Commission a Residence</Eyebrow>
              <h2
                id="cta-title"
                className="mt-6 font-display text-4xl leading-[1.01] font-medium tracking-tight text-balance text-ivory sm:text-5xl lg:text-6xl"
              >
                Planning to build or renovate in Islamabad or Rawalpindi?
              </h2>
              <HairlineDivider tone="gold" className="mt-8 max-w-[10rem]" />
            </div>
            <div className="flex flex-col gap-4 lg:col-span-4">
              <p className="text-sm leading-relaxed text-mist sm:text-base">
                Share your plot details and requirements. We will discuss your project and
                prepare a clear, itemised quotation.
              </p>
              <ButtonLink href="/contact" variant="gold">
                Request a Quotation
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </ButtonLink>
              <div className="grid grid-cols-2 gap-3">
                <ButtonLink
                  href={`tel:${site.contact.phoneHref}`}
                  variant="outlineLight"
                  className="px-4"
                >
                  <PhoneIcon />
                  Call
                </ButtonLink>
                <ButtonLink
                  href={whatsappLink()}
                  variant="outlineLight"
                  className="px-4"
                  external
                >
                  <WhatsAppIcon />
                  WhatsApp
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

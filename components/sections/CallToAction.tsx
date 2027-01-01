import Image from "next/image";
import { site, whatsappLink } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

export function CallToAction() {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative overflow-hidden bg-navy text-ivory"
    >
      {/* Atmospheric night-time house backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src="/images/projects/3.jpeg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/80" />
        <div className="absolute inset-0 bg-blueprint opacity-60" />
      </div>

      <Container className="relative py-24 sm:py-32">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow dark>Start Your Project</Eyebrow>
            <h2
              id="cta-title"
              className="mt-6 font-display text-4xl leading-[1.03] font-medium tracking-tight text-balance text-ivory sm:text-5xl lg:text-6xl"
            >
              Planning to build or renovate in Islamabad or Rawalpindi?
            </h2>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-4">
            <p className="text-sm leading-relaxed text-mist sm:text-base">
              Share your plot details and requirements. We will discuss your project and prepare
              a clear, itemised quotation.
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
        </Reveal>
      </Container>
    </section>
  );
}

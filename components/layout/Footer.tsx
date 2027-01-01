import Link from "next/link";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { services } from "@/lib/services";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";
import { Logo } from "./Logo";

export function Footer() {
  const { contact } = site;

  return (
    <footer className="relative overflow-hidden bg-navy text-ivory">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-blueprint opacity-60" />

      <Container className="relative pt-20 pb-24 md:pb-16">
        <div className="flex flex-col justify-between gap-8 border-b border-ivory/15 pb-14 lg:flex-row lg:items-end">
          <div>
            <Logo light />
            <p className="mt-5 font-display text-3xl text-ivory sm:text-4xl">
              {site.slogan}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">
              Residential construction, custom homes, renovations, interior design and
              architectural design across {site.serviceAreas.join(" and ")}.
            </p>
          </div>
          <ButtonLink href="/contact" variant="gold" className="self-start lg:self-auto">
            Request a Quotation
            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </ButtonLink>
        </div>

        <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="text-xs font-medium uppercase tracking-[0.26em] text-gold">
              Explore
            </h2>
            <ul className="mt-6 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-mist transition-colors hover:text-ivory"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-5">
            <h2 className="text-xs font-medium uppercase tracking-[0.26em] text-gold">
              Services
            </h2>
            <ul className="mt-6 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-mist transition-colors hover:text-ivory"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-xs font-medium uppercase tracking-[0.26em] text-gold">
              Contact
            </h2>
            <address className="mt-6 space-y-3 text-sm not-italic">
              <p>
                <a
                  href={`tel:${contact.phoneHref}`}
                  className="text-ivory transition-colors hover:text-gold"
                >
                  {contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-mist transition-colors hover:text-ivory"
                >
                  WhatsApp Direct
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-mist transition-colors hover:text-ivory"
                >
                  {contact.email}
                </a>
              </p>
              <p className="text-mist">{contact.address}</p>
            </address>
          </div>
        </div>

        {/* Architectural oversized watermark */}
        <p
          aria-hidden
          className="pointer-events-none mt-16 select-none font-display text-[clamp(4.5rem,18vw,13rem)] leading-[0.82] font-semibold tracking-[0.12em] text-ivory/[0.04]"
        >
          SWAZ
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t border-ivory/10 pt-8 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.name}. All rights reserved.</p>
          <p>Serving {site.serviceAreas.join(" & ")}, Pakistan</p>
        </div>
      </Container>
    </footer>
  );
}

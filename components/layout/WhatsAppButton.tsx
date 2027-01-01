import { site, whatsappLink } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

export function WhatsAppButton() {
  return (
    <>
      {/* Desktop floating WhatsApp button */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SWAZ Developers on WhatsApp"
        className="fixed right-8 bottom-8 z-30 hidden h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-navy text-ivory shadow-lg shadow-navy/30 transition-colors duration-300 hover:border-transparent hover:bg-[#1f8f4e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:flex"
      >
        <WhatsAppIcon width={24} height={24} />
      </a>

      {/* Mobile sticky quick-contact bar */}
      <div
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-ivory/15 bg-navy/95 backdrop-blur md:hidden"
      >
        <a
          href={`tel:${site.contact.phoneHref}`}
          className="flex min-h-13 items-center justify-center gap-2.5 border-r border-ivory/15 text-xs font-medium uppercase tracking-[0.18em] text-ivory active:bg-steel"
        >
          <PhoneIcon width={16} height={16} className="text-gold" />
          Call Us
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-13 items-center justify-center gap-2.5 bg-gold text-xs font-medium uppercase tracking-[0.18em] text-navy active:bg-gold-light"
        >
          <WhatsAppIcon width={16} height={16} />
          WhatsApp
        </a>
      </div>
    </>
  );
}

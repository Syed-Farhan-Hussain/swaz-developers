/**
 * Single source of truth for company details.
 *
 * TODO(client): Replace the placeholder contact details below with the real
 * phone number, WhatsApp number, email and office address before launch.
 */
export const site = {
  name: "SWAZ Developers",
  shortName: "SWAZ",
  slogan: "We Build Your Dreams.",
  description:
    "SWAZ Developers is a construction and architecture company in Islamabad and Rawalpindi offering residential and custom home construction, renovation, interior design and architectural design.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  serviceAreas: ["Islamabad", "Rawalpindi"],
  contact: {
    phoneDisplay: "+92 300 0000000", // TODO(client): placeholder
    phoneHref: "+923000000000", // TODO(client): placeholder
    whatsapp: "923000000000", // TODO(client): international format, digits only
    email: "info@swazdevelopers.com", // TODO(client): placeholder
    address: "Islamabad, Pakistan", // TODO(client): full office address
  },
  social: [] as { label: string; href: string }[],
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

export const defaultWhatsAppMessage =
  "Hello SWAZ Developers, I would like to discuss a construction project.";

export function whatsappLink(message: string = defaultWhatsAppMessage) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

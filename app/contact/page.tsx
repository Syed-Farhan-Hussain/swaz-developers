import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Request a construction quotation from SWAZ Developers. Call, WhatsApp or send an inquiry for projects in Islamabad and Rawalpindi.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your project."
        intro="Call, message us on WhatsApp, or send an inquiry below. Budgets are discussed once we understand your requirements."
      />
      <ContactSection index="" />
    </>
  );
}

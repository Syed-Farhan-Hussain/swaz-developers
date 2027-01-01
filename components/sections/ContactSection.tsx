import { site, whatsappLink } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { InquiryForm } from "@/components/forms/InquiryForm";

export function ContactSection({ index = "06" }: { index?: string }) {
  const { contact } = site;
  const details = [
    { icon: PhoneIcon, label: "Phone", value: contact.phoneDisplay, href: `tel:${contact.phoneHref}` },
    { icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with us", href: whatsappLink(), external: true },
    { icon: MailIcon, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: MapPinIcon, label: "Office", value: contact.address },
  ];

  return (
    <Section id="contact" labelledBy="contact-title" className="border-t border-navy/10">
      <div className="grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            id="contact-title"
            index={index}
            eyebrow="Contact"
            title="Request a construction quotation."
            intro={`Share a few details about your project and our team will get back to you. We work across ${site.serviceAreas.join(" and ")}.`}
          />
          <dl className="mt-12 space-y-6">
            {details.map(({ icon: Icon, label, value, href, external }) => (
              <div key={label} className="flex items-start gap-5">
                <Icon className="mt-1 shrink-0 text-steel" />
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-slate">{label}</dt>
                  <dd className="mt-1 text-lg">
                    {href ? (
                      <a
                        href={href}
                        className="transition-colors hover:text-steel"
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
          <div className="bg-ivory-deep/60 p-6 sm:p-10">
            <h3 className="sr-only">Inquiry form</h3>
            <InquiryForm />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

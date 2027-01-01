"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { site, whatsappLink } from "@/lib/site";
import { services } from "@/lib/services";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * Interim delivery: composes the inquiry into a pre-filled WhatsApp message
 * (zero backend, zero cost). Can be switched to a Server Action + Supabase
 * later without changing the form fields.
 */
export function InquiryForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const payload = {
      name: get("name"),
      phone: get("phone"),
      email: get("email"),
      plot: get("plot"),
      service: get("service"),
      location: get("location"),
      message: get("message"),
    };

    const lines = [
      `Hello ${site.name}, I would like to request a quotation.`,
      "",
      `Name: ${payload.name}`,
      `Phone: ${payload.phone}`,
      payload.email && `Email: ${payload.email}`,
      `Service: ${payload.service}`,
      `Location: ${payload.location}`,
      payload.plot && `Plot size: ${payload.plot}`,
      payload.message && `\nProject details:\n${payload.message}`,
    ].filter(Boolean);

    // Open WhatsApp immediately so popup blockers don't block it
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");

    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // WhatsApp already opened as fallback
    } finally {
      setSubmitting(false);
      setSent(true);
      form.reset();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      <Field label="Full name" name="name" autoComplete="name" required />
      <Field label="Phone number" name="phone" type="tel" autoComplete="tel" required />
      <Field label="Email (optional)" name="email" type="email" autoComplete="email" />
      <Field label="Plot size (optional)" name="plot" placeholder="e.g. 10 Marla" />

      <SelectField label="Service required" name="service" required>
        <option value="">Select a service</option>
        {services.map((s) => (
          <option key={s.slug} value={s.title}>
            {s.title}
          </option>
        ))}
        <option value="Not sure yet">Not sure yet</option>
      </SelectField>

      <SelectField label="Project location" name="location" required>
        <option value="">Select a location</option>
        <option>Islamabad</option>
        <option>Rawalpindi</option>
        <option>Other</option>
      </SelectField>

      <div className="sm:col-span-2">
        <label htmlFor="message" className={labelClass}>
          Tell us about your project
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Plot location, number of floors, timeline, whether you have drawings…"
          className={`${inputClass} resize-y`}
        />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-slate">
          Submitting opens WhatsApp with your details pre-filled, so you can send them to us
          directly. Budgets are discussed once we understand your project.
        </p>
        <button type="submit" className={buttonClasses("primary", "shrink-0")}>
          <WhatsAppIcon />
          Send Inquiry
        </button>
      </div>

      <p role="status" aria-live="polite" className="text-sm text-steel sm:col-span-2">
        {sent &&
          "WhatsApp has opened in a new tab. Please press send there to deliver your inquiry. If it did not open, call or email us using the details on this page."}
      </p>
    </form>
  );
}

const labelClass = "block text-xs font-medium uppercase tracking-[0.2em] text-slate";
const inputClass =
  "mt-3 block w-full border-0 border-b border-navy/25 bg-transparent px-0 py-3 text-base text-navy placeholder:text-slate/60 transition-colors focus:border-navy focus:ring-0 focus:outline-none";

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
        {required && <span aria-hidden className="text-steel"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  required,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
        {required && <span aria-hidden className="text-steel"> *</span>}
      </label>
      <select id={name} name={name} required={required} defaultValue="" className={`${inputClass} cursor-pointer`}>
        {children}
      </select>
    </div>
  );
}

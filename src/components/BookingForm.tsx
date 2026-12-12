"use client";

import { useState, type FormEvent } from "react";
import { hasWhatsApp, siteConfig, whatsappLink } from "@/config/site";
import { localeTags, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import DatePicker, { formatLongDate } from "./DatePicker";
import { MailIcon, WhatsAppIcon } from "./Icons";

type Fields = { name: string; contact: string; eventType: string; date: string; location: string; message: string };
const empty: Fields = { name: "", contact: "", eventType: "", date: "", location: "", message: "" };

/**
 * Booking form with no backend: it composes the enquiry and hands it to WhatsApp or the
 * visitor's email app. Nothing is stored on a server.
 */
export default function BookingForm({ dict, locale, busyDates = [] }: { dict: Dictionary; locale: Locale; busyDates?: string[] }) {
  const t = dict.contact.form;
  const intl = localeTags[locale].intl;
  const [f, setF] = useState<Fields>(empty);
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setF((s) => ({ ...s, [k]: e.target.value }));

  const compose = () =>
    [
      `${t.name}: ${f.name}`,
      `${t.contact}: ${f.contact}`,
      f.eventType ? `${t.eventType}: ${f.eventType}` : null,
      f.date ? `${t.date}: ${formatLongDate(f.date, intl)}` : null,
      f.location ? `${t.location}: ${f.location}` : null,
      "",
      f.message,
    ]
      .filter((l) => l !== null)
      .join("\n");

  const submit = (channel: "whatsapp" | "email") => (e?: FormEvent) => {
    e?.preventDefault();
    if (!f.name.trim() || !f.contact.trim() || !f.message.trim()) {
      setStatus("error");
      return;
    }
    const body = compose();
    const url =
      channel === "whatsapp"
        ? whatsappLink(`${t.subject}\n\n${body}`)
        : `mailto:${siteConfig.email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(body)}`;
    if (channel === "whatsapp") window.open(url, "_blank", "noopener,noreferrer");
    else window.location.href = url;
    setStatus("sent");
  };

  const input =
    "mt-2 block w-full rounded-sm border border-bone/15 bg-ink px-4 py-3 text-bone placeholder:text-bone/40 transition focus:border-cork focus:outline-none focus-visible:outline-none focus:ring-1 focus:ring-cork";
  const label = "font-poster text-xs uppercase tracking-[0.2em] text-cork";
  const req = <span className="text-bone/60" aria-hidden="true"> *</span>;

  return (
    <form onSubmit={submit(hasWhatsApp ? "whatsapp" : "email")} noValidate className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2" aria-describedby="form-status">
      <div>
        <label htmlFor="bf-name" className={label}>{t.name}{req}</label>
        <input id="bf-name" name="name" autoComplete="name" required aria-required="true" value={f.name} onChange={set("name")} className={input}
          aria-invalid={status === "error" && !f.name.trim()} />
      </div>
      <div>
        <label htmlFor="bf-contact" className={label}>{t.contact}{req}</label>
        <input id="bf-contact" name="contact" autoComplete="email" required aria-required="true" value={f.contact} onChange={set("contact")} className={input}
          aria-invalid={status === "error" && !f.contact.trim()} />
      </div>
      <div>
        <label htmlFor="bf-type" className={label}>{t.eventType}</label>
        <select id="bf-type" name="eventType" value={f.eventType} onChange={set("eventType")} className={input}>
          <option value="">—</option>
          {t.eventTypes.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="bf-date" className={label}>{t.date}</label>
        <DatePicker
          id="bf-date"
          value={f.date}
          onChange={(date) => setF((s) => ({ ...s, date }))}
          busyDates={busyDates}
          intl={intl}
          labels={t.datePicker}
          className={`${input} min-h-[3.125rem]`}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="bf-location" className={label}>{t.location}</label>
        <input id="bf-location" name="location" value={f.location} onChange={set("location")} className={input} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="bf-message" className={label}>{t.message}{req}</label>
        <textarea id="bf-message" name="message" rows={5} required aria-required="true" value={f.message} onChange={set("message")} className={input}
          aria-invalid={status === "error" && !f.message.trim()} />
      </div>

      <p id="form-status" role="status" aria-live="polite" className={`sm:col-span-2 text-sm ${status === "error" ? "text-[#f0a07a]" : "text-cork"}`}>
        {status === "error" ? t.errorRequired : status === "sent" ? t.success : ""}
      </p>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        {hasWhatsApp ? (
          <>
            <button type="submit" className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-[#1f9e4f] px-6 font-poster text-sm uppercase tracking-[0.18em] text-white transition hover:bg-[#178a43]">
              <WhatsAppIcon /> {t.sendWhatsApp}
            </button>
            <button type="button" onClick={submit("email")} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-sm border border-cork/60 px-6 font-poster text-sm uppercase tracking-[0.18em] text-cork transition hover:bg-cork hover:text-ink">
              <MailIcon /> {t.sendEmail}
            </button>
          </>
        ) : (
          <button type="submit" className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-cork px-6 font-poster text-sm font-medium uppercase tracking-[0.18em] text-ink transition hover:bg-bone">
            <MailIcon /> {t.sendEmail}
          </button>
        )}
      </div>
      <p className="sm:col-span-2 text-xs text-smoke">{t.privacy}</p>
    </form>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { whatsappLink } from "@/config/site";
import type { Dictionary } from "@/i18n/en";
import { formatLongDate } from "./DatePicker";
import { WhatsAppIcon } from "./Icons";

type T = Dictionary["offer"];

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const todayInSpain = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

/** Start times offered in the form: 12:00 to 23:30 every half hour. */
const TIMES = Array.from({ length: 24 }, (_, i) => `${pad(12 + Math.floor(i / 2))}:${i % 2 ? "30" : "00"}`);

type Week = (string | null)[]; // [fri, sat, sun]
type Month = { y: number; m: number; weeks: Week[] };

/** Fridays, Saturdays and Sundays of each month, grouped into weekend rows. */
function buildMonths(year: number, firstMonth: number, count: number): Month[] {
  return Array.from({ length: count }, (_, i) => {
    const m = firstMonth + i;
    const days = new Date(Date.UTC(year, m + 1, 0)).getUTCDate();
    const weeks = new Map<number, Week>();
    for (let d = 1; d <= days; d++) {
      const dow = new Date(Date.UTC(year, m, d)).getUTCDay(); // 0 Sun … 6 Sat
      const col = dow === 5 ? 0 : dow === 6 ? 1 : dow === 0 ? 2 : -1;
      if (col < 0) continue;
      // Group by the weekend's Friday (may fall in the previous month)
      const friday = d - (col === 0 ? 0 : col === 1 ? 1 : 2);
      if (!weeks.has(friday)) weeks.set(friday, [null, null, null]);
      weeks.get(friday)![col] = ymd(year, m, d);
    }
    return { y: year, m, weeks: [...weeks.values()] };
  });
}

export default function OfferBooking({
  t,
  intl,
  busyDates,
  year,
  firstMonth,
  monthCount,
  deadline,
  children,
}: {
  t: T;
  intl: string;
  busyDates: string[];
  year: number;
  firstMonth: number;
  monthCount: number;
  /** Last day bookings are accepted (YYYY-MM-DD, Spanish time) */
  deadline: string;
  /** Rendered between the countdown and the calendar */
  children?: ReactNode;
}) {
  const busy = useMemo(() => new Set(busyDates), [busyDates]);
  const months = useMemo(() => buildMonths(year, firstMonth, monthCount), [year, firstMonth, monthCount]);
  const [today, setToday] = useState<string | null>(null);
  const [date, setDate] = useState("");
  const [f, setF] = useState({ name: "", venue: "", town: "", time: "", comments: "" });
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");
  const formRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => setToday(todayInSpain()), []);

  const isFree = (d: string) => !busy.has(d) && (!today || d >= today);
  const freeCount = months.flatMap((mo) => mo.weeks.flat()).filter((d): d is string => !!d && isFree(d)).length;
  const daysLeft = today ? Math.round((Date.parse(`${deadline}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 864e5) + 1 : null;
  const expired = daysLeft !== null && daysLeft <= 0;

  const weekdays = [4, 5, 6].map((i) =>
    new Intl.DateTimeFormat(intl, { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 1 + i))).replace(".", ""),
  );
  const monthName = (y: number, m: number) =>
    new Intl.DateTimeFormat(intl, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(y, m, 1)));

  const choose = (d: string) => {
    if (!isFree(d)) return;
    setDate(d);
    if (status === "error") setStatus("idle");
    // Take the visitor straight to the form once they've picked a day
    requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!f.name.trim() || !f.venue.trim() || !date || !f.time) {
      setStatus("error");
      return;
    }
    const body = [
      t.form.intro,
      "",
      `${t.form.msg.name}: ${f.name.trim()}`,
      `${t.form.msg.venue}: ${f.venue.trim()}`,
      f.town.trim() ? `${t.form.msg.town}: ${f.town.trim()}` : null,
      `${t.form.msg.date}: ${formatLongDate(date, intl)}`,
      `${t.form.msg.time}: ${f.time}`,
      f.comments.trim() ? `\n${f.comments.trim()}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.open(whatsappLink(body), "_blank", "noopener,noreferrer");
    setStatus("sent");
  };

  const input =
    "mt-2 block w-full rounded-sm border border-bone/15 bg-ink px-4 py-3 text-bone placeholder:text-bone/40 transition focus:border-cork focus:outline-none focus-visible:outline-none focus:ring-1 focus:ring-cork";
  const label = "font-poster text-xs uppercase tracking-[0.2em] text-cork";
  const req = <span className="text-bone/60" aria-hidden="true"> *</span>;

  return (
    <>
      {/* Urgency strip */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-poster text-sm uppercase tracking-[0.2em]" aria-live="polite">
        {daysLeft !== null && !expired && (
          <span className="rounded-sm bg-cork px-3 py-1.5 text-ink">{daysLeft === 1 ? t.oneDayLeft : t.daysLeft.replace("{n}", String(daysLeft))}</span>
        )}
        {today && !expired && <span className="text-[#4fc07a]">{t.datesLeft.replace("{n}", String(freeCount))}</span>}
      </div>

      {children}

      {/* Weekend calendar */}
      <section id="fechas" ref={calendarRef} aria-labelledby="fechas-title" className="mt-16 scroll-mt-24">
        <h2 id="fechas-title" className="font-display text-3xl text-bone sm:text-4xl">{t.calendarTitle}</h2>
        <p className="mt-3 max-w-2xl text-smoke">{t.calendarLead}</p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-bone/85">
          <li className="flex items-center gap-2"><span aria-hidden="true" className="size-4 rounded-[3px] bg-[#1f9e4f]" />{t.legend.free}</li>
          <li className="flex items-center gap-2"><span aria-hidden="true" className="size-4 rounded-[3px] bg-bone/10" />{t.legend.booked}</li>
          <li className="flex items-center gap-2"><span aria-hidden="true" className="size-4 rounded-[3px] bg-cork" />{t.legend.selected}</li>
        </ul>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {months.map((mo) => (
            <div key={mo.m} className="bg-ink-2 p-5 ring-1 ring-gold/25">
              <h3 className="font-poster text-sm uppercase tracking-[0.3em] text-cork">
                {monthName(mo.y, mo.m)} {mo.y}
              </h3>
              <div role="grid" aria-label={`${monthName(mo.y, mo.m)} ${mo.y}`} className="mt-4 grid grid-cols-3 gap-2 text-center">
                {weekdays.map((w) => (
                  <span key={w} role="columnheader" className="font-poster text-[0.7rem] uppercase tracking-[0.2em] text-smoke">{w}</span>
                ))}
                {mo.weeks.flat().map((d, i) => {
                  if (!d) return <span key={`e${i}`} aria-hidden="true" />;
                  const free = isFree(d) && !expired;
                  const selected = d === date;
                  return (
                    <button
                      key={d}
                      type="button"
                      role="gridcell"
                      aria-selected={selected}
                      aria-disabled={!free || undefined}
                      aria-label={`${formatLongDate(d, intl)}${busy.has(d) ? ` — ${t.booked}` : ""}`}
                      onClick={() => choose(d)}
                      className={[
                        "grid h-12 place-items-center rounded-sm font-display text-xl transition",
                        selected
                          ? "bg-cork text-ink ring-2 ring-bone/80"
                          : free
                            ? "bg-[#1f9e4f] text-white hover:bg-[#25b55c]"
                            : "cursor-not-allowed bg-bone/[0.06] text-bone/25 line-through decoration-bone/30",
                      ].join(" ")}
                    >
                      {Number(d.slice(8))}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking form */}
      <section id="reserva" ref={formRef} aria-labelledby="reserva-title" className="mt-16 scroll-mt-24 bg-ink-2 p-6 ring-1 ring-gold/25 sm:p-10">
        <h2 id="reserva-title" className="font-display text-3xl text-bone">{t.form.title}</h2>
        <form onSubmit={submit} noValidate className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2" aria-describedby="offer-status">
          <div className="sm:col-span-2">
            <p className={label} id="offer-date-label">{t.form.date}{req}</p>
            <div
              className={`mt-2 flex min-h-[3.125rem] flex-wrap items-center justify-between gap-3 rounded-sm border px-4 py-3 ${
                date ? "border-cork bg-cork/10" : status === "error" ? "border-[#f0a07a]/70" : "border-bone/15"
              }`}
              aria-labelledby="offer-date-label"
            >
              <span className={`first-letter:uppercase ${date ? "font-display text-xl text-bone" : "text-bone/40"}`}>
                {date ? formatLongDate(date, intl) : t.form.datePlaceholder}
              </span>
              <button
                type="button"
                onClick={() => calendarRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
                className="font-poster text-xs uppercase tracking-[0.2em] text-cork underline-offset-4 hover:underline"
              >
                {date ? t.form.changeDate : t.calendarTitle} ↑
              </button>
            </div>
          </div>
          <div>
            <label htmlFor="of-name" className={label}>{t.form.name}{req}</label>
            <input id="of-name" autoComplete="name" value={f.name} onChange={set("name")} className={input} aria-required="true"
              aria-invalid={status === "error" && !f.name.trim()} />
          </div>
          <div>
            <label htmlFor="of-venue" className={label}>{t.form.venue}{req}</label>
            <input id="of-venue" autoComplete="organization" value={f.venue} onChange={set("venue")} className={input} aria-required="true"
              aria-invalid={status === "error" && !f.venue.trim()} />
          </div>
          <div>
            <label htmlFor="of-town" className={label}>{t.form.town}</label>
            <input id="of-town" autoComplete="address-level2" value={f.town} onChange={set("town")} className={input} />
          </div>
          <div>
            <label htmlFor="of-time" className={label}>{t.form.time}{req}</label>
            <select id="of-time" value={f.time} onChange={set("time")} className={input} aria-required="true"
              aria-invalid={status === "error" && !f.time}>
              <option value="">{t.form.timePlaceholder}</option>
              {TIMES.map((tm) => <option key={tm} value={tm}>{tm}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="of-comments" className={label}>{t.form.comments}</label>
            <textarea id="of-comments" rows={3} value={f.comments} onChange={set("comments")} className={input} />
          </div>

          <p id="offer-status" role="status" aria-live="polite" className={`text-sm sm:col-span-2 ${status === "error" ? "text-[#f0a07a]" : "text-cork"}`}>
            {status === "error" ? t.form.error : status === "sent" ? t.form.success : ""}
          </p>

          <button
            type="submit"
            disabled={expired}
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-sm bg-[#1f9e4f] px-6 font-poster text-sm uppercase tracking-[0.18em] text-white transition hover:bg-[#178a43] disabled:opacity-40 sm:col-span-2"
          >
            <WhatsAppIcon width={22} height={22} /> {t.form.submit}
          </button>
          <p className="text-xs text-smoke sm:col-span-2">{t.form.note}</p>
        </form>
      </section>
    </>
  );
}

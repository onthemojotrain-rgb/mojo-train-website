import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { formatConcertDate, type Concert } from "@/lib/concerts";
import { ArrowIcon, ClockIcon, PinIcon } from "./Icons";

export default function ConcertCard({
  concert: c,
  locale,
  dict,
  past = false,
  delay = 0,
}: {
  concert: Concert;
  locale: Locale;
  dict: Dictionary;
  past?: boolean;
  delay?: number;
}) {
  const d = formatConcertDate(c, locale);
  const mapsQuery = encodeURIComponent([c.venue, c.address, c.city].filter(Boolean).join(", "));
  const cancelled = c.status === "cancelled";

  return (
    <article
      data-reveal
      style={{ ["--reveal-delay" as string]: `${delay}ms` }}
      className={`ticket group relative grid grid-cols-[5.5rem_1fr] bg-ink-2 ring-1 ring-gold/25 transition hover:ring-cork/60 sm:grid-cols-[7.5rem_1fr_auto] ${
        past ? "opacity-70" : ""
      }`}
    >
      {/* Date stub */}
      <div className="flex flex-col items-center justify-center border-r border-dashed border-gold/40 px-2 py-6 text-center">
        <span className="font-poster text-xs uppercase tracking-[0.25em] text-cork">{d.month}</span>
        <span className="font-display text-5xl leading-none text-bone sm:text-6xl">{d.day}</span>
        <span className="mt-1 font-poster text-xs tracking-[0.2em] text-smoke">{d.year}</span>
      </div>

      <div className="min-w-0 px-5 py-5 sm:px-7">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-poster text-xs uppercase tracking-[0.22em] text-cork capitalize">{d.weekday}</p>
          {c.sample && (
            <span className="rounded-sm border border-bone/25 px-1.5 py-0.5 font-poster text-[0.65rem] uppercase tracking-[0.15em] text-bone/60">
              {dict.common.sample}
            </span>
          )}
          {c.status !== "confirmed" && (
            <span className="rounded-sm bg-gold px-1.5 py-0.5 font-poster text-[0.65rem] uppercase tracking-[0.15em] text-ink">
              {cancelled ? dict.common.cancelled : dict.common.soldOut}
            </span>
          )}
        </div>
        <h3 className={`mt-1 font-display text-2xl leading-tight text-bone sm:text-3xl ${cancelled ? "line-through decoration-gold" : ""}`}>
          {c.venue}
        </h3>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-smoke">
          <li className="flex items-center gap-1.5">
            <PinIcon width={16} height={16} className="text-gold" /> {c.city}
          </li>
          {c.time && (
            <li className="flex items-center gap-1.5">
              <ClockIcon width={16} height={16} className="text-gold" />
              <time dateTime={`${c.date}T${c.time}`}>{c.time}h</time>
            </li>
          )}
          {c.price?.[locale] && <li className="text-bone/80">{c.price[locale]}</li>}
        </ul>
        {c.notes?.[locale] && <p className="mt-2 text-sm italic text-bone/70">{c.notes[locale]}</p>}
      </div>

      {!past && !cancelled && (
        <div className="col-span-2 flex items-center gap-2 border-t border-dashed border-gold/30 px-5 py-4 sm:col-span-1 sm:flex-col sm:items-stretch sm:justify-center sm:border-t-0 sm:border-l sm:px-6">
          {c.ticketUrl && c.status !== "soldout" && (
            <a
              href={c.ticketUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-cork px-4 font-poster text-xs font-medium uppercase tracking-[0.2em] text-ink transition hover:bg-bone"
            >
              {dict.common.tickets} <span className="sr-only">— {c.venue}</span>
              <ArrowIcon width={16} height={16} />
            </a>
          )}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-cork/50 px-4 font-poster text-xs uppercase tracking-[0.2em] text-cork transition hover:bg-cork hover:text-ink"
          >
            {dict.common.getDirections} <span className="sr-only">— {c.venue}</span>
          </a>
        </div>
      )}
    </article>
  );
}

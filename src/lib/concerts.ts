import raw from "../../content/concerts.json";
import type { Locale } from "@/i18n/config";
import { localeTags } from "@/i18n/config";

export type Localized = { en: string; es: string };

export type Concert = {
  id: string;
  /** YYYY-MM-DD, local Spanish date */
  date: string;
  /** HH:MM, 24h, local Spanish time */
  time: string;
  venue: string;
  city: string;
  address?: string;
  ticketUrl?: string;
  price?: Localized;
  notes?: Localized;
  status: "confirmed" | "soldout" | "cancelled";
  /** true while the listing is a placeholder — shows a badge and is excluded from search-engine event data */
  sample?: boolean;
};

const TZ = "Europe/Madrid";
const concerts = raw as Concert[];

/** Today's date in Spain as YYYY-MM-DD (so a gig stays "upcoming" for its whole day). */
function todayInSpain(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

export function getUpcomingConcerts(limit?: number) {
  const today = todayInSpain();
  const list = concerts.filter((c) => c.date >= today).sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

export function getPastConcerts(limit = 6) {
  const today = todayInSpain();
  return concerts
    .filter((c) => c.date < today)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}

/** UTC offset for Madrid on a given date, e.g. "+01:00" or "+02:00" (handles summer time). */
function madridOffset(date: string) {
  const name = new Intl.DateTimeFormat("en-US", { timeZone: TZ, timeZoneName: "longOffset" })
    .formatToParts(new Date(`${date}T12:00:00Z`))
    .find((p) => p.type === "timeZoneName")?.value;
  const match = name?.match(/GMT([+-]\d{2}:\d{2})/);
  return match ? match[1] : "+01:00";
}

export function concertISO(c: Concert) {
  return `${c.date}T${c.time || "21:00"}:00${madridOffset(c.date)}`;
}

export function formatConcertDate(c: Concert, locale: Locale) {
  const d = new Date(`${c.date}T12:00:00Z`);
  const intl = localeTags[locale].intl;
  return {
    day: new Intl.DateTimeFormat(intl, { day: "2-digit", timeZone: "UTC" }).format(d),
    month: new Intl.DateTimeFormat(intl, { month: "short", timeZone: "UTC" }).format(d).replace(".", ""),
    year: new Intl.DateTimeFormat(intl, { year: "numeric", timeZone: "UTC" }).format(d),
    weekday: new Intl.DateTimeFormat(intl, { weekday: "long", timeZone: "UTC" }).format(d),
    full: new Intl.DateTimeFormat(intl, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(d),
  };
}

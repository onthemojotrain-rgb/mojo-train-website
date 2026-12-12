import { getUpcomingConcerts } from "./concerts";
import { addMonths, busyDatesFromIcs, todayInSpain } from "./ical";

/**
 * Dates the band is unavailable, as YYYY-MM-DD strings (Spanish local dates).
 *
 * Sources:
 *  1. Every upcoming, non-cancelled concert in content/concerts.json.
 *  2. Optionally, a Google Calendar read from its secret iCal address, set in the
 *     GOOGLE_CALENDAR_ICS_URL environment variable (server-only, never sent to the browser).
 *     Any event in that calendar blocks the whole day, except events marked "Free".
 *
 * Only the dates leave the server — never event names or details.
 */

const HORIZON_MONTHS = 24;
export const AVAILABILITY_REVALIDATE_SECONDS = 900;

async function calendarBusyDates(from: string, horizon: string): Promise<string[]> {
  const url = process.env.GOOGLE_CALENDAR_ICS_URL?.trim();
  if (!url) return [];
  try {
    const res = await fetch(url.replace(/^webcal:/i, "https:"), { next: { revalidate: AVAILABILITY_REVALIDATE_SECONDS } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return busyDatesFromIcs(await res.text(), from, horizon);
  } catch (err) {
    // Never break the booking page because of the calendar: fall back to concert dates only
    console.error("[availability] Could not read the Google Calendar:", err instanceof Error ? err.message : err);
    return [];
  }
}

export async function getBusyDates(): Promise<string[]> {
  const from = todayInSpain();
  const horizon = addMonths(from.slice(0, 8) + "01", HORIZON_MONTHS + 1)!;
  const concertDates = getUpcomingConcerts()
    .filter((c) => c.status !== "cancelled")
    .map((c) => c.date);
  const calendarDates = await calendarBusyDates(from, horizon);
  return [...new Set([...concertDates, ...calendarDates])].sort();
}

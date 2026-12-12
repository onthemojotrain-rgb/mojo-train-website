/**
 * Minimal iCal (.ics) reader: turns calendar events into the Spanish local dates they cover.
 * Pure functions, no I/O — see availability.ts for where the calendar is fetched.
 */

const TZ = "Europe/Madrid";
/** A timed event that ends before this hour on a later day doesn't block that day (late gigs). */
const LATE_NIGHT_CUTOFF_HOUR = 6;

// ── date helpers (all on plain YYYY-MM-DD strings, via UTC to avoid DST drift) ──
const toUTC = (ymd: string) => new Date(`${ymd}T00:00:00Z`);
const fmt = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (ymd: string, n: number) => {
  const d = toUTC(ymd);
  d.setUTCDate(d.getUTCDate() + n);
  return fmt(d);
};
export const addMonths = (ymd: string, n: number) => {
  const d = toUTC(ymd);
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + n);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  if (day > last) return null; // e.g. 31st in a 30-day month: skipped, like RFC 5545
  d.setUTCDate(day);
  return fmt(d);
};

function madridParts(date: Date) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: TZ,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((x) => [x.type, x.value]),
  );
  return { ymd: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) };
}

export const todayInSpain = () => madridParts(new Date()).ymd;

// ── iCal parsing ──
type Stamp = { ymd: string; hour: number; allDay: boolean };

/** Parse an iCal date value into a Spanish local date (+ hour for timed events). */
function parseStamp(value: string, params: string): Stamp | null {
  const m = value.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/);
  if (!m) return null;
  const [, y, mo, d, h, mi, s, z] = m;
  if (!h || /VALUE=DATE(?!-)/i.test(params)) return { ymd: `${y}-${mo}-${d}`, hour: 0, allDay: true };
  if (z) return { ...madridParts(new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s))), allDay: false };
  // Floating or TZID time: Google writes these in the calendar's own zone, which for the band is Spain
  return { ymd: `${y}-${mo}-${d}`, hour: Number(h), allDay: false };
}

type Prop = { name: string; params: string; value: string };

function parseProps(block: string[]): Prop[] {
  return block.map((line) => {
    const colon = line.search(/:(?=(?:[^"]*"[^"]*")*[^"]*$)/); // first colon outside quotes
    const head = line.slice(0, colon);
    const [name, ...params] = head.split(";");
    return { name: name.toUpperCase(), params: params.join(";"), value: line.slice(colon + 1).trim() };
  });
}

function unfold(ics: string) {
  return ics.replace(/\r\n/g, "\n").replace(/\n[ \t]/g, "").split("\n");
}

/** Days covered by one occurrence, given its start and (optional) end. */
function occurrenceDays(start: Stamp, end: Stamp | null, startYmd = start.ymd): string[] {
  const shift = (s: Stamp | null) => (s ? Math.round((toUTC(s.ymd).getTime() - toUTC(start.ymd).getTime()) / 864e5) : 0);
  const spanDays = shift(end);
  let last: string;
  if (start.allDay) {
    last = addDays(startYmd, Math.max(spanDays - 1, 0)); // all-day DTEND is exclusive
  } else if (!end || spanDays === 0) {
    last = startYmd;
  } else {
    // Timed event running past midnight: only count the last day if it ends after early morning
    const endsEarly = end.hour < LATE_NIGHT_CUTOFF_HOUR;
    last = addDays(startYmd, endsEarly ? spanDays - 1 : spanDays);
  }
  const days: string[] = [];
  for (let d = startYmd; d <= last; d = addDays(d, 1)) days.push(d);
  return days;
}

const WEEKDAYS = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];

/** Expand a (simple) RRULE into occurrence start dates. Covers DAILY/WEEKLY/MONTHLY/YEARLY with INTERVAL, COUNT, UNTIL and weekly BYDAY. */
function expandRule(startYmd: string, rule: string, horizon: string): string[] {
  const r = Object.fromEntries(rule.split(";").map((kv) => kv.split("=") as [string, string]));
  const freq = r.FREQ;
  const interval = Math.max(Number(r.INTERVAL) || 1, 1);
  const count = r.COUNT ? Number(r.COUNT) : Infinity;
  const until = r.UNTIL ? parseStamp(r.UNTIL, "")?.ymd ?? horizon : horizon;
  const stop = until < horizon ? until : horizon;
  const out: string[] = [];
  const push = (d: string) => {
    if (d >= startYmd && d <= stop && out.length < count) out.push(d);
  };

  if (freq === "DAILY") {
    for (let d = startYmd; d <= stop && out.length < count; d = addDays(d, interval)) push(d);
  } else if (freq === "WEEKLY") {
    const byDay = r.BYDAY ? r.BYDAY.split(",").map((x) => WEEKDAYS.indexOf(x.slice(-2))) : [toUTC(startYmd).getUTCDay()];
    // Week starts Monday by default (WKST=MO)
    const startDow = (toUTC(startYmd).getUTCDay() + 6) % 7;
    for (let week = addDays(startYmd, -startDow); week <= stop && out.length < count; week = addDays(week, 7 * interval)) {
      [...byDay].sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7)).forEach((dow) => push(addDays(week, (dow + 6) % 7)));
    }
  } else if (freq === "MONTHLY" || freq === "YEARLY") {
    const step = freq === "MONTHLY" ? interval : interval * 12;
    for (let i = 0; out.length < count; i += step) {
      const d = addMonths(startYmd, i);
      if (d === null) continue;
      if (d > stop) break;
      push(d);
    }
  } else {
    push(startYmd); // unsupported rule: at least block the first occurrence
  }
  return out;
}

export function busyDatesFromIcs(ics: string, from: string, horizon: string): string[] {
  const lines = unfold(ics);
  const dates = new Set<string>();
  /** Single occurrences moved or cancelled by RECURRENCE-ID overrides, keyed by UID. */
  const overridden = new Map<string, Set<string>>();
  const events: { uid: string; props: Prop[] }[] = [];

  let block: string[] | null = null;
  for (const line of lines) {
    if (line === "BEGIN:VEVENT") block = [];
    else if (line === "END:VEVENT" && block) {
      const props = parseProps(block);
      const uid = props.find((p) => p.name === "UID")?.value ?? "";
      events.push({ uid, props });
      const rid = props.find((p) => p.name === "RECURRENCE-ID");
      const ridStamp = rid && parseStamp(rid.value, rid.params);
      if (ridStamp) {
        if (!overridden.has(uid)) overridden.set(uid, new Set());
        overridden.get(uid)!.add(ridStamp.ymd);
      }
      block = null;
    } else if (block) block.push(line);
  }

  for (const { uid, props } of events) {
    const get = (n: string) => props.find((p) => p.name === n);
    if (get("STATUS")?.value.toUpperCase() === "CANCELLED") continue;
    // "Free"/"Busy" (TRANSP) is ignored on purpose: Google marks all-day events "Free" by default,
    // and in a dedicated "unavailable" calendar every event means the band is busy.
    const ds = get("DTSTART");
    const start = ds && parseStamp(ds.value, ds.params);
    if (!start) continue;
    const de = get("DTEND");
    const end = de ? parseStamp(de.value, de.params) : null;

    const rrule = get("RRULE");
    let starts = [start.ymd];
    if (rrule && !get("RECURRENCE-ID")) {
      const excluded = new Set<string>(overridden.get(uid));
      props
        .filter((p) => p.name === "EXDATE")
        .forEach((p) => p.value.split(",").forEach((v) => {
          const s = parseStamp(v, p.params);
          if (s) excluded.add(s.ymd);
        }));
      starts = expandRule(start.ymd, rrule.value, horizon).filter((d) => !excluded.has(d));
    }

    for (const s of starts) {
      for (const d of occurrenceDays(start, end, s)) if (d >= from && d <= horizon) dates.add(d);
    }
  }
  return [...dates];
}

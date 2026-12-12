"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ChevronIcon, CloseIcon } from "./Icons";

type Labels = {
  placeholder: string;
  previousMonth: string;
  nextMonth: string;
  clear: string;
  unavailable: string;
  busyNote: string;
};

const pad = (n: number) => String(n).padStart(2, "0");
const ymdOf = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const parse = (ymd: string) => {
  const [y, m, d] = ymd.split("-").map(Number);
  return { y, m: m - 1, d };
};
const addDays = (ymd: string, n: number) => {
  const { y, m, d } = parse(ymd);
  const dt = new Date(Date.UTC(y, m, d + n));
  return ymdOf(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
};
const todayInSpain = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

/** Long, human date for the selected value, e.g. "Saturday, 23 January 2027". */
export function formatLongDate(ymd: string, intl: string) {
  const { y, m, d } = parse(ymd);
  return new Intl.DateTimeFormat(intl, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m, d)),
  );
}

/**
 * Calendar date picker that greys out dates the band is already booked.
 * Replaces the native date input, which can't disable individual days.
 */
export default function DatePicker({
  id,
  value,
  onChange,
  busyDates,
  intl,
  labels,
  className = "",
  maxMonthsAhead = 24,
}: {
  id: string;
  value: string;
  onChange: (ymd: string) => void;
  busyDates: string[];
  intl: string;
  labels: Labels;
  className?: string;
  maxMonthsAhead?: number;
}) {
  const busy = useMemo(() => new Set(busyDates), [busyDates]);
  const [today, setToday] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<{ y: number; m: number } | null>(null);
  const [focusDay, setFocusDay] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dialogId = useId();

  // "Today" is decided in the browser so a cached page never lets visitors pick yesterday
  useEffect(() => setToday(todayInSpain()), []);

  const minView = today ? parse(today) : null;
  const maxView = minView ? { y: minView.y + Math.floor((minView.m + maxMonthsAhead) / 12), m: (minView.m + maxMonthsAhead) % 12 } : null;
  const lastDay = maxView ? ymdOf(maxView.y, maxView.m, new Date(Date.UTC(maxView.y, maxView.m + 1, 0)).getUTCDate()) : null;

  const isDisabled = (ymd: string) => !today || ymd < today || (lastDay !== null && ymd > lastDay) || busy.has(ymd);

  const openAt = (ymd: string) => {
    const { y, m } = parse(ymd);
    setView({ y, m });
    setFocusDay(ymd);
  };

  const toggle = () => {
    if (!today) return;
    if (!open) openAt(value || today);
    setOpen((o) => !o);
  };

  // Close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep keyboard focus on the active day
  useEffect(() => {
    if (!open || !focusDay) return;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${focusDay}"]`)?.focus();
  }, [open, focusDay, view]);

  const shiftMonth = (n: number) => {
    if (!view) return;
    const dt = new Date(Date.UTC(view.y, view.m + n, 1));
    const next = { y: dt.getUTCFullYear(), m: dt.getUTCMonth() };
    if (minView && (next.y < minView.y || (next.y === minView.y && next.m < minView.m))) return;
    if (maxView && (next.y > maxView.y || (next.y === maxView.y && next.m > maxView.m))) return;
    setView(next);
  };

  const pick = (ymd: string) => {
    if (isDisabled(ymd)) return;
    onChange(ymd);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onGridKey = (e: KeyboardEvent) => {
    if (!focusDay) return;
    const moves: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in moves) {
      e.preventDefault();
      let next = addDays(focusDay, moves[e.key]);
      if (today && next < today) next = today;
      if (lastDay && next > lastDay) next = lastDay;
      setFocusDay(next);
      const { y, m } = parse(next);
      if (!view || y !== view.y || m !== view.m) setView({ y, m });
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    }
  };

  const monthLabel = view
    ? new Intl.DateTimeFormat(intl, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(view.y, view.m, 1)))
    : "";
  // Monday-first weekday initials in the page's language
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(intl, { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 1 + i))).replace(".", ""),
  );

  const cells: (string | null)[] = [];
  if (view) {
    const firstDow = (new Date(Date.UTC(view.y, view.m, 1)).getUTCDay() + 6) % 7;
    const days = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
    for (let i = 0; i < firstDow; i++) cells.push(null);
    for (let d = 1; d <= days; d++) cells.push(ymdOf(view.y, view.m, d));
  }
  const atMin = !!(view && minView && view.y === minView.y && view.m === minView.m);
  const atMax = !!(view && maxView && view.y === maxView.y && view.m === maxView.m);

  return (
    <div ref={wrapRef} className="relative">
      <div className="relative">
        <button
          ref={buttonRef}
          id={id}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? dialogId : undefined}
          onClick={toggle}
          className={`${className} flex items-center justify-between text-left ${value ? "" : "text-bone/40"}`}
        >
          <span className="truncate first-letter:uppercase">{value ? formatLongDate(value, intl) : labels.placeholder}</span>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="ml-3 shrink-0 text-cork">
            <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
            <path d="M3.5 10h17M8 3v4M16 3v4" strokeLinecap="round" />
          </svg>
        </button>
        {value && (
          <button
            type="button"
            onClick={() => {
              onChange("");
              buttonRef.current?.focus();
            }}
            aria-label={labels.clear}
            className="absolute top-1/2 right-11 mt-1 -translate-y-1/2 p-1.5 text-bone/50 transition hover:text-cork"
          >
            <CloseIcon width={16} height={16} />
          </button>
        )}
      </div>

      {open && view && (
        <div
          id={dialogId}
          role="dialog"
          aria-modal="false"
          aria-label={monthLabel}
          className="absolute left-0 z-30 mt-2 w-full sm:right-0 sm:left-auto sm:w-[19.5rem] rounded-sm border border-gold/40 bg-ink-2 p-4 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.9)]"
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              disabled={atMin}
              aria-label={labels.previousMonth}
              className="grid size-10 place-items-center rounded-sm text-cork transition hover:bg-ink-3 disabled:opacity-25 disabled:hover:bg-transparent"
            >
              <ChevronIcon className="rotate-180" />
            </button>
            <p className="font-poster text-sm uppercase tracking-[0.2em] text-bone" aria-live="polite">
              {monthLabel}
            </p>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              disabled={atMax}
              aria-label={labels.nextMonth}
              className="grid size-10 place-items-center rounded-sm text-cork transition hover:bg-ink-3 disabled:opacity-25 disabled:hover:bg-transparent"
            >
              <ChevronIcon />
            </button>
          </div>

          <div ref={gridRef} role="grid" onKeyDown={onGridKey} className="mt-3 grid grid-cols-7 gap-1 text-center">
            {weekdays.map((w) => (
              <span key={w} role="columnheader" className="pb-1 font-poster text-[0.65rem] uppercase tracking-[0.15em] text-smoke">
                {w.slice(0, 2)}
              </span>
            ))}
            {cells.map((ymd, i) => {
              if (!ymd) return <span key={`e${i}`} aria-hidden="true" />;
              const disabled = isDisabled(ymd);
              const booked = busy.has(ymd) && !!today && ymd >= today;
              const selected = ymd === value;
              const isToday = ymd === today;
              return (
                <button
                  key={ymd}
                  type="button"
                  role="gridcell"
                  data-day={ymd}
                  tabIndex={ymd === focusDay ? 0 : -1}
                  aria-disabled={disabled || undefined}
                  aria-selected={selected}
                  aria-label={`${formatLongDate(ymd, intl)}${booked ? ` — ${labels.unavailable}` : ""}`}
                  onClick={() => pick(ymd)}
                  onFocus={() => setFocusDay(ymd)}
                  className={[
                    "relative grid aspect-square place-items-center rounded-sm text-sm transition",
                    selected
                      ? "bg-cork font-medium text-ink"
                      : booked
                        ? "cursor-not-allowed bg-bone/[0.04] text-bone/25 line-through decoration-bone/30"
                        : disabled
                          ? "cursor-not-allowed text-bone/20"
                          : "text-bone hover:bg-cork/20 hover:text-cork",
                    isToday && !selected ? "ring-1 ring-inset ring-gold/60" : "",
                  ].join(" ")}
                >
                  {Number(ymd.slice(8))}
                </button>
              );
            })}
          </div>

          <p className="mt-3 flex items-center gap-2 text-xs text-smoke">
            <span aria-hidden="true" className="inline-block size-3.5 rounded-[2px] bg-bone/[0.08]" />
            {labels.busyNote}
          </p>
        </div>
      )}
    </div>
  );
}

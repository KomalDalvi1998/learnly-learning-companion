export const DEFAULT_TIMEZONE = "Asia/Kolkata";

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export function todayIsoDate(timeZone = DEFAULT_TIMEZONE, now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

export function currentHourInTimezone(timeZone = DEFAULT_TIMEZONE, now = new Date()): number {
  const hourStr = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    hour12: false,
  }).format(now);
  const parsed = Number(hourStr);
  return Number.isFinite(parsed) ? parsed % 24 : now.getHours();
}

export function timeGreeting(timeZone = DEFAULT_TIMEZONE, now = new Date()): string {
  const hour = currentHourInTimezone(timeZone, now);
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function parseIsoDate(iso: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso.trim());
  if (!match) return new Date(NaN);
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
}

export function toIsoDateUtc(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(iso: string, delta: number): string {
  const d = parseIsoDate(iso);
  if (!Number.isFinite(d.getTime())) return iso;
  d.setUTCDate(d.getUTCDate() + delta);
  return toIsoDateUtc(d);
}

/**
 * Monday = 0 .. Sunday = 6
 */
export function dayIndexInWeek(iso: string): number {
  const d = parseIsoDate(iso);
  if (!Number.isFinite(d.getTime())) return 0;
  return (d.getUTCDay() + 6) % 7;
}

export function startOfWeekIso(iso: string): string {
  return addDays(iso, -dayIndexInWeek(iso));
}

export type CalendarDayInfo = {
  iso: string;
  shortDay: string;
  dayNumber: number;
  isToday: boolean;
};

export function weekDates(
  weekOffset = 0,
  anchorIso = todayIsoDate(),
  todayIso = todayIsoDate(),
): CalendarDayInfo[] {
  const monday = addDays(startOfWeekIso(anchorIso), weekOffset * 7);
  return WEEK_DAYS.map((shortDay, i) => {
    const iso = addDays(monday, i);
    const parsed = parseIsoDate(iso);
    return {
      iso,
      shortDay,
      dayNumber: parsed.getUTCDate(),
      isToday: iso === todayIso,
    };
  });
}

export function monthCalendarDays(
  monthOffset = 0,
  anchorIso = todayIsoDate(),
  todayIso = todayIsoDate(),
) {
  const anchor = parseIsoDate(anchorIso);
  const target = new Date(
    Date.UTC(anchor.getUTCFullYear(), anchor.getUTCMonth() + monthOffset, 1, 12, 0, 0),
  );
  const year = target.getUTCFullYear();
  const month = target.getUTCMonth();
  const monthLabel = target.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const totalDays = new Date(Date.UTC(year, month + 1, 0, 12, 0, 0)).getUTCDate();
  const leadingBlanks = (target.getUTCDay() + 6) % 7;

  const days = Array.from({ length: totalDays }, (_, i) => {
    const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`;
    return {
      iso,
      dayNumber: i + 1,
      isToday: iso === todayIso,
    };
  });

  return { year, month, monthLabel, leadingBlanks, days };
}

export function formatDisplayDate(iso: string): string {
  const d = parseIsoDate(iso);
  if (!Number.isFinite(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatShortDate(iso: string): string {
  const d = parseIsoDate(iso);
  if (!Number.isFinite(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

export function formatWeekRange(startIso: string, endIso: string): string {
  const start = parseIsoDate(startIso);
  const end = parseIsoDate(endIso);
  if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime())) {
    return `${startIso} – ${endIso}`;
  }
  const sameMonth =
    start.getUTCFullYear() === end.getUTCFullYear() && start.getUTCMonth() === end.getUTCMonth();
  if (sameMonth) {
    const monthYear = end.toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
    return `${start.getUTCDate()}–${end.getUTCDate()} ${monthYear}`;
  }
  return `${formatShortDate(startIso)} – ${formatShortDate(endIso)} ${end.getUTCFullYear()}`;
}

export function formatTimestampInTz(isoTimestamp: string, timeZone = DEFAULT_TIMEZONE): string {
  const d = new Date(isoTimestamp);
  if (!Number.isFinite(d.getTime())) return isoTimestamp;
  return d.toLocaleString("en-IN", {
    timeZone,
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function lastNDates(count: number, anchorIso = todayIsoDate()) {
  return Array.from({ length: count }, (_, idx) => {
    const offset = idx - (count - 1);
    const iso = addDays(anchorIso, offset);
    const d = parseIsoDate(iso);
    const label = d.toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" });
    return { iso, label };
  });
}

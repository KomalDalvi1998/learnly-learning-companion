import { describe, it, expect } from "vitest";
import {
  DEFAULT_TIMEZONE,
  addDays,
  dayIndexInWeek,
  formatTimestampInTz,
  formatWeekRange,
  lastNDates,
  monthCalendarDays,
  startOfWeekIso,
  timeGreeting,
  todayIsoDate,
  weekDates,
} from "./dates";

describe("Dynamic Asia/Kolkata date utilities", () => {
  it("computes the calendar date in Asia/Kolkata from UTC timestamps", () => {
    // 2026-12-18 20:00 UTC is already 2026-12-19 01:30 IST (+05:30)
    const utcLateEvening = new Date("2026-12-18T20:00:00Z");
    expect(todayIsoDate(DEFAULT_TIMEZONE, utcLateEvening)).toBe("2026-12-19");
  });

  it("computes greeting and timestamps in Asia/Kolkata", () => {
    expect(timeGreeting(DEFAULT_TIMEZONE, new Date("2026-12-18T03:00:00Z"))).toBe("Good morning");
    expect(timeGreeting(DEFAULT_TIMEZONE, new Date("2026-12-18T08:00:00Z"))).toBe("Good afternoon");
    expect(timeGreeting(DEFAULT_TIMEZONE, new Date("2026-12-18T13:30:00Z"))).toBe("Good evening");
    expect(formatTimestampInTz("2026-12-18T06:00:00Z", DEFAULT_TIMEZONE)).toContain("18 Dec");
  });

  it("computes Monday-start weekly calendar dates and offsets dynamically", () => {
    // 2026-12-18 is a Friday -> Monday is 2026-12-14, Sunday is 2026-12-20
    expect(dayIndexInWeek("2026-12-18")).toBe(4);
    expect(startOfWeekIso("2026-12-18")).toBe("2026-12-14");

    const thisWeek = weekDates(0, "2026-12-18", "2026-12-18");
    expect(thisWeek).toHaveLength(7);
    expect(thisWeek[0]).toMatchObject({ iso: "2026-12-14", shortDay: "Mon", dayNumber: 14 });
    expect(thisWeek[4]).toMatchObject({ iso: "2026-12-18", shortDay: "Fri", isToday: true });
    expect(thisWeek[6]).toMatchObject({ iso: "2026-12-20", shortDay: "Sun", dayNumber: 20 });

    const prevWeek = weekDates(-1, "2026-12-18", "2026-12-18");
    expect(prevWeek[0]?.iso).toBe("2026-12-07");
    expect(formatWeekRange(thisWeek[0]!.iso, thisWeek[6]!.iso)).toBe("14–20 December 2026");
  });

  it("computes real month lengths and leap-year February correctly", () => {
    const dec = monthCalendarDays(0, "2026-12-18", "2026-12-18");
    expect(dec.days).toHaveLength(31);
    expect(dec.monthLabel).toContain("2026");

    const feb2024 = monthCalendarDays(0, "2024-02-10", "2026-12-18");
    expect(feb2024.days).toHaveLength(29);
  });

  it("builds trailing 7 days and handles date arithmetic cleanly", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    const last7 = lastNDates(7, "2026-12-18");
    expect(last7).toHaveLength(7);
    expect(last7[0]?.iso).toBe("2026-12-12");
    expect(last7[6]?.iso).toBe("2026-12-18");
  });
});

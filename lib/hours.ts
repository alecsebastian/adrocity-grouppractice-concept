import { practice } from "@/content/practice";

type ZonedNow = { dateKey: string; weekday: number; minutes: number };

const weekdayIndex: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// The first zoned Intl formatter loads timezone data, which costs a long task on slow
// phones. US zones follow one fixed DST rule, so they are computed directly; any other
// zone falls back to Intl, cached per zone.
const usStandardOffset: Record<string, number> = {
  "America/New_York": -5,
  "America/Chicago": -6,
  "America/Denver": -7,
  "America/Los_Angeles": -8,
};
const shortDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const pad = (n: number) => String(n).padStart(2, "0");

/** UTC ms of the nth Sunday of a month at 2:00 local standard or daylight time. */
function nthSundayUtc(year: number, month: number, n: number, hourUtc: number) {
  const first = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const day = 1 + ((7 - first) % 7) + (n - 1) * 7;
  return Date.UTC(year, month, day, hourUtc);
}

function usZoned(date: Date, std: number): Intl.DateTimeFormatPart[] {
  const y = date.getUTCFullYear();
  // DST runs from the second Sunday of March, 2:00 standard, to the first Sunday of November, 2:00 daylight.
  const start = nthSundayUtc(y, 2, 2, 2 - std);
  const end = nthSundayUtc(y, 10, 1, 2 - (std + 1));
  const t = date.getTime();
  const offset = t >= start && t < end ? std + 1 : std;
  const d = new Date(t + offset * 3600_000);
  const part = (type: Intl.DateTimeFormatPartTypes, value: string) => ({ type, value });
  return [
    part("year", String(d.getUTCFullYear())),
    part("month", pad(d.getUTCMonth() + 1)),
    part("day", pad(d.getUTCDate())),
    part("weekday", shortDays[d.getUTCDay()]),
    part("hour", pad(d.getUTCHours())),
    part("minute", pad(d.getUTCMinutes())),
  ];
}

const formatters = new Map<string, Intl.DateTimeFormat>();
function zonedParts(date: Date, timeZone: string): Intl.DateTimeFormatPart[] {
  const std = usStandardOffset[timeZone];
  if (std !== undefined) return usZoned(date, std);
  let f = formatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
    formatters.set(timeZone, f);
  }
  return f.formatToParts(date);
}

/** Current wall-clock time in the practice timezone, independent of the visitor's zone. */
export function zonedNow(date: Date = new Date(), timeZone: string = practice.timeZone): ZonedNow {
  const parts = zonedParts(date, timeZone);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return {
    dateKey: `${get("year")}-${get("month")}-${get("day")}`,
    weekday: weekdayIndex[get("weekday")],
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

export function formatMinutes(m: number) {
  const h = Math.floor(m / 60);
  const min = m % 60;
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(min).padStart(2, "0")} ${suffix}`;
}

function addDays(dateKey: string, n: number) {
  const d = new Date(`${dateKey}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function isWorkday(dateKey: string, weekday: number) {
  return (practice.hours.days as readonly number[]).includes(weekday) && !(practice.holidays as readonly string[]).includes(dateKey);
}

function dayLabel(offset: number, weekday: number) {
  if (offset === 0) return "today";
  if (offset === 1) return "tomorrow";
  return weekdayNames[weekday];
}

export type PhoneStatus = {
  open: boolean;
  short: string;
  long: string;
  nextIntake: string;
};

/** Honest phone-hours status and the next intake call window. */
export function phoneStatus(date: Date = new Date()): PhoneStatus {
  const now = zonedNow(date);
  const { openMinutes, closeMinutes } = practice.hours;
  const openToday = isWorkday(now.dateKey, now.weekday);
  const open = openToday && now.minutes >= openMinutes && now.minutes < closeMinutes;

  // Find next opening.
  let nextOpen = "";
  for (let i = 0; i < 10; i++) {
    const key = addDays(now.dateKey, i);
    const wd = (now.weekday + i) % 7;
    if (!isWorkday(key, wd)) continue;
    if (i === 0 && now.minutes >= openMinutes) continue;
    nextOpen = `${dayLabel(i, wd)} at ${formatMinutes(openMinutes)}`;
    break;
  }

  // Find next intake window (needs at least 10 minutes notice).
  let nextIntake = "";
  for (let i = 0; i < 10 && !nextIntake; i++) {
    const key = addDays(now.dateKey, i);
    const wd = (now.weekday + i) % 7;
    if (!isWorkday(key, wd)) continue;
    const slot = practice.intakeWindows.find((w) => i > 0 || w > now.minutes + 10);
    if (slot !== undefined) nextIntake = `${dayLabel(i, wd)}, ${formatMinutes(slot)}`;
  }

  return {
    open,
    short: open ? `Open until ${formatMinutes(closeMinutes)}` : "Phones closed",
    long: open
      ? `Phones open until ${formatMinutes(closeMinutes)} Eastern`
      : `Phones open ${nextOpen}. Leave a message any time.`,
    nextIntake: `Next intake calls: ${nextIntake}`,
  };
}

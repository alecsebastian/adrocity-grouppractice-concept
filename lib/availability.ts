import type { Clinician, Availability } from "@/content/clinicians";
import { zonedNow, formatMinutes } from "./hours";
import { practice } from "@/content/practice";

export type Slot = { id: string; dateKey: string; day: string; date: string; minutes: number; label: string; taken: boolean };
export type DaySlots = { dateKey: string; day: string; date: string; slots: Slot[] };

// Deterministic per clinician and date so the strip is stable between renders.
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

const bands: Record<Exclude<Availability, "friday">, number[]> = {
  morning: [9 * 60, 10 * 60, 11 * 60],
  afternoon: [13 * 60, 14 * 60, 15 * 60 + 30],
  evening: [17 * 60, 18 * 60, 19 * 60],
};

const short = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** The next five working days of fictional openings for a clinician. */
export function weekOfSlots(c: Clinician, from: Date = new Date()): DaySlots[] {
  const now = zonedNow(from);
  const days: DaySlots[] = [];
  let offset = 1;
  while (days.length < 5 && offset < 14) {
    const d = new Date(`${now.dateKey}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + offset);
    const key = d.toISOString().slice(0, 10);
    const wd = d.getUTCDay();
    offset++;
    if (wd === 0 || wd === 6 || (practice.holidays as readonly string[]).includes(key)) continue;
    const times = (Object.keys(bands) as (keyof typeof bands)[])
      .filter((b) => c.availability.includes(b) || (wd === 5 && c.availability.includes("friday") && b !== "evening"))
      .flatMap((b) => bands[b]);
    const slots = times
      .filter((m) => hash(`${c.slug}${key}${m}`) > 0.42)
      .map((m) => ({
        id: `${key}-${m}`,
        dateKey: key,
        day: short[wd],
        date: String(d.getUTCDate()),
        minutes: m,
        label: formatMinutes(m),
        taken: c.accepting === "waitlist" || hash(`${key}${c.slug}t${m}`) > (c.accepting === "limited" ? 0.45 : 0.78),
      }));
    days.push({ dateKey: key, day: short[wd], date: String(d.getUTCDate()), slots });
  }
  return days;
}

export function openSlotCount(c: Clinician, from?: Date) {
  return weekOfSlots(c, from).reduce((n, d) => n + d.slots.filter((s) => !s.taken).length, 0);
}

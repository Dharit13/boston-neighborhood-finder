import type { CityEvent } from "./cityEvents";

export function bostonDate(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
}

// Work with calendar days after converting to Boston time. A DST change should
// never shift an event to yesterday or make us skip a day in the schedule.
function addDays(date: string, days: number) {
  const day = new Date(date);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}

export function nextOccurrence(event: CityEvent, today: string, weekend = false) {
  let start = today;
  let end = event.endDate ?? event.date;
  if (weekend) {
    const untilSunday = (7 - new Date(today).getUTCDay()) % 7;
    const sunday = addDays(today, untilSunday);
    if (sunday < end) end = sunday;
    if (untilSunday > 2) start = addDays(sunday, -2);
  }
  if (event.date > start) start = event.date;
  for (let day = start; day <= end; day = addDays(day, 1)) {
    if (!event.weekdays || event.weekdays.includes(new Date(day).getUTCDay())) return day;
  }
  return null;
}

export function upcoming(events: CityEvent[], today: string, weekend = false) {
  return events.flatMap(event => {
    const next = nextOccurrence(event, today, weekend);
    return next ? [{ ...event, next }] : [];
  }).sort((a, b) => a.next.localeCompare(b.next));
}

export function formatDay(date: string, full = false) {
  return new Date(date).toLocaleDateString("en-US", {
    timeZone: "UTC", month: full ? "long" : "short", day: "numeric",
    ...(full ? { weekday: "long", year: "numeric" } : {}),
  });
}

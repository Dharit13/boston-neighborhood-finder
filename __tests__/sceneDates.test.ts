import { cityEvents, type CityEvent } from "@/lib/cityEvents";
import { thriftShops } from "@/lib/cityThrift";
import { bostonDate, formatDay, nextOccurrence, upcoming } from "@/lib/sceneDates";

function event(date: string, endDate?: string, weekdays?: number[]): CityEvent {
  return {
    id: date, date, endDate, weekdays,
    title: "Open studio", category: "Arts", venue: "Gallery", when: "Noon",
    price: "Free", free: true, note: "Drop in.", url: "https://example.com/",
  };
}

describe("Boston calendar days", () => {
  it.each([
    ["2027-01-01T04:59:59Z", "2026-12-31"],
    ["2027-01-01T05:00:00Z", "2027-01-01"],
    // Midnight after the 23-hour spring day and the 25-hour fall day.
    ["2027-03-15T03:59:59Z", "2027-03-14"],
    ["2027-03-15T04:00:00Z", "2027-03-15"],
    ["2027-11-08T04:59:59Z", "2027-11-07"],
    ["2027-11-08T05:00:00Z", "2027-11-08"],
  ])("converts %s to %s in Boston", (instant, expected) => {
    expect(bostonDate(new Date(instant))).toBe(expected);
  });

  it("formats a calendar date without shifting it back into the prior year", () => {
    expect(formatDay("2027-01-01")).toBe("Jan 1");
    expect(formatDay("2027-01-01", true)).toBe("Friday, January 1, 2027");
  });
});

describe("city event schedules", () => {
  it("sorts by the next visit, includes the final day and drops expired events", () => {
    const events = [
      event("2026-12-10", "2026-12-31", [0]),
      event("2026-12-15"),
      event("2026-12-17"),
      event("2026-12-14", "2026-12-16"),
    ];
    expect(upcoming(events, "2026-12-16").map(e => e.next)).toEqual([
      "2026-12-16", "2026-12-17", "2026-12-20",
    ]);
    expect(upcoming(events, "2026-12-17").map(e => e.next)).toEqual([
      "2026-12-17", "2026-12-20",
    ]);
  });

  it.each([
    ["2026-12-15", ["2026-12-18", "2026-12-19", "2026-12-20"]],
    ["2026-12-18", ["2026-12-18", "2026-12-19", "2026-12-20"]],
    ["2026-12-19", ["2026-12-19", "2026-12-20"]],
    ["2026-12-20", ["2026-12-20"]],
    ["2026-12-21", ["2026-12-25"]],
  ] as const)("limits the weekend to the remaining Friday–Sunday dates as of %s", (today, expected) => {
    const dates = [17, 18, 19, 20, 21, 25].map(day => event(`2026-12-${day}`));
    expect(upcoming(dates, today, true).map(e => e.next)).toEqual(expected);
  });

  it("advances a repeating event across New Year without leaking later dates into Sunday", () => {
    const recurring = event("2026-12-24", "2027-01-03", [4, 6]);
    expect(nextOccurrence(recurring, "2026-12-15")).toBe("2026-12-24");
    expect(nextOccurrence(recurring, "2026-12-24", true)).toBe("2026-12-26");
    expect(nextOccurrence(recurring, "2026-12-27", true)).toBeNull();
    expect(nextOccurrence(recurring, "2026-12-27")).toBe("2026-12-31");
    expect(nextOccurrence(recurring, "2027-01-03")).toBeNull();
  });

  it.each([
    ["2027-03-12", "2027-03-14"],
    ["2027-11-05", "2027-11-07"],
  ])("finds Sunday exactly once across the clock change after %s", (friday, sunday) => {
    const market = event(friday, sunday, [0]);
    expect(upcoming([market], friday, true).map(e => e.next)).toEqual([sunday]);
    expect(nextOccurrence(market, sunday, true)).toBe(sunday);
  });
});

describe("city guide listings", () => {
  it("has distinct identifiers and secure destination links", () => {
    const listings = [...cityEvents, ...thriftShops];
    expect(new Set(listings.map(item => item.id)).size).toBe(listings.length);
    for (const item of listings) expect(new URL(item.url).protocol).toBe("https:");
  });

  it("gives each event at least one valid date and a consistent free filter", () => {
    for (const item of cityEvents) {
      for (const day of [item.date, item.endDate ?? item.date]) {
        expect(new Date(day).toISOString().slice(0, 10)).toBe(day);
      }
      expect(nextOccurrence(item, item.date)).not.toBeNull();
      expect(item.free).toBe(item.price === "Free");
    }
  });
});

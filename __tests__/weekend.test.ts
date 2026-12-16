import { existsSync } from "node:fs";
import { createWeekend, weekendDates, weekendLabel } from "@/lib/weekend";
import { weekendRoutes } from "@/lib/weekendRoutes";

function plan(query = "", today = "2026-12-15T17:00:00Z") {
  const dates = weekendDates(new Date(today));
  return createWeekend(weekendRoutes, new URLSearchParams(query), dates[0]);
}

it("chooses a full upcoming weekend by Boston time, including across DST and New Year", () => {
  expect(weekendDates(new Date("2026-12-19T04:30:00Z")).slice(0, 3)).toEqual(["2026-12-19", "2026-12-26", "2027-01-02"]);
  expect(weekendDates(new Date("2026-12-19T14:00:00Z"))[0]).toBe("2026-12-19");
  expect(weekendDates(new Date("2026-12-19T20:00:00Z"))[0]).toBe("2026-12-26");
  expect(weekendDates(new Date("2026-12-20T17:00:00Z"))[0]).toBe("2026-12-26");
  expect(weekendDates(new Date("2027-03-13T03:00:00Z")).slice(0, 2)).toEqual(["2027-03-13", "2027-03-20"]);
  expect(weekendLabel("2028-12-30")).toContain("30");
  expect(weekendLabel("2028-09-30")).toContain("Oct");
  expect(weekendLabel("2026-12-19")).toEqual("Dec 19–20, 2026");
});

it("keeps the exact dates, destinations, pace and prices from a saved plan, even after its weekend", () => {
  const selected = plan("sat=fenway&sun=harvard&date=2026-12-26&pace=easy&budget=low");
  const restored = plan(selected.href.split("?")[1], "2027-01-05T14:00:00Z");
  expect(restored).toEqual(selected);
  expect(restored.days.map(day => day.id)).toEqual(["fenway", "harvard"]);
  expect(restored.days.map(day => day.date)).toEqual(["2026-12-26", "2026-12-27"]);
  expect(restored.days[0].stops).toHaveLength(3);
  expect(restored.total).toBeLessThan(60);
  expect(restored.id).not.toEqual(plan("sat=fenway&sun=harvard&date=2026-12-26").id);
});

it("rejects malformed and impossible dates, unknown themes and duplicate destinations", () => {
  for (const date of ["bad", "2026-12-20", "2026-02-31", "9999-12-31"]) {
    const selected = plan("sat=seaport&sun=seaport&date=" + date);
    expect(selected.date).toBe("2026-12-19");
    expect(selected.days[0].id).not.toBe(selected.days[1].id);
  }
  expect(plan("sat=constructor&sun=unknown&pace=no&budget=anything")).toEqual(plan());
});

it("keeps every route within budget including both subway rides and maps each ordered stop", () => {
  for (const route of weekendRoutes) {
    expect(existsSync("public" + route.photo.src)).toBe(true);
    for (const pace of ["easy", "full"]) {
      for (const budget of ["low", "regular"]) {
        const { days, total } = plan(`sat=${route.id}&pace=${pace}&budget=${budget}`);
        const day = days[0];
        expect(day.stops).toHaveLength(pace === "easy" ? 3 : 4);
        expect(day.cost).toBeLessThan(budget === "low" ? 30 : 60);
        expect(day.cost).toBeCloseTo(4.80 + day.stops.reduce((sum, stop) => sum + stop.price, 0));
        expect(total).toBeCloseTo(day.cost + days[1].cost);
        const map = new URL(day.walk);
        expect(map.searchParams.get("travelmode")).toBe("walking");
        expect(map.searchParams.get("waypoints")?.split("|")).toHaveLength(day.stops.length - 2);
        day.stops.forEach(stop => {
          expect(stop.url).toMatch(/^https:\/\//);
          expect(stop.walk).toBeGreaterThan(0);
        });
      }
    }
  }
});

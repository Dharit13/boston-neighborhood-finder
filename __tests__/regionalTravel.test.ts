import { MBTA_STOPS } from "@/lib/mbtaStops";
import { regionalTravel } from "@/lib/regionalTravel";
import neighborhoods from "@/public/data/neighborhoods.json";

describe("regional travel from neighborhood centers", () => {
  it("provides three geocoded destinations and official links for every guide", () => {
    expect(neighborhoods).toHaveLength(44);
    for (const { centroid } of neighborhoods) {
      const { airport, amtrak, commuterRail } = regionalTravel(centroid);
      for (const stop of [airport, amtrak, commuterRail]) {
        expect(stop.miles).toBeGreaterThan(0);
        expect(stop.miles).toBeLessThan(20);
        expect(Number.isFinite(stop.lat)).toBe(true);
        expect(Number.isFinite(stop.lng)).toBe(true);
      }
      expect(airport.name).toMatch(/^Logan Terminal [ABCE]$/);
      expect(airport.url).toMatch(/^https:\/\/www\.massport\.com\//);
      expect(amtrak.url).toMatch(/^https:\/\/www\.amtrak\.com\/stations\/[a-z]{3}$/);
      expect(commuterRail.url).toMatch(/^https:\/\/www\.mbta\.com\/stops\/place-/);
      expect(amtrak.routes.length).toBeGreaterThan(0);
      expect(commuterRail.routes.length).toBeGreaterThan(0);
    }
  });

  it("measures to the Logan terminal curbs, including both sides of B", () => {
    for (const id of ["17091", "27092", "17093", "17094", "17095"]) {
      const curb = MBTA_STOPS[id];
      expect(regionalTravel(curb).airport).toMatchObject({
        name: "Logan " + curb.name.split(" ").slice(0, 2).join(" "),
        miles: 0,
      });
    }
    expect(regionalTravel(MBTA_STOPS["place-aport"]).airport.miles).toBeGreaterThan(0.5);
  });

  it("returns unrounded straight-line distances and distinct rail services in Inman Square", () => {
    const { airport, amtrak, commuterRail } = regionalTravel({ lat: 42.3738, lng: -71.1001 });
    expect(airport.name).toBe("Logan Terminal E");
    expect(airport.miles).toBeCloseTo(4.091, 3);
    expect(amtrak).toMatchObject({ name: "North Station", routes: ["Downeaster"] });
    expect(amtrak.miles).toBeCloseTo(2.057, 3);
    expect(commuterRail).toMatchObject({ name: "Porter", routes: ["Fitchburg"] });
    expect(commuterRail.miles).toBeCloseTo(1.401, 3);
  });

  it.each([
    ["financial-district", "South Station", "South Station"],
    ["fenway-kenmore", "Back Bay", "Lansdowne"],
    ["hyde-park", "Route 128", "Hyde Park"],
    ["waltham", "Back Bay", "Waltham"],
  ])("finds the closest Amtrak and Commuter Rail stations in %s", (id, intercity, local) => {
    const { centroid } = neighborhoods.find(n => n.id === id)!;
    const { amtrak, commuterRail } = regionalTravel(centroid);
    expect(amtrak.name).toBe(intercity);
    expect(commuterRail.name).toBe(local);
  });
});

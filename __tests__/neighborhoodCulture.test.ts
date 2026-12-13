import neighborhoodsData from "@/public/data/neighborhoods.json";
import { getNeighborhoodCulture } from "@/lib/neighborhoodCulture";
import { parsePlaceEntry } from "@/components/neighborhood/BrandMark";
import { getMbtaOfficialUrl } from "@/components/ui/TransitDepartureBadge";

describe("neighborhoodCulture & BrandMark", () => {
  it("provides distinct personality, buildings, farmers market schedule, commuter rail, and clickable venues for all 44 neighborhoods", () => {
    expect(neighborhoodsData).toHaveLength(44);

    for (const n of neighborhoodsData) {
      const culture = getNeighborhoodCulture(n.id, n.name);
      expect(culture.persona.length).toBeGreaterThan(8);
      expect(culture.editorialHeadline.length).toBeGreaterThan(20);
      expect(culture.communities.length).toBeGreaterThanOrEqual(1);
      for (const c of culture.communities) {
        expect(c.url).toMatch(/^https:\/\//);
      }

      expect(culture.farmersMarket.name.length).toBeGreaterThan(4);
      expect(culture.farmersMarket.schedule.length).toBeGreaterThan(4);
      expect(culture.farmersMarket.url).toMatch(/^https:\/\//);

      expect(culture.commuterRail.station.length).toBeGreaterThan(4);
      expect(culture.commuterRail.url).toMatch(/^https:\/\/www\.mbta\.com\//);

      expect(culture.venues.length).toBeGreaterThanOrEqual(1);
      for (const v of culture.venues) {
        expect(v.url).toMatch(/^https:\/\//);
      }
    }
  });

  it("resolves official brand links and walk times for gyms and groceries", () => {
    const hb = parsePlaceEntry(
      "The Handle Bar · 107 Canal St (~4 min walk)",
      "gym"
    );
    expect(hb.name).toBe("The Handle Bar");
    expect(hb.locationNote).toBe("107 Canal St");
    expect(hb.walkTime).toBe("~4 min walk");
    expect(hb.url).toBe("https://thehandlebarstudios.com/");

    const sc = parsePlaceEntry("[solidcore] · 106 Beverly St (~5 min walk)", "gym");
    expect(sc.url).toBe("https://solidcore.co/ma/boston/");

    const tj = parsePlaceEntry("Trader Joe's · Boylston St (~5 min walk)", "grocery");
    expect(tj.url).toBe("https://www.traderjoes.com/");
  });

  it("returns official MBTA schedule URLs for transit lines", () => {
    expect(getMbtaOfficialUrl("red")).toBe(
      "https://www.mbta.com/schedules/Red/line"
    );
    expect(getMbtaOfficialUrl("silver")).toBe(
      "https://www.mbta.com/schedules/silver"
    );
  });
});

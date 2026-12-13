import fs from "node:fs";
import path from "node:path";
import type { Neighborhood } from "@/lib/types";
import {
  NEIGHBORHOOD_EXTRAS,
  applyHobbyBonus,
} from "@/lib/neighborhoodExtras";

describe("neighborhoodExtras coverage & hobby bonus", () => {
  const raw = fs.readFileSync(
    path.join(process.cwd(), "public/data/neighborhoods.json"),
    "utf8"
  );
  const neighborhoods: Neighborhood[] = JSON.parse(raw);

  it("covers all 44 neighborhoods with groceries, gyms, landlord, and street reality", () => {
    expect(neighborhoods).toHaveLength(44);
    for (const n of neighborhoods) {
      const extra = NEIGHBORHOOD_EXTRAS[n.id];
      expect(extra).toBeDefined();
      expect(extra.groceries.length).toBeGreaterThan(0);
      expect(extra.gyms.length).toBeGreaterThan(0);
      expect(extra.landlordReality.length).toBeGreaterThan(20);
      expect(extra.streetReality.length).toBeGreaterThan(20);
    }
  });

  it("boosts West End for runners and Somerville Union Sq for arts", () => {
    expect(applyHobbyBonus(70, ["running"], "west-end")).toBeGreaterThan(70);
    expect(applyHobbyBonus(70, ["arts"], "somerville-union")).toBeGreaterThan(
      70
    );
    expect(applyHobbyBonus(0, ["running"], "west-end")).toBe(0);
  });
});

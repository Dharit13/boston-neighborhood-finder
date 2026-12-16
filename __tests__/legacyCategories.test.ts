import { getLegacyCategory } from "@/lib/legacyCategories";

it("matches the city's published names across accents, apostrophes and spacing", () => {
  expect(getLegacyCategory("  Wally's Café ")).toBe("Bars & nightlife");
  expect(getLegacyCategory("Gary Drug\u00a0Co.")).toBe("Shops");
  expect(getLegacyCategory("RINCON CARIBENO")).toBe("Restaurants");
  expect(getLegacyCategory("William Browne and Sons")).toBe("Services");
  expect(getLegacyCategory("Daniel’s Bakery")).toBe("Bakeries & cafés");
  expect(getLegacyCategory("DJ's Market")).toBe("Markets");
  expect(getLegacyCategory("El Mundo")).toBe("Arts & culture");
});

it("leaves unknown names unclassified even if they contain a familiar name or type", () => {
  expect(getLegacyCategory("Wally’s Cafe Annex")).toBeUndefined();
  expect(getLegacyCategory("Neighborhood Bakery")).toBeUndefined();
  expect(getLegacyCategory("")).toBeUndefined();
});

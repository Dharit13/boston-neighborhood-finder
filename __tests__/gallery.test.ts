import { MBTA_STOPS } from "@/lib/mbtaStops";
import { filterGallery } from "@/lib/gallery";
import { galleryCards } from "@/lib/galleryData";

const defaults = {
  query: "",
  category: "all",
  sort: "featured",
  maxRent: null,
  line: "all",
} as const;

describe("neighborhood gallery", () => {
  it("shows all 44 guides once and preserves the curated order", () => {
    const cards = filterGallery(galleryCards, defaults);
    expect(cards).toHaveLength(44);
    expect(new Set(cards.map((c) => c.id)).size).toBe(44);
    expect(cards.slice(0, 9).map((c) => c.id)).toEqual([
      "beacon-hill", "back-bay", "north-end", "cambridge-harvard", "seaport",
      "jamaica-plain", "south-end", "fenway-kenmore", "cambridge-kendall",
    ]);
  });

  it("gives each featured photo a distinct, short introduction", () => {
    const intros = galleryCards.map(card => card.intro);
    expect(new Set(intros).size).toBe(galleryCards.length);
    for (const intro of intros) {
      expect(intro).toMatch(/^\S.+\.$/);
      expect(intro.length).toBeLessThanOrEqual(115);
    }
  });

  it("uses the namesake station when available and leaves bus-only areas without a station", () => {
    expect(galleryCards.find((c) => c.id === "back-bay")?.stops[0]).toMatchObject({
      name: "Back Bay", lines: ["orange"], walkMinutes: expect.any(Number),
    });
    expect(galleryCards.find((c) => c.id === "roslindale")?.stops).toEqual([]);
  });

  it.each([
    ["financial-district", "State", ["orange", "blue"]],
    ["downtown-crossing", "Downtown Crossing", ["red", "orange"]],
    ["north-end", "Haymarket", ["orange", "green"]],
    ["west-end", "North Station", ["orange", "green"]],
    ["brookline", "Coolidge Corner", ["green"]],
    ["mattapan", "Mattapan", ["mattapan"]],
    ["milton", "Milton", ["mattapan"]],
  ])("features the correct interchange or local stop for %s", (id, name, lines) => {
    expect(galleryCards.find(card => card.id === id)?.stops[0]).toMatchObject({ name, lines });
  });

  it("keeps every station searchable once and maps each non-bus filter to a stop", () => {
    for (const card of galleryCards) {
      expect(new Set(card.stops.map(s => s.name)).size).toBe(card.stops.length);
      for (const stop of card.stops) {
        expect(stop.walkMinutes).toBeGreaterThan(0);
        expect(new Set(stop.lines).size).toBe(stop.lines.length);
      }
      expect(new Set(card.stops.flatMap(s => s.lines))).toEqual(new Set(card.lines.filter(l => l !== "bus")));
    }
    const search = (query: string) => filterGallery(galleryCards, { ...defaults, query }).map(c => c.id);
    expect(search("Copley")).toContain("back-bay");
    expect(search("Park Street")).toEqual(expect.arrayContaining(["beacon-hill", "downtown-crossing"]));
    expect(search("Government Center")).toContain("financial-district");
    expect(search("Green Street")).toContain("jamaica-plain");
  });

  it.each([
    ["east-boston", "Airport", ["blue", "silver"]],
    ["financial-district", "South Station", ["red", "silver"]],
    ["downtown-crossing", "Park Street", ["red", "green"]],
    ["dorchester-south", "Ashmont", ["red", "mattapan"]],
  ])("preserves all lines when a secondary station is shown in %s", (id, name, lines) => {
    expect(galleryCards.find(c => c.id === id)?.stops.find(s => s.name === name)?.lines).toEqual(lines);
  });

  it.each([
    ["  nOrTh EnD ", "north-end"],
    ["Newbury Street", "back-bay"],
    ["Victorian Boulevards", "back-bay"],
    ["  COMMUNITY COLLEGE ", "charlestown"],
  ])("searches names, descriptions, personas and stations for %s", (query, id) => {
    const matches = filterGallery(galleryCards, { ...defaults, query });
    expect(matches.map((c) => c.id)).toContain(id);
    expect(matches.length).toBeLessThan(galleryCards.length);
  });

  it("combines category, inclusive rent cap and any served line, not just the primary station", () => {
    const options = { ...defaults, line: "blue", category: "nightlife", maxRent: 2700 } as const;
    const sample = galleryCards.slice(0, 9);
    expect(filterGallery(sample, options).map((c) => c.id)).toEqual(["north-end"]);
    expect(filterGallery(sample, { ...options, maxRent: 2699 })).toEqual([]);
    expect(filterGallery(sample, { ...options, category: "quiet" })).toEqual([]);
    expect(filterGallery(sample, { ...options, line: "red" })).toEqual([]);
  });

  it("keeps the original dashboard groups and rounds one-bedroom rent to dollars", () => {
    expect(galleryCards.find((c) => c.id === "south-end")?.rent).toBe(3196);
    expect(galleryCards.find((c) => c.id === "charlestown")?.categories)
      .toEqual(expect.arrayContaining(["quiet", "safest"]));
    expect(galleryCards.find((c) => c.id === "financial-district")?.categories)
      .toEqual(expect.arrayContaining(["transit", "urban"]));
    expect(filterGallery(galleryCards, { ...defaults, category: "value" })).toHaveLength(5);
  });

  it.each([
    ["rentAsc", "rent", 1], ["rentDesc", "rent", -1], ["walk", "walkScore", -1],
    ["transit", "transitScore", -1], ["safety", "safety", -1],
  ] as const)("sorts by %s without changing the featured order", (sort, field, direction) => {
    const original = galleryCards.slice();
    const sorted = filterGallery(galleryCards, { ...defaults, sort });
    expect(sorted).toHaveLength(44);
    expect(sorted.every((c, i) => i === 0 || direction * (c[field] - sorted[i - 1][field]) >= 0)).toBe(true);
    expect(galleryCards).toEqual(original);
  });
});

it("prioritizes an exact neighborhood name over another area with a matching station", () => {
  const matches = filterGallery(galleryCards, { ...defaults, query: "Downtown Crossing" });
  expect(matches[0].id).toBe("downtown-crossing");
  expect(matches.map(c => c.id)).toContain("financial-district");
});


it("only shows lines serving the given stop and uses rider-facing route numbers for local buses", () => {
  for (const card of galleryCards) {
    for (const stop of card.stops) {
      expect(stop.name).toBe(MBTA_STOPS[stop.id].name);
      expect(stop.lines).toEqual(MBTA_STOPS[stop.id].lines);
    }
    expect(card.busRoutes).not.toEqual(expect.arrayContaining([expect.stringMatching(/^(741|742|743|746|749|751)$/)]));
  }
});

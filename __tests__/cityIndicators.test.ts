import snapshot from "@/lib/citySeries.json";

it("aligns each of the three supporting indicators to the complete years of every report", () => {
  for (const { years, values, indicators } of Object.values(snapshot.series)) {
    expect(values).toHaveLength(years.length);
    expect(indicators).toHaveLength(3);
    expect(new Set(indicators.map(field => field.label)).size).toBe(3);
    for (const field of indicators) {
      expect(field.values).toHaveLength(years.length);
      expect(field.values.every(Number.isFinite)).toBe(true);
      expect(["count", "percent", "usd", "thousands", "billions"]).toContain(field.unit);
    }
  }
});

it("keeps citywide counts separate from district data and preserves the published units", () => {
  const { series } = snapshot;
  const measures = (slug: keyof typeof series, year: number) =>
    series[slug].indicators.map(item => [item.unit, item.values[series[slug].years.indexOf(year)]]);
  expect(measures("crime", 2025)).toContainEqual(["count", 38197]);
  expect(measures("fire", 2024)).toContainEqual(["count", 25931]);
  expect(measures("earnings", 2025)).toEqual([["count", 25397], ["thousands", 90.6], ["billions", 2.41]]);
  expect(measures("building-permits", 2025)).toContainEqual(["usd", 12463006184]);
  expect(measures("food-safety", 2025)).toContainEqual(["percent", 40.3]);
  const safety = series["vision-zero"];
  expect(safety.years.map((_, i) => safety.indicators.reduce((sum, item) => sum + item.values[i], 0)))
    .toEqual(safety.values);
});

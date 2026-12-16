/** @jest-environment node */

import { GET } from "@/app/api/today/route";
import { localHeadlines, readBikes, readGas, readService, readWeather } from "@/lib/today";

const now = Date.parse("2026-12-16T00:31:00Z"); // Still Tuesday in Boston.
const observation = { properties: {
  timestamp: "2026-12-15T23:54:00Z",
  temperature: { unitCode: "wmoUnit:degC", value: 0 },
  windSpeed: { unitCode: "wmoUnit:km_h-1", value: 16 },
  textDescription: "Clear",
} };
const prices = `
  <div class="average-price--blue"><span>Price as of<br>12/15/26</span></div>
  <h3>Worcester</h3><div><table><tr><td>Current Avg.</td><td>$3.20</td></tr></table></div>
  <h3>Boston (MA only)</h3><div><table>
    <thead><tr><th></th><th>Regular</th><th>Premium</th></tr></thead>
    <tbody><tr><td>Current Avg.</td><td>$3.4610</td><td>$4.32</td></tr>
    <tr><td>Week Ago Avg.</td><td>$3.5560</td><td>$4.50</td></tr></tbody>
  </table></div>`;

test("converts a zero degree Logan reading and rejects stale or missing observations", () => {
  expect(readWeather(observation, now)).toMatchObject({ temperatureF: 32, windMph: 10, conditions: "Clear" });
  expect(readWeather(observation, now + 6 * 3600_000)).toBeNull();
  expect(readWeather({ properties: { ...observation.properties, temperature: { value: null } } }, now)).toBeNull();
  expect(readWeather({}, now)).toBeNull();
});

test("selects Boston regular gasoline with its local publication date, never another metro or grade", () => {
  expect(readGas(prices, now)).toMatchObject({ gasPrice: 3.461, weekAgo: 3.556, gasDate: "2026-12-15" });
  expect(readGas(prices.replace("Boston", "Other"), now)).toBeNull();
  expect(readGas(prices.replace("Regular", "Diesel"), now)).toBeNull();
  expect(readGas(prices.replace("12/15/26", "12/10/26"), now)).toBeNull();
  expect(readGas(prices.replace("12/15/26", "12/16/26"), now)).toBeNull();
});

test("bike-share figures count only installed stations currently lending bikes", () => {
  const open = { is_installed: 1, is_renting: 1, num_bikes_available: 8 };
  const conditions = { last_updated: now / 1000, data: { stations: [
    open, { ...open, is_installed: 0 }, { ...open, is_renting: 0 }, { ...open, num_bikes_available: 0 },
  ] } };
  expect(readBikes(conditions, now)).toMatchObject({ bikes: 8, stations: 2 });
  expect(readBikes(conditions, now + 3600_000)).toBeNull();
});

test("distinguishes feed failure from no alerts and drops future and past diversions", () => {
  const record = (start: string, end?: string) => ({ id: start, attributes: {
    header: "Red Line disruption", informed_entity: [{ route: "Red" }], severity: 7,
    effect: "SUSPENSION", active_period: [{ start, end }],
  } });
  const data = [record("2026-12-14", "2026-12-15"), record("2026-12-15"), record("2026-12-19")];
  expect(readService({ data }, now)?.map(a => a.id)).toEqual(["2026-12-15"]);
  expect(readService({ data: [] }, now)).toEqual([]);
  expect(readService({ errors: ["unavailable"] }, now)).toBeNull();
  expect(readService({ data: [{}] }, now)).toBeNull();
});

test("the public teaser returns available data when one provider is down", async () => {
  jest.useFakeTimers().setSystemTime(now);
  const fetchMock = jest.spyOn(global, "fetch").mockImplementation(async url => {
    if (String(url).includes("aaa.com")) return new Response(prices);
    throw new Error("offline");
  });
  try {
    const response = await GET();
    expect(await response.json()).toEqual({
      temperatureF: null, gasRegion: "Boston metro (MA)", gasPrice: 3.461, gasDate: "2026-12-15",
    });
  } finally {
    fetchMock.mockRestore();
    jest.useRealTimers();
  }
});


test("the local news digest skips unrelated national stories and future publication times", () => {
  const story = (title: string, date = now) => ({
    title, url: "https://www.wbur.org/news/2026/12/15/item", publishedAt: new Date(date).toISOString(), source: "WBUR",
  });
  const result = localHeadlines({
    WBUR: [story("National election results"), story("A new MBTA stop"), story("Boston forecast", now + 5000)],
    "City Hall": [story("Library opens", now - 6000)],
  }, new Date(now));
  expect(result.map(item => item.title)).toEqual(["A new MBTA stop", "Library opens"]);
});

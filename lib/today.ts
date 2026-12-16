import { load } from "cheerio/slim";
import { filterAndNormalizeAlerts, mapLinesToRoutes } from "./mbtaAlerts";
import { bostonDate } from "./sceneDates";
import type { MbtaLine, NewsItem } from "./types";

export const gasRegion = "Boston metro (MA)";
export const todaySources = {
  weather: "https://forecast.weather.gov/MapClick.php?lat=42.36&lon=-71.06",
  observations: "https://forecast.weather.gov/data/obhistory/KBOS.html",
  gas: "https://gasprices.aaa.com/?state=MA",
  bikes: "https://account.bluebikes.com/map",
  stations: "https://bluebikes.com/system-data",
  service: "https://www.mbta.com/alerts",
};

const lines: MbtaLine[] = ["red", "mattapan", "orange", "blue", "green", "silver"];
const alertsQuery = new URLSearchParams({
  "filter[route]": mapLinesToRoutes(lines).join(","),
  "filter[severity]": "3,4,5,6,7,8,9,10",
  "filter[activity]": "BOARD,EXIT,RIDE",
});

type Measurement = { unitCode?: string; value?: number | null };
type Observation = { properties?: {
  timestamp?: string; temperature?: Measurement; textDescription?: string; windSpeed?: Measurement;
} };

export function readWeather(data: Observation, now: number) {
  const obs = data?.properties;
  const temp = obs?.temperature;
  const wind = obs?.windSpeed;
  const time = Date.parse(obs?.timestamp ?? "");
  if (!Number.isFinite(time) || time > now || now - time > 3 * 3600_000 ||
    temp?.unitCode !== "wmoUnit:degC" || typeof temp.value !== "number" || !Number.isFinite(temp.value)) return null;
  return {
    temperatureF: Math.round(temp.value * 1.8 + 32),
    weatherTime: new Date(time).toISOString(),
    conditions: typeof obs?.textDescription === "string" ? obs.textDescription.trim() : "",
    windMph: wind?.unitCode === "wmoUnit:km_h-1" && typeof wind.value === "number" && wind.value >= 0
      ? Math.round(wind.value / 1.609344) : null,
  };
}

export function readGas(html: string, now: number) {
  const $ = load(html);
  // Scope both price and date to the appropriate state and metro. The first
  // table is statewide, and AAA includes several other cities on the same page.
  const match = $(".average-price--blue span").first().text().match(/(\d{1,2})\/(\d{1,2})\/(\d{4}|\d{2})\b/);
  if (!match) return null;
  const gasDate = [match[3].padStart(4, "20"), match[1].padStart(2, "0"), match[2].padStart(2, "0")].join("-");
  const age = Date.parse(bostonDate(new Date(now))) - Date.parse(gasDate);
  if (!Number.isFinite(age) || age < 0 || age > 2 * 86_400_000 || new Date(gasDate).toISOString().slice(0, 10) !== gasDate) return null;
  const table = $("h3").filter((_, heading) => /^Boston \(MA only\)$/i.test($(heading).text().trim()))
    .first().next().find("table").first();
  if (table.find("thead th").eq(1).text().trim() !== "Regular") return null;
  function regular(label: string) {
    const row = table.find("tbody tr").filter((_, el) => $(el).find("td").first().text().trim() === label);
    const value = row.first().find("td").eq(1).text().trim().match(/^\$(\d+\.\d{2,4})$/);
    return value && Number(value[1]) > 0 ? Number(value[1]) : null;
  }
  const gasPrice = regular("Current Avg.");
  return gasPrice === null ? null : { gasPrice, gasDate, weekAgo: regular("Week Ago Avg.") };
}

type Stations = {
  last_updated?: number;
  data?: { stations?: { is_installed?: number; is_renting?: number; num_bikes_available?: number }[] };
};

export function readBikes(feed: Stations, now: number) {
  const time = (feed?.last_updated ?? 0) * 1000;
  if (!Array.isArray(feed?.data?.stations) || !Number.isFinite(time) || time > now || now - time > 15 * 60_000) return null;
  const open = feed.data.stations.filter(station => station?.is_installed === 1 && station.is_renting === 1 &&
    Number.isInteger(station.num_bikes_available) && (station.num_bikes_available ?? -1) >= 0);
  if (!open.length) return null;
  return {
    bikes: open.reduce((count, station) => count + (station.num_bikes_available ?? 0), 0),
    stations: open.length,
    updated: new Date(time).toISOString(),
  };
}

type ServiceFeed = { errors?: unknown[]; data?: { attributes?: { active_period?: { start?: string; end?: string | null }[] } }[] };

export function readService(feed: ServiceFeed, now: number) {
  if (!Array.isArray(feed?.data) || feed.errors?.length ||
      feed.data.some(alert => !Array.isArray(alert?.attributes?.active_period))) return null;
  // A single detour can have hundreds of separate evening-only windows.
  const data = feed.data.filter(alert => alert?.attributes?.active_period?.some(period =>
    period.start && Date.parse(period.start) <= now && (!period.end || Date.parse(period.end) > now)));
  return filterAndNormalizeAlerts({ data }, lines);
}

async function read<T>(url: string, seconds: number, parse: (response: Response) => Promise<T>) {
  try {
    const response = await fetch(url, {
      next: { revalidate: seconds },
      headers: { "User-Agent": "Greater Boston Guide (https://github.com/Dharit13/boston-neighborhood-finder)" },
      signal: AbortSignal.timeout(3500),
      redirect: "error",
    });
    if (!response.ok) return null;
    return await parse(response);
  } catch {
    // Each live source fails independently. Never substitute a sample number.
    return null;
  }
}

export const getWeather = () => read("https://api.weather.gov/stations/KBOS/observations/latest", 600,
  async res => readWeather(await res.json(), Date.now()));
export const getGas = () => read(todaySources.gas, 3600, async res => readGas(await res.text(), Date.now()));
export const getBikes = () => read("https://gbfs.bluebikes.com/gbfs/en/station_status.json", 120,
  async res => readBikes(await res.json(), Date.now()));
export const getService = () => read("https://api-v3.mbta.com/alerts?" + alertsQuery, 120, async res => {
  const date = res.headers.get("date");
  if (date && Date.now() - Date.parse(date) > 15 * 60_000) return null;
  return readService(await res.json(), Date.now());
});

// WBUR’s general feed also carries national coverage. Keep local reporting
// alongside City Hall announcements by checking both the headline and slug.
export function localHeadlines(feed: Record<string, NewsItem[]>, now = new Date()) {
  const local = /\b(?:Boston|Massachusetts|Mass|MBTA|BPS|Cambridge|Somerville|Brookline|Newton|Quincy|Medford|Chelsea|Everett|Revere|Malden|Braintree|Waltham|Watertown|Harvard|MIT|Northeastern|Fenway|Roxbury|Dorchester|Allston|Mattapan|Hyde Park|Jamaica Plain|Red Sox|Celtics|Bruins|Patriots)\b/i;
  const cutoff = now.toISOString();
  return Object.entries(feed).flatMap(([source, items]) =>
    items.filter(item => item.publishedAt <= cutoff &&
      (source === "City Hall" || local.test(item.title + " " + item.url)))
      .map(item => ({ ...item, source })))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 4);
}

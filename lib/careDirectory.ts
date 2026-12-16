import { hospitals } from "./careHospitals";
import { urgentCare } from "./careUrgent";
import coordinates from "./careCoordinates.json";
import { haversineMiles } from "./mbtaTransit";
import type { CareArea, CareResult, CareSite } from "./careTypes";

export const sites: CareResult[] = [...hospitals, ...urgentCare].map(site => {
  const point = (coordinates as Record<string, number[]>)[site.address];
  return point ? { ...site, point: [point[0], point[1]] } : site;
});

export type CareKind = "all" | CareSite["kind"];

function normalize(value: string) {
  return value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

export function findCare(query: string, kind: CareKind, near?: CareArea): CareResult[] {
  const terms = normalize(query).split(" ").filter(Boolean);
  return sites.filter(site => {
    if (kind !== "all" && site.kind !== kind) return false;
    const service = site.kind === "hospital" ? "hospital emergency department emergency room" : "urgent care walk in clinic";
    const pediatric = site.audience === "Children" ? "children kids pediatric" : "";
    const search = normalize([site.name, site.address, site.area, service, pediatric, ...(site.aliases ?? [])].join(" "));
    return terms.every(term => {
      if (term === "er" || term === "ed") return site.kind === "hospital";
      return search.includes(term);
    });
  }).map(site => {
    if (!near || !site.point) return site;
    const { lat, lng } = near.centroid;
    return { ...site, miles: haversineMiles(lat, lng, site.point[0], site.point[1]) };
  }).sort((a, b) => (a.miles ?? Infinity) - (b.miles ?? Infinity) || a.name.localeCompare(b.name, "en"));
}

export function directions(site: CareSite) {
  return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(site.address);
}

export function phoneHref(site: CareSite) {
  return "tel:+1" + site.phone.replace(/\D/g, "");
}

export const serviceLabel = { hospital: "Emergency department", urgent: "Urgent care" };

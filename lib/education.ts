import type { College } from "./colleges";

export type School = {
  name: string;
  city: string;
  address: string;
  sector: "Public" | "Charter" | "Private";
  grades: string;
  url: string;
  lat: number;
  lng: number;
};
export type Location = School | College;
export const grades = ["Pre-K", "K", ...Array.from({ length: 12 }, (_, i) => String(i + 1))];

// State profiles can skip grades, e.g. "Pre-K, 3–6".
export function offersGrade(ranges: string, grade: string) {
  const index = grades.indexOf(grade);
  return index >= 0 && ranges.split(", ").some(range => {
    const [first, last = first] = range.split("–");
    return grades.indexOf(first) <= index && index <= grades.indexOf(last);
  });
}

function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[.’']/g, "").trim();
}

export function filterLocations(locations: Location[], filters: {
  query: string; city: string; sector: string; level: string; ivy?: boolean;
}) {
  const { query, city, sector, level } = filters;
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return locations.filter(place => {
    if (filters.ivy && !("ivyLeague" in place && place.ivyLeague)) return false;
    if (city && place.city !== city) return false;
    if (sector && place.sector !== sector) return false;
    if (level && ("grades" in place ? !offersGrade(place.grades, level) : place.kind !== level)) return false;
    if (!terms.length) return true;
    const subjects = "kind" in place
      ? [place.kind, place.focus, place.knownFor, place.ivyLeague ? "Ivy League" : "", ...(place.aliases ?? [])]
      : [];
    const content = normalize([place.name, place.city, place.address, place.sector, ...subjects].join(" "));
    return terms.every(term => content.includes(term));
  });
}

export function directions(place: Location) {
  return "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(`${place.name}, ${place.address}, ${place.city}, MA`);
}

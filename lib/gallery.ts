import type { NeighborhoodStop } from "./neighborhoodTransit";
import type { MbtaLine, Region } from "./types";

export type Category = "all" | "value" | "transit" | "nightlife" | "quiet" | "urban" | "safest";
export type Sort = "featured" | "rentAsc" | "rentDesc" | "walk" | "transit" | "safety";

export interface GalleryCard {
  id: string;
  name: string;
  region: Region;
  description: string;
  intro: string;
  persona: string;
  rent: number;
  walkScore: number;
  transitScore: number;
  safety: number;
  lines: MbtaLine[];
  stops: NeighborhoodStop[];
  busRoutes: string[];
  categories: Category[];
}

export function galleryStop(card: GalleryCard, line: MbtaLine | "all", query: string) {
  const stops = line === "all" ? card.stops : card.stops.filter(s => s.lines.includes(line));
  const search = query.trim().toLowerCase();
  return stops.find(s => s.name.toLowerCase().includes(search)) ?? stops[0];
}

export function filterGallery(
  cards: GalleryCard[],
  options: {
    query: string;
    category: Category;
    sort: Sort;
    maxRent: number | null;
    line: MbtaLine | "all";
  }
): GalleryCard[] {
  const { category, sort, maxRent, line } = options;
  const query = options.query.trim().toLowerCase();
  const matches = cards.filter((card) => {
    if (category !== "all" && !card.categories.includes(category)) return false;
    if (maxRent !== null && card.rent > maxRent) return false;
    if (line !== "all" && !card.lines.includes(line)) return false;
    return !query || [card.name, card.description, card.persona, card.intro].some(text => text.toLowerCase().includes(query)) ||
      card.stops.some(s => (line === "all" || s.lines.includes(line)) && s.name.toLowerCase().includes(query));
  });

  switch (sort) {
    case "featured":
      if (!query) return matches;
      return matches.sort((a, b) =>
        Number(b.name.toLowerCase() === query) - Number(a.name.toLowerCase() === query)
      );
    case "rentAsc": return matches.sort((a, b) => a.rent - b.rent);
    case "rentDesc": return matches.sort((a, b) => b.rent - a.rent);
    case "walk": return matches.sort((a, b) => b.walkScore - a.walkScore);
    case "transit": return matches.sort((a, b) => b.transitScore - a.transitScore);
    case "safety": return matches.sort((a, b) => b.safety - a.safety);
  }
}

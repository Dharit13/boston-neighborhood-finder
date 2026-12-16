import { MBTA_STOPS } from "./mbtaStops";
import { haversineMiles } from "./mbtaTransit";
import type { MbtaLine, Neighborhood } from "./types";

export interface NeighborhoodStop {
  id: string;
  name: string;
  lines: MbtaLine[];
  walkMinutes?: number;
}

// A neighborhood's most recognizable connection can differ from its closest stop.
const featured: Record<string, string> = {
  "financial-district": "place-state",
  "downtown-crossing": "place-dwnxg",
  "west-end": "place-north",
  "north-end": "place-haecl",
  "charlestown": "place-ccmnl",
  "south-end": "place-bbsta",
  "mission-hill": "place-brmnl",
};

export function neighborhoodStops(n: Neighborhood): NeighborhoodStop[] {
  const stops = new Map<string, NeighborhoodStop>();
  for (const { stopId, name, line } of n.mbtaStations) {
    const previous = stops.get(stopId);
    const station = MBTA_STOPS[stopId];
    if (previous) {
      // A refreshed neighborhood may include a new stop ahead of the next map update.
      if (!station && !previous.lines.includes(line)) previous.lines.push(line);
      continue;
    }
    // Straight-line distance at three miles per hour, not a pedestrian itinerary.
    const miles = station && haversineMiles(n.centroid.lat, n.centroid.lng, station.lat, station.lng);
    stops.set(stopId, {
      id: stopId,
      name: station?.name ?? name,
      lines: station ? [...station.lines] : [line],
      walkMinutes: miles == null ? undefined : Math.max(1, Math.round(miles * 20)),
    });
  }
  function rank(stop: NeighborhoodStop) {
    if (stop.id === featured[n.id]) return -2;
    if (stop.name === n.name) return -1;
    return stop.walkMinutes ?? Infinity;
  }
  return [...stops.values()].sort((a, b) => rank(a) - rank(b));
}

import { MBTA_STOPS } from "./mbtaStops";
import { haversineMiles } from "./mbtaTransit";
import { AMTRAK_STATIONS, COMMUTER_RAIL_STATIONS } from "./regionalStations";
import type { Neighborhood } from "./types";

type Coordinates = Neighborhood["centroid"];

interface Destination extends Coordinates {
  name: string;
  routes: string[];
  url: string;
}

export interface TravelDestination extends Destination {
  miles: number;
}

// SL1 stops at the passenger terminals. Terminal B has two arrivals curbs.
const LOGAN_TERMINALS = [
  ["17091", "A"], ["27092", "B"], ["17093", "B"], ["17094", "C"], ["17095", "E"],
].map(([id, terminal]) => {
  const { lat, lng } = MBTA_STOPS[id];
  return {
    name: "Logan Terminal " + terminal,
    lat, lng,
    routes: [],
    url: "https://www.massport.com/logan-airport/getting-to-logan/public-transportation",
  };
});

function nearest(origin: Coordinates, destinations: Destination[]): TravelDestination {
  let closest = destinations[0];
  let miles = Infinity;
  for (const stop of destinations) {
    const distance = haversineMiles(origin.lat, origin.lng, stop.lat, stop.lng);
    if (distance < miles) {
      closest = stop;
      miles = distance;
    }
  }
  return { ...closest, miles };
}

/** Straight-line miles from the neighborhood center, before rounding for display. */
export function regionalTravel(centroid: Coordinates) {
  return {
    airport: nearest(centroid, LOGAN_TERMINALS),
    amtrak: nearest(centroid, AMTRAK_STATIONS),
    commuterRail: nearest(centroid, COMMUTER_RAIL_STATIONS),
  };
}

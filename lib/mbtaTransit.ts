import type { MbtaLine } from "./types";
import { MBTA_STOPS } from "./mbtaStops";
import { MBTA_LINE_NAME } from "./mbtaLines";
export { MBTA_LINE_HEX, MBTA_LINE_NAME } from "./mbtaLines";

export interface MbtaStationNode {
  id: string;
  route: string;
  name: string;
  line: Exclude<MbtaLine, "bus" | "ferry">;
  lat: number;
  lng: number;
}

export interface MbtaRouteLeg {
  line: Exclude<MbtaLine, "bus" | "ferry">;
  fromStation: string;
  toStation: string;
  stops: number;
  coords: [number, number][];
}

export interface MbtaTransfer {
  station: string;
  fromLine: Exclude<MbtaLine, "bus" | "ferry">;
  toLine: Exclude<MbtaLine, "bus" | "ferry">;
  lat: number;
  lng: number;
}

export interface MbtaTripPlan {
  totalMinutes: number;
  routeSummary: string;
  walkToBoardMinutes: number;
  busFeeder: { route: string; toStation: string } | null;
  boardStation: {
    name: string;
    line: Exclude<MbtaLine, "bus" | "ferry">;
    lat: number;
    lng: number;
  };
  transfers: MbtaTransfer[];
  exitStation: {
    name: string;
    line: Exclude<MbtaLine, "bus" | "ferry">;
    lat: number;
    lng: number;
    walkMinutes: number;
  };
  legs: MbtaRouteLeg[];
  destination: { label: string; lat: number; lng: number };
}

// Ordered parent stops from MBTA GTFS route_patterns.txt and stop_times.txt.
// Rail uses the canonical pattern, with identical stops in reverse. The Silver
// Line has loops and direction-specific street stops, so keep both patterns.
function branch(line: MbtaStationNode["line"], route: string, name: string, ids: string[]) {
  return {
    line, route, name,
    stops: ids.map(id => ({ id, ...MBTA_STOPS[id] })),
  };
}

export const MBTA_BRANCHES = [
  branch("red", "Red-Braintree", "Red Line (Alewife – Braintree)", [
    "place-alfcl", "place-davis", "place-portr", "place-harsq", "place-cntsq", "place-knncl",
    "place-chmnl", "place-pktrm", "place-dwnxg", "place-sstat", "place-brdwy", "place-andrw",
    "place-jfk", "place-nqncy", "place-wlsta", "place-qnctr", "place-qamnl", "place-brntn",
  ]),
  branch("red", "Red-Ashmont", "Red Line (Alewife – Ashmont)", [
    "place-alfcl", "place-davis", "place-portr", "place-harsq", "place-cntsq", "place-knncl",
    "place-chmnl", "place-pktrm", "place-dwnxg", "place-sstat", "place-brdwy", "place-andrw",
    "place-jfk", "place-shmnl", "place-fldcr", "place-smmnl", "place-asmnl",
  ]),
  branch("mattapan", "Mattapan", "Mattapan Line (Ashmont – Mattapan)", [
    "place-asmnl", "place-cedgr", "place-butlr", "place-miltt", "place-cenav", "place-valrd",
    "place-capst", "place-matt",
  ]),
  branch("orange", "Orange", "Orange Line (Oak Grove – Forest Hills)", [
    "place-ogmnl", "place-mlmnl", "place-welln", "place-astao", "place-sull", "place-ccmnl",
    "place-north", "place-haecl", "place-state", "place-dwnxg", "place-chncl", "place-tumnl",
    "place-bbsta", "place-masta", "place-rugg", "place-rcmnl", "place-jaksn", "place-sbmnl",
    "place-grnst", "place-forhl",
  ]),
  branch("green", "Green-B", "Green Line B (Government Center – Boston College)", [
    "place-gover", "place-pktrm", "place-boyls", "place-armnl", "place-coecl", "place-hymnl",
    "place-kencl", "place-bland", "place-buest", "place-bucen", "place-amory", "place-babck",
    "place-brico", "place-harvd", "place-grigg", "place-alsgr", "place-wrnst", "place-wascm",
    "place-sthld", "place-chswk", "place-chill", "place-sougr", "place-lake",
  ]),
  branch("green", "Green-C", "Green Line C (Government Center – Cleveland Circle)", [
    "place-gover", "place-pktrm", "place-boyls", "place-armnl", "place-coecl", "place-hymnl",
    "place-kencl", "place-smary", "place-hwsst", "place-kntst", "place-stpul", "place-cool",
    "place-sumav", "place-bndhl", "place-bcnwa", "place-tapst", "place-denrd", "place-engav",
    "place-clmnl",
  ]),
  branch("green", "Green-D", "Green Line D (Union Square – Riverside)", [
    "place-unsqu", "place-lech", "place-spmnl", "place-north", "place-haecl", "place-gover",
    "place-pktrm", "place-boyls", "place-armnl", "place-coecl", "place-hymnl", "place-kencl",
    "place-fenwy", "place-longw", "place-bvmnl", "place-brkhl", "place-bcnfd", "place-rsmnl",
    "place-chhil", "place-newto", "place-newtn", "place-eliot", "place-waban", "place-woodl",
    "place-river",
  ]),
  branch("green", "Green-E", "Green Line E (Medford/Tufts – Heath Street)", [
    "place-mdftf", "place-balsq", "place-mgngl", "place-gilmn", "place-esomr", "place-lech",
    "place-spmnl", "place-north", "place-haecl", "place-gover", "place-pktrm", "place-boyls",
    "place-armnl", "place-coecl", "place-prmnl", "place-symcl", "place-nuniv", "place-mfa",
    "place-lngmd", "place-brmnl", "place-fenwd", "place-mispk", "place-rvrwy", "place-bckhl",
    "place-hsmnl",
  ]),
  branch("blue", "Blue", "Blue Line (Wonderland – Bowdoin)", [
    "place-wondl", "place-rbmnl", "place-bmmnl", "place-sdmnl", "place-orhte", "place-wimnl",
    "place-aport", "place-mvbcl", "place-aqucl", "place-state", "place-gover", "place-bomnl",
  ]),
  branch("silver", "SL1", "SL1 (South Station – Logan Airport Terminals)", [
    "place-sstat", "place-crtst", "place-wtcst", "place-conrd", "17091",
  ]),
  branch("silver", "SL1", "SL1 (Logan Airport Terminals – South Station)", [
    "17091", "27092", "17093", "17094", "17095", "17096",
    "place-conrd", "place-wtcst", "place-crtst", "place-sstat",
  ]),
  branch("silver", "SL2", "SL2 (South Station – Design Center)", [
    "place-sstat", "place-crtst", "place-wtcst", "place-conrd", "247", "30249",
    "30250",
  ]),
  branch("silver", "SL2", "SL2 (Design Center – South Station)", [
    "30250", "30251", "31259", "31255", "31257", "31256",
    "place-conrd", "place-wtcst", "place-crtst", "place-sstat",
  ]),
  branch("silver", "SL3", "SL3 (South Station – Chelsea Station)", [
    "place-sstat", "place-crtst", "place-wtcst", "place-conrd", "place-aport", "place-estav",
    "place-boxdt", "place-belsq", "place-chels",
  ]),
  branch("silver", "SL3", "SL3 (Chelsea Station – South Station)", [
    "place-chels", "place-belsq", "place-boxdt", "place-estav", "place-aport", "17096",
    "place-conrd", "place-wtcst", "place-crtst", "place-sstat",
  ]),
  branch("silver", "SL4", "SL4 (South Station – Nubian Station)", [
    "6538", "6555", "49002", "49003", "5098", "5100",
    "19402", "15176", "55", "60", "61", "place-nubn",
  ]),
  branch("silver", "SL4", "SL4 (Nubian Station – South Station)", [
    "place-nubn", "3", "4", "5", "1787", "1788",
    "5093", "5095", "15095", "6565", "6537", "6538",
  ]),
  branch("silver", "SL5", "SL5 (Temple Place – Nubian Station)", [
    "49001", "8279", "49002", "49003", "5098", "5100",
    "19402", "15176", "55", "60", "61", "place-nubn",
  ]),
  branch("silver", "SL5", "SL5 (Nubian Station – Temple Place)", [
    "place-nubn", "3", "4", "5", "1787", "1788",
    "5093", "5095", "15095", "6565", "6567", "49001",
  ]),
];

// Route-specific nodes keep a change of branch from becoming a through train.
const NODES = new Map<string, MbtaStationNode>();
const BY_STOP = new Map<string, MbtaStationNode[]>();
const ADJ = new Map<string, { to: string; weightMinutes: number }[]>();

function addEdge(a: string, b: string, weightMinutes: number, bothWays = true) {
  ADJ.get(a)!.push({ to: b, weightMinutes });
  if (bothWays) ADJ.get(b)!.push({ to: a, weightMinutes });
}

for (const { route, line, stops } of MBTA_BRANCHES) {
  let previous: string | undefined;
  for (const stop of stops) {
    const id = route + ":" + stop.id;
    if (!NODES.has(id)) {
      const node = { id, route, name: stop.name, line, lat: stop.lat, lng: stop.lng };
      NODES.set(id, node);
      ADJ.set(id, []);
      const group = BY_STOP.get(stop.id) ?? [];
      for (const other of group) addEdge(other.id, id, 5);
      group.push(node);
      BY_STOP.set(stop.id, group);
    }
    if (previous) addEdge(previous, id, 2.2, line !== "silver");
    previous = id;
  }
}

// Walks between separate stops. In particular, SL4 and SL5 pick up at
// street stops, outside the subway station even when their names are similar.
function walkTransfer(from: string, to: string) {
  for (const a of BY_STOP.get(from)!) {
    for (const b of BY_STOP.get(to)!) addEdge(a.id, b.id, 5.5);
  }
}
walkTransfer("place-bbsta", "place-coecl"); // Back Bay and Copley
walkTransfer("place-tumnl", "49002"); // Tufts Medical Center, southbound
walkTransfer("place-tumnl", "6565"); // Tufts Medical Center, northbound
walkTransfer("place-sstat", "6538"); // Essex St at Atlantic Ave, SL4
walkTransfer("place-dwnxg", "49001"); // Temple Pl at Washington St, SL5

export function haversineMiles(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 3958.8;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

// Built-in instant Greater Boston offices, hospitals, and universities
export const BOSTON_DESTINATIONS: {
  keywords: string[];
  label: string;
  lat: number;
  lng: number;
}[] = [
  { keywords: ["kendall", "mit", "massachusetts institute"], label: "Kendall Square / MIT", lat: 42.3625, lng: -71.0862 },
  { keywords: ["harvard", "harvard yard"], label: "Harvard University", lat: 42.3744, lng: -71.1169 },
  { keywords: ["northeastern", "360 huntington", "neu"], label: "Northeastern University", lat: 42.3398, lng: -71.0892 },
  { keywords: ["boston university", "bu ", "commonwealth ave"], label: "Boston University", lat: 42.3505, lng: -71.1054 },
  { keywords: ["boston college", "bc "], label: "Boston College", lat: 42.3355, lng: -71.1685 },
  { keywords: ["tufts med", "tufts medical", "chinatown"], label: "Tufts Medical Center", lat: 42.3497, lng: -71.0639 },
  { keywords: ["tufts"], label: "Tufts University", lat: 42.4075, lng: -71.119 },
  { keywords: ["umass", "columbia point"], label: "UMass Boston", lat: 42.3134, lng: -71.0384 },
  { keywords: ["berklee"], label: "Berklee College of Music", lat: 42.3467, lng: -71.087 },
  { keywords: ["suffolk", "emerson"], label: "Downtown / Boston Common", lat: 42.3554, lng: -71.0623 },
  { keywords: ["longwood", "brigham", "children's hospital", "dana-farber", "harvard medical"], label: "Longwood Medical Area", lat: 42.336, lng: -71.1001 },
  { keywords: ["mgh", "mass general", "blossom"], label: "Mass General Hospital", lat: 42.3626, lng: -71.0686 },
  { keywords: ["200 clarendon", "prudential", "copley", "back bay", "boylston", "newbury"], label: "Back Bay / Copley", lat: 42.3493, lng: -71.0774 },
  { keywords: ["downtown crossing", "dtx"], label: "Downtown Crossing", lat: MBTA_STOPS["place-dwnxg"].lat, lng: MBTA_STOPS["place-dwnxg"].lng },
  { keywords: ["financial", "post office", "federal st", "state st", "congress", "downtown"], label: "Financial District", lat: MBTA_STOPS["place-state"].lat, lng: MBTA_STOPS["place-state"].lng },
  { keywords: ["seaport", "summer st", "fan pier", "world trade", "drydock"], label: "Seaport District", lat: 42.3509, lng: -71.0445 },
  { keywords: ["south station"], label: "South Station", lat: 42.3523, lng: -71.0552 },
  { keywords: ["north station", "td garden", "causeway"], label: "North Station", lat: 42.3662, lng: -71.0621 },
  { keywords: ["government center", "city hall"], label: "Government Center", lat: 42.3597, lng: -71.0592 },
  { keywords: ["fenway", "kenmore", "lansdowne"], label: "Fenway / Kenmore", lat: 42.3467, lng: -71.0972 },
  { keywords: ["assembly"], label: "Assembly Row", lat: 42.3928, lng: -71.0773 },
  { keywords: ["airport", "logan"], label: "Logan Airport", lat: 42.3656, lng: -71.0096 },
  { keywords: ["waltham"], label: "Waltham", lat: 42.3765, lng: -71.2356 },
  { keywords: ["watertown", "arsenal"], label: "Watertown / Arsenal Yards", lat: 42.3656, lng: -71.1605 },
];

export async function resolveDestinationCoords(
  rawAddress: string
): Promise<{ label: string; lat: number; lng: number } | null> {
  const q = rawAddress.trim();
  if (!q) return null;
  // Match whole words and favor specific places such as Harvard Medical
  // over Harvard. Substring matching sent Summit Avenue to MIT.
  const words = " " + q.toLowerCase().replace(/[^a-z0-9']+/g, " ") + " ";
  let match: (typeof BOSTON_DESTINATIONS)[number] | undefined;
  let longest = 0;
  for (const preset of BOSTON_DESTINATIONS) {
    for (const keyword of preset.keywords) {
      const term = keyword.trim();
      if (term.length > longest && words.includes(` ${term} `)) {
        match = preset;
        longest = term.length;
      }
    }
  }
  if (match) return { label: q, lat: match.lat, lng: match.lng };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const query = new URLSearchParams({
      format: "json", limit: "1", countrycodes: "us",
      viewbox: "-71.65,42.75,-70.6,42.0", bounded: "1", q,
    });
    const res = await fetch(`https://nominatim.openstreetmap.org/search?${query}`, { signal: controller.signal });
    if (!res.ok) return null;
    const [place] = await res.json();
    const lat = parseFloat(place?.lat);
    const lng = parseFloat(place?.lon);
    return Number.isFinite(lat) && Number.isFinite(lng) ? { label: q, lat, lng } : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

// Count distinct stations, then include all services at each one. A busy
// interchange should not crowd the other nearby stations out of the search.
function nearestStations(lat: number, lng: number): MbtaStationNode[] {
  const nearby = [...BY_STOP.values()]
    .map(nodes => ({ nodes, distance: haversineMiles(lat, lng, nodes[0].lat, nodes[0].lng) }))
    .sort((a, b) => a.distance - b.distance);
  // Keep an explicitly selected station, even if walking to a different one
  // would save a minute in the approximate travel-time model.
  if (nearby[0].distance < 0.01) return nearby[0].nodes;
  return nearby.slice(0, 3).flatMap(({ nodes }) => nodes);
}

export function planMbtaTrip(
  originLat: number,
  originLng: number,
  busRoutes: string[],
  destination: { label: string; lat: number; lng: number }
): MbtaTripPlan {
  // One shortest-path search, seeded with the access cost for each service.
  const startCandidates = nearestStations(originLat, originLng);
  const endCandidates = nearestStations(destination.lat, destination.lng);
  const dist = new Map<string, number>();
  const prev = new Map<string, string>();
  const visited = new Set<string>();

  for (const start of startCandidates) {
    const miles = haversineMiles(originLat, originLng, start.lat, start.lng);
    const access = miles > 1.15 && busRoutes.length
      ? Math.round(6 + miles * 7)
      : Math.max(3, Math.round(miles * 17));
    dist.set(start.id, access);
  }

  while (true) {
    let curr: string | null = null;
    let best = Infinity;
    for (const [k, v] of dist.entries()) {
      if (!visited.has(k) && v < best) {
        best = v;
        curr = k;
      }
    }
    if (!curr) break;
    visited.add(curr);

    for (const edge of ADJ.get(curr) ?? []) {
      const cand = best + edge.weightMinutes;
      if (cand < (dist.get(edge.to) ?? Infinity)) {
        dist.set(edge.to, cand);
        prev.set(edge.to, curr);
      }
    }
  }

  const [exit] = endCandidates.map(stop => {
    const miles = haversineMiles(destination.lat, destination.lng, stop.lat, stop.lng);
    const walk = Math.max(2, Math.round(miles * 18));
    return { stop, walk, total: (dist.get(stop.id) ?? Infinity) + walk };
  }).sort((a, b) => a.total - b.total);

  const nodes: MbtaStationNode[] = [];
  for (let id: string | undefined = exit.stop.id; id; id = prev.get(id)) {
    nodes.unshift(NODES.get(id)!);
  }

  // A trip can switch branches without changing line color, e.g. at JFK/UMass.
  const rides: MbtaStationNode[][] = [];
  for (const node of nodes) {
    const current = rides[rides.length - 1];
    if (!current || current[0].route !== node.route) rides.push([node]);
    else current.push(node);
  }
  const traveled = rides.filter(ride => ride.length > 1);
  if (!traveled.length) traveled.push(rides[0]);
  const legs: MbtaRouteLeg[] = traveled.map(ride => ({
    line: ride[0].line,
    fromStation: ride[0].name,
    toStation: ride[ride.length - 1].name,
    stops: ride.length - 1,
    coords: ride.map(({ lat, lng }) => [lat, lng]),
  }));
  const transfers: MbtaTransfer[] = traveled.slice(1).map(([to], index) => {
    const previous = traveled[index];
    const from = previous[previous.length - 1];
    return {
      station: from.name === to.name ? to.name : from.name + " / " + to.name,
      fromLine: from.line, toLine: to.line, lat: to.lat, lng: to.lng,
    };
  });
  const firstNode = traveled[0][0];
  const lastRide = traveled[traveled.length - 1];
  const lastNode = lastRide[lastRide.length - 1];
  const originDist = haversineMiles(originLat, originLng, firstNode.lat, firstNode.lng);

  const busFeeder =
    originDist > 1.15 && busRoutes.length > 0
      ? { route: busRoutes[0], toStation: firstNode.name }
      : null;

  const walkToBoardMinutes = Math.max(3, Math.round(originDist * 17));

  const directions = traveled.map(([node], index) => {
    const change = index ? "Change at " + transfers[index - 1].station + " → " : "";
    const service = node.line === "silver" ? node.route
      : node.line === "green" ? node.route.replace("Green-", "Green Line ")
      : node.line === "red" && transfers.some(t => t.fromLine === "red" && t.toLine === "red")
        ? "Red Line (" + node.route.slice(4) + " branch)"
        : MBTA_LINE_NAME[node.line];
    return change + service;
  });
  if (busFeeder) directions.unshift("Bus " + busFeeder.route);
  const routeSummary = directions.join(" → ") + " · Get off at " + lastNode.name;

  return {
    totalMinutes: Math.round(exit.total),
    routeSummary,
    walkToBoardMinutes,
    busFeeder,
    boardStation: {
      name: firstNode.name,
      line: firstNode.line,
      lat: firstNode.lat,
      lng: firstNode.lng,
    },
    transfers,
    exitStation: {
      name: lastNode.name,
      line: lastNode.line,
      lat: lastNode.lat,
      lng: lastNode.lng,
      walkMinutes: exit.walk,
    },
    legs,
    destination,
  };
}

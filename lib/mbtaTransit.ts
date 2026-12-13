import type { MbtaLine } from "./types";

export interface MbtaStationNode {
  id: string;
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

export const MBTA_LINE_HEX: Record<MbtaLine, string> = {
  red: "#DA291C",
  orange: "#ED8B00",
  green: "#00843D",
  blue: "#003DA5",
  silver: "#7C878E",
  bus: "#FFC72C",
  ferry: "#008EAA",
};

export const MBTA_LINE_NAME: Record<MbtaLine, string> = {
  red: "Red Line",
  orange: "Orange Line",
  green: "Green Line",
  blue: "Blue Line",
  silver: "Silver Line Bus (SL1–SL4)",
  bus: "MBTA Bus",
  ferry: "Harbor Ferry",
};

// Ordered branches used both for rendering the T map overlay and building the routing graph.
export const MBTA_BRANCHES: {
  line: Exclude<MbtaLine, "bus" | "ferry">;
  name: string;
  stops: { name: string; lat: number; lng: number }[];
}[] = [
  {
    line: "red",
    name: "Red Line (Alewife – Ashmont)",
    stops: [
      { name: "Alewife", lat: 42.3954, lng: -71.1425 },
      { name: "Davis", lat: 42.3967, lng: -71.1218 },
      { name: "Porter", lat: 42.3884, lng: -71.1191 },
      { name: "Harvard", lat: 42.3734, lng: -71.1189 },
      { name: "Central", lat: 42.3655, lng: -71.1036 },
      { name: "Kendall/MIT", lat: 42.3625, lng: -71.0862 },
      { name: "Charles/MGH", lat: 42.3612, lng: -71.0706 },
      { name: "Park Street", lat: 42.3564, lng: -71.0624 },
      { name: "Downtown Crossing", lat: 42.3555, lng: -71.0605 },
      { name: "South Station", lat: 42.3523, lng: -71.0552 },
      { name: "Broadway", lat: 42.3426, lng: -71.057 },
      { name: "Andrew", lat: 42.3302, lng: -71.0577 },
      { name: "JFK/UMass", lat: 42.3207, lng: -71.0524 },
      { name: "Savin Hill", lat: 42.3113, lng: -71.0533 },
      { name: "Fields Corner", lat: 42.3001, lng: -71.0617 },
      { name: "Shawmut", lat: 42.2931, lng: -71.0657 },
      { name: "Ashmont", lat: 42.2847, lng: -71.0645 },
      { name: "Milton", lat: 42.2703, lng: -71.0676 },
      { name: "Mattapan", lat: 42.2678, lng: -71.0922 },
    ],
  },
  {
    line: "red",
    name: "Red Line (Braintree Branch)",
    stops: [
      { name: "JFK/UMass", lat: 42.3207, lng: -71.0524 },
      { name: "North Quincy", lat: 42.2753, lng: -71.0296 },
      { name: "Wollaston", lat: 42.2665, lng: -71.0203 },
      { name: "Quincy Center", lat: 42.2518, lng: -71.0054 },
      { name: "Quincy Adams", lat: 42.2334, lng: -71.0072 },
    ],
  },
  {
    line: "orange",
    name: "Orange Line",
    stops: [
      { name: "Oak Grove", lat: 42.4367, lng: -71.0711 },
      { name: "Malden Center", lat: 42.4266, lng: -71.0741 },
      { name: "Wellington", lat: 42.4024, lng: -71.0771 },
      { name: "Assembly", lat: 42.3928, lng: -71.0773 },
      { name: "Sullivan Square", lat: 42.384, lng: -71.077 },
      { name: "Community College", lat: 42.3736, lng: -71.0695 },
      { name: "North Station", lat: 42.3656, lng: -71.0613 },
      { name: "Haymarket", lat: 42.363, lng: -71.0583 },
      { name: "State", lat: 42.3589, lng: -71.0576 },
      { name: "Downtown Crossing", lat: 42.3555, lng: -71.0605 },
      { name: "Chinatown", lat: 42.3525, lng: -71.0628 },
      { name: "Tufts Medical Center", lat: 42.3497, lng: -71.0639 },
      { name: "Back Bay", lat: 42.3474, lng: -71.0757 },
      { name: "Massachusetts Avenue", lat: 42.3415, lng: -71.0834 },
      { name: "Ruggles", lat: 42.3364, lng: -71.089 },
      { name: "Roxbury Crossing", lat: 42.3314, lng: -71.0955 },
      { name: "Jackson Square", lat: 42.3231, lng: -71.0996 },
      { name: "Stony Brook", lat: 42.3171, lng: -71.1043 },
      { name: "Green Street", lat: 42.3105, lng: -71.1074 },
      { name: "Forest Hills", lat: 42.3005, lng: -71.1137 },
    ],
  },
  {
    line: "blue",
    name: "Blue Line",
    stops: [
      { name: "Wonderland", lat: 42.4134, lng: -70.9916 },
      { name: "Revere Beach", lat: 42.4078, lng: -70.9925 },
      { name: "Beachmont", lat: 42.3975, lng: -70.9923 },
      { name: "Suffolk Downs", lat: 42.3905, lng: -70.9971 },
      { name: "Orient Heights", lat: 42.3869, lng: -71.0047 },
      { name: "Wood Island", lat: 42.3796, lng: -71.0229 },
      { name: "Airport", lat: 42.3743, lng: -71.0304 },
      { name: "Maverick", lat: 42.3691, lng: -71.0395 },
      { name: "Aquarium", lat: 42.3598, lng: -71.0517 },
      { name: "State", lat: 42.3589, lng: -71.0576 },
      { name: "Government Center", lat: 42.3597, lng: -71.0592 },
      { name: "Bowdoin", lat: 42.3614, lng: -71.062 },
    ],
  },
  {
    line: "green",
    name: "Green Line (Medford – Copley – Riverside)",
    stops: [
      { name: "Medford/Tufts", lat: 42.4079, lng: -71.1171 },
      { name: "Ball Square", lat: 42.3999, lng: -71.1111 },
      { name: "East Somerville", lat: 42.3794, lng: -71.0866 },
      { name: "Lechmere", lat: 42.3708, lng: -71.0765 },
      { name: "Science Park/West End", lat: 42.3667, lng: -71.0677 },
      { name: "North Station", lat: 42.3656, lng: -71.0613 },
      { name: "Haymarket", lat: 42.363, lng: -71.0583 },
      { name: "Government Center", lat: 42.3597, lng: -71.0592 },
      { name: "Park Street", lat: 42.3564, lng: -71.0624 },
      { name: "Boylston", lat: 42.353, lng: -71.0645 },
      { name: "Arlington", lat: 42.3519, lng: -71.0709 },
      { name: "Copley", lat: 42.35, lng: -71.0774 },
      { name: "Hynes Convention Center", lat: 42.3479, lng: -71.0879 },
      { name: "Kenmore", lat: 42.3489, lng: -71.0952 },
      { name: "Fenway", lat: 42.3453, lng: -71.1042 },
      { name: "Longwood", lat: 42.3418, lng: -71.1099 },
      { name: "Brookline Village", lat: 42.3327, lng: -71.1168 },
      { name: "Reservoir", lat: 42.335, lng: -71.1488 },
      { name: "Chestnut Hill", lat: 42.3267, lng: -71.1653 },
      { name: "Newton Centre", lat: 42.3294, lng: -71.1925 },
      { name: "Newton Highlands", lat: 42.3217, lng: -71.2061 },
      { name: "Riverside", lat: 42.337, lng: -71.252 },
    ],
  },
  {
    line: "green",
    name: "Green Line (Union Sq & B/C/E Branches)",
    stops: [
      { name: "Union Square", lat: 42.3773, lng: -71.0947 },
      { name: "Lechmere", lat: 42.3708, lng: -71.0765 },
    ],
  },
  {
    line: "green",
    name: "Green Line B (Boston College)",
    stops: [
      { name: "Kenmore", lat: 42.3489, lng: -71.0952 },
      { name: "Babcock Street", lat: 42.3518, lng: -71.1213 },
      { name: "Harvard Avenue", lat: 42.3502, lng: -71.1314 },
      { name: "Washington Street", lat: 42.3439, lng: -71.1429 },
      { name: "Boston College", lat: 42.34, lng: -71.1668 },
    ],
  },
  {
    line: "green",
    name: "Green Line C (Cleveland Circle)",
    stops: [
      { name: "Kenmore", lat: 42.3489, lng: -71.0952 },
      { name: "Coolidge Corner", lat: 42.3422, lng: -71.1213 },
      { name: "Washington Square", lat: 42.3394, lng: -71.1353 },
      { name: "Cleveland Circle", lat: 42.3361, lng: -71.1493 },
    ],
  },
  {
    line: "green",
    name: "Green Line E (Heath Street)",
    stops: [
      { name: "Copley", lat: 42.35, lng: -71.0774 },
      { name: "Prudential", lat: 42.3456, lng: -71.0817 },
      { name: "Symphony", lat: 42.3427, lng: -71.0851 },
      { name: "Northeastern University", lat: 42.3404, lng: -71.0888 },
      { name: "Museum of Fine Arts", lat: 42.3377, lng: -71.0955 },
      { name: "Longwood Medical Area", lat: 42.336, lng: -71.1001 },
      { name: "Brigham Circle", lat: 42.3342, lng: -71.1046 },
      { name: "Heath Street", lat: 42.3287, lng: -71.1106 },
    ],
  },
  {
    line: "silver",
    name: "Silver Line SL1/SL2/SL3 (Seaport – Airport – Chelsea)",
    stops: [
      { name: "South Station", lat: 42.3523, lng: -71.0552 },
      { name: "Courthouse", lat: 42.3525, lng: -71.0468 },
      { name: "World Trade Center", lat: 42.3486, lng: -71.0425 },
      { name: "Silver Line Way", lat: 42.3469, lng: -71.0389 },
      { name: "Airport", lat: 42.3743, lng: -71.0304 },
      { name: "Chelsea", lat: 42.3968, lng: -71.0417 },
    ],
  },
  {
    line: "silver",
    name: "Silver Line SL4/SL5 (South Station – Nubian)",
    stops: [
      { name: "South Station", lat: 42.3523, lng: -71.0552 },
      { name: "Chinatown", lat: 42.3525, lng: -71.0628 },
      { name: "Tufts Medical Center", lat: 42.3497, lng: -71.0639 },
      { name: "Herald Street", lat: 42.345, lng: -71.0663 },
      { name: "Massachusetts Avenue", lat: 42.3372, lng: -71.0769 },
      { name: "Nubian", lat: 42.3296, lng: -71.084 },
    ],
  },
];

// Build unique node table & adjacency list once
const NODES = new Map<string, MbtaStationNode>();
const ADJ = new Map<
  string,
  { to: string; weightMinutes: number; isTransfer: boolean }[]
>();

function nodeKey(line: Exclude<MbtaLine, "bus" | "ferry">, name: string) {
  return `${line}:${name}`;
}

function addEdge(a: string, b: string, weightMinutes: number, isTransfer: boolean) {
  if (!ADJ.has(a)) ADJ.set(a, []);
  if (!ADJ.has(b)) ADJ.set(b, []);
  ADJ.get(a)!.push({ to: b, weightMinutes, isTransfer });
  ADJ.get(b)!.push({ to: a, weightMinutes, isTransfer });
}

for (const branch of MBTA_BRANCHES) {
  for (let i = 0; i < branch.stops.length; i++) {
    const s = branch.stops[i];
    const id = nodeKey(branch.line, s.name);
    if (!NODES.has(id)) {
      NODES.set(id, { id, name: s.name, line: branch.line, lat: s.lat, lng: s.lng });
    }
    if (i > 0) {
      const prev = branch.stops[i - 1];
      const prevId = nodeKey(branch.line, prev.name);
      addEdge(prevId, id, 2.2, false);
    }
  }
}

// Add inter-line transfers at shared MBTA hubs (5 min transfer penalty so single-seat rides win)
const byStationName = new Map<string, MbtaStationNode[]>();
for (const n of NODES.values()) {
  const arr = byStationName.get(n.name) ?? [];
  arr.push(n);
  byStationName.set(n.name, arr);
}
for (const group of byStationName.values()) {
  for (let i = 0; i < group.length; i++) {
    for (let j = i + 1; j < group.length; j++) {
      addEdge(group[i].id, group[j].id, 5, true);
    }
  }
}
// Back Bay (Orange) <-> Copley (Green) 3-min pedestrian transfer
addEdge(nodeKey("orange", "Back Bay"), nodeKey("green", "Copley"), 5.5, true);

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
  { keywords: ["tufts med", "chinatown"], label: "Tufts Medical Center", lat: 42.3497, lng: -71.0639 },
  { keywords: ["tufts"], label: "Tufts University", lat: 42.4075, lng: -71.119 },
  { keywords: ["umass", "columbia point"], label: "UMass Boston", lat: 42.3134, lng: -71.0384 },
  { keywords: ["berklee"], label: "Berklee College of Music", lat: 42.3467, lng: -71.087 },
  { keywords: ["suffolk", "emerson"], label: "Downtown / Boston Common", lat: 42.3554, lng: -71.0623 },
  { keywords: ["longwood", "brigham", "children's hospital", "dana-farber", "harvard medical"], label: "Longwood Medical Area", lat: 42.336, lng: -71.1001 },
  { keywords: ["mgh", "mass general", "blossom"], label: "Mass General Hospital", lat: 42.3626, lng: -71.0686 },
  { keywords: ["200 clarendon", "prudential", "copley", "back bay", "boylston", "newbury"], label: "Back Bay / Copley", lat: 42.3493, lng: -71.0774 },
  { keywords: ["financial", "post office", "federal st", "state st", "congress", "downtown"], label: "Financial District", lat: 42.3563, lng: -71.0556 },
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
  const lower = q.toLowerCase();

  for (const preset of BOSTON_DESTINATIONS) {
    if (preset.keywords.some((k) => lower.includes(k))) {
      return { label: q, lat: preset.lat, lng: preset.lng };
    }
  }

  // Fallback to free OpenStreetMap Nominatim bounded to Greater Boston
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
      q.includes("MA") || q.toLowerCase().includes("boston") || q.toLowerCase().includes("cambridge")
        ? q
        : `${q}, Greater Boston, MA`
    )}`;
    const res = await fetch(url);
    if (res.ok) {
      const arr = await res.json();
      if (Array.isArray(arr) && arr[0]?.lat && arr[0]?.lon) {
        return {
          label: q,
          lat: parseFloat(arr[0].lat),
          lng: parseFloat(arr[0].lon),
        };
      }
    }
  } catch {
    // fallback below
  }

  // Default to Downtown Crossing if custom text cannot be geocoded offline
  return { label: q, lat: 42.3555, lng: -71.0605 };
}

/**
 * Estimates walking minutes from a neighborhood centroid to a named MBTA station.
 */
export function estimateStationWalkMinutes(
  lat: number,
  lng: number,
  stationName: string
): number {
  const clean = stationName.split("·")[0].trim().toLowerCase();
  let bestMiles: number | null = null;
  for (const node of NODES.values()) {
    if (
      node.name.toLowerCase() === clean ||
      clean.includes(node.name.toLowerCase()) ||
      node.name.toLowerCase().includes(clean)
    ) {
      const d = haversineMiles(lat, lng, node.lat, node.lng);
      if (bestMiles === null || d < bestMiles) bestMiles = d;
    }
  }
  if (bestMiles === null) return 6;
  return Math.min(18, Math.max(3, Math.round(bestMiles * 17)));
}

function nearestStations(lat: number, lng: number, count = 3): MbtaStationNode[] {

  return [...NODES.values()]
    .map((n) => ({ n, dist: haversineMiles(lat, lng, n.lat, n.lng) }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, count)
    .map((x) => x.n);
}

function shortestStationPath(startId: string, goalId: string): {
  path: MbtaStationNode[];
  minutes: number;
} | null {
  const dist = new Map<string, number>();
  const prev = new Map<string, string>();
  const visited = new Set<string>();

  dist.set(startId, 0);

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
    if (curr === goalId) break;
    visited.add(curr);

    for (const edge of ADJ.get(curr) ?? []) {
      const cand = best + edge.weightMinutes;
      if (cand < (dist.get(edge.to) ?? Infinity)) {
        dist.set(edge.to, cand);
        prev.set(edge.to, curr);
      }
    }
  }

  if (!dist.has(goalId)) return null;
  const path: MbtaStationNode[] = [];
  let step: string | undefined = goalId;
  while (step) {
    path.unshift(NODES.get(step)!);
    step = prev.get(step);
  }
  return { path, minutes: dist.get(goalId)! };
}

export function planMbtaTrip(
  originLat: number,
  originLng: number,
  busRoutes: string[],
  destination: { label: string; lat: number; lng: number }
): MbtaTripPlan {
  const startCandidates = nearestStations(originLat, originLng, 3);
  const endCandidates = nearestStations(destination.lat, destination.lng, 3);

  let bestChoice: {
    path: MbtaStationNode[];
    totalMinutes: number;
    originDist: number;
    destWalkMin: number;
  } | null = null;

  for (const s of startCandidates) {
    const originDist = haversineMiles(originLat, originLng, s.lat, s.lng);
    // Access time: walk if <= 1.0 mi (18 min/mi), else feeder bus (6 min wait + 7 min/mi)
    const accessMin =
      originDist <= 1.0 ? Math.max(3, Math.round(originDist * 17)) : Math.round(6 + originDist * 7);

    for (const e of endCandidates) {
      const destDist = haversineMiles(e.lat, e.lng, destination.lat, destination.lng);
      const destWalkMin = Math.max(2, Math.round(destDist * 18));
      const sp = shortestStationPath(s.id, e.id);
      if (!sp) continue;

      const total = Math.round(accessMin + sp.minutes + destWalkMin);
      if (!bestChoice || total < bestChoice.totalMinutes) {
        bestChoice = {
          path: sp.path,
          totalMinutes: total,
          originDist,
          destWalkMin,
        };
      }
    }
  }

  const chosen = bestChoice!;
  const nodes = chosen.path;

  // Group consecutive nodes on the same line into legs, recording transfers
  const legs: MbtaRouteLeg[] = [];
  const transfers: MbtaTransfer[] = [];

  let segStart = 0;
  for (let i = 1; i < nodes.length; i++) {
    if (nodes[i].line !== nodes[segStart].line) {
      const slice = nodes.slice(segStart, i);
      if (slice.length >= 2) {
        legs.push({
          line: slice[0].line,
          fromStation: slice[0].name,
          toStation: slice[slice.length - 1].name,
          stops: slice.length - 1,
          coords: slice.map((pt) => [pt.lat, pt.lng]),
        });
      }
      transfers.push({
        station: nodes[i - 1].name === nodes[i].name ? nodes[i].name : `${nodes[i - 1].name} / ${nodes[i].name}`,
        fromLine: nodes[segStart].line,
        toLine: nodes[i].line,
        lat: nodes[i].lat,
        lng: nodes[i].lng,
      });
      segStart = i;
    }
  }
  const tail = nodes.slice(segStart);
  if (tail.length >= 2) {
    legs.push({
      line: tail[0].line,
      fromStation: tail[0].name,
      toStation: tail[tail.length - 1].name,
      stops: tail.length - 1,
      coords: tail.map((pt) => [pt.lat, pt.lng]),
    });
  } else if (legs.length === 0 && tail.length === 1) {
    legs.push({
      line: tail[0].line,
      fromStation: tail[0].name,
      toStation: tail[0].name,
      stops: 0,
      coords: [[tail[0].lat, tail[0].lng]],
    });
  }

  // Drop redundant initial/final zero-stop transfer artifacts if start or end node had two lines
  const cleanTransfers = transfers.filter((_, idx) => {
    // Only keep transfers between actual ridden legs
    return legs.length > 1 && idx < legs.length - 1;
  });

  const firstNode = legs[0]
    ? NODES.get(nodeKey(legs[0].line, legs[0].fromStation))!
    : nodes[0];
  const lastLeg = legs[legs.length - 1];
  const lastNode = lastLeg
    ? NODES.get(nodeKey(lastLeg.line, lastLeg.toStation))!
    : nodes[nodes.length - 1];

  const busFeeder =
    chosen.originDist > 1.15 && busRoutes.length > 0
      ? { route: busRoutes[0], toStation: firstNode.name }
      : null;

  const walkToBoardMinutes = Math.max(3, Math.round(chosen.originDist * 17));

  const lineNames = legs.map((l) => MBTA_LINE_NAME[l.line]);
  const prefix = busFeeder ? `Bus ${busFeeder.route} → ` : "";
  const routeSummary =
    cleanTransfers.length > 0
      ? `${prefix}${lineNames[0]} → Change at ${cleanTransfers[0].station} → ${lineNames[lineNames.length - 1]} · Get off at ${lastNode.name}`
      : `${prefix}${lineNames[0] || "MBTA"} · Get off at ${lastNode.name}`;

  return {
    totalMinutes: chosen.totalMinutes,
    routeSummary,
    walkToBoardMinutes,
    busFeeder,
    boardStation: {
      name: firstNode.name,
      line: firstNode.line,
      lat: firstNode.lat,
      lng: firstNode.lng,
    },
    transfers: cleanTransfers,
    exitStation: {
      name: lastNode.name,
      line: lastNode.line,
      lat: lastNode.lat,
      lng: lastNode.lng,
      walkMinutes: chosen.destWalkMin,
    },
    legs,
    destination,
  };
}

import type { MbtaLine } from "./types";

// MBTA GTFS colors with a deeper display orange to distinguish OL from yellow bus badges.
export const MBTA_LINE_HEX: Record<MbtaLine, string> = {
  red: "#DA291C",
  orange: "#FA6400",
  blue: "#003DA5",
  green: "#00843D",
  mattapan: "#DA291C",
  silver: "#7C878E",
  bus: "#FFC72C",
  ferry: "#008EAA",
};

export const MBTA_LINE_NAME: Record<MbtaLine, string> = {
  red: "Red Line",
  orange: "Orange Line",
  blue: "Blue Line",
  green: "Green Line",
  mattapan: "Mattapan Line",
  silver: "Silver Line",
  bus: "Bus",
  ferry: "Ferry",
};

export const MBTA_LINE_OPTIONS = (Object.keys(MBTA_LINE_NAME) as MbtaLine[]).map(value => ({
  value, label: MBTA_LINE_NAME[value], color: MBTA_LINE_HEX[value],
}));

export function lineTextColor(line: MbtaLine) {
  return ["orange", "silver", "bus", "ferry"].includes(line) ? "#080909" : "#fff";
}

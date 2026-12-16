// Refresh the offline pin file with Node 22.18+ using: node scripts/geocode-care.mjs
// MassGIS (Bureau of Geographic Information), Commonwealth of Massachusetts EOTSS.
// https://www.mass.gov/info-details/massgis-data-hospitals
// https://www.mass.gov/info-details/massgis-data-master-address-data-statewide-address-points-for-geocoding
// These are approximate building or parcel points, not entrance coordinates.
import { writeFile } from "node:fs/promises";
import { hospitals } from "../lib/careHospitals.ts";
import { urgentCare } from "../lib/careUrgent.ts";

const facilities = "https://services1.arcgis.com/hGdibHYSPO59RG1h/arcgis/rest/services/Massachusetts_Hospitals/FeatureServer/0";
const addresses = "https://arcgisserver.digital.mass.gov/arcgisserver/rest/services/AGOL/MassGIS_Master_Address_Points/MapServer/0";
const suffixes = {
  ST: "STREET", AVE: "AVENUE", RD: "ROAD", DR: "DRIVE", BLVD: "BOULEVARD",
  PL: "PLACE", CT: "COURT", SQ: "SQUARE", HWY: "HIGHWAY", PKWY: "PARKWAY",
};

// The clinics' own location records give points for these two storefronts
// missing from the statewide address file. Checked December 15, 2026.
const providerPoints = new Map([
  // https://carbonhealth.com/locations/boston-ma-fenway-boylston
  ["1254 Boylston St, Boston, MA 02215", [42.344941, -71.095734]],
  // https://www.afcurgentcare.com/malden/
  ["219 Centre St, Malden, MA 02148", [42.424754, -71.066291]],
]);

function key(street, zip) {
  const words = street.split(",")[0].toUpperCase().trim().split(/\s+/);
  if (words[0] === "ONE") words[0] = "1";
  words[words.length - 1] = suffixes[words.at(-1).replace(/\.$/, "")] ?? words.at(-1);
  return words.join(" ") + " " + zip;
}

async function points(layer, where, fields) {
  const query = new URLSearchParams({ where, outFields: fields, outSR: "4326", f: "json" });
  const res = await fetch(layer + "/query?" + query, { signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error("MassGIS returned HTTP " + res.status);
  const data = await res.json();
  if (data.error || data.exceededTransferLimit || !Array.isArray(data.features)) {
    throw new Error(data.error?.message ?? "Incomplete MassGIS response");
  }
  return data.features;
}

function add(index, id, { x, y }) {
  if (!(42 < y && y < 42.7 && -71.6 < x && x < -70.7)) return;
  if (!index.has(id)) index.set(id, new Set());
  index.get(id).add(JSON.stringify([+y.toFixed(6), +x.toFixed(6)]));
}

const sites = [...hospitals, ...urgentCare].map(site => {
  const id = key(site.address, site.address.match(/\b(\d{5})(?:-\d{4})?$/)?.[1]);
  // Both addresses are on the same campus. Keep Rowe Street for directions
  // while using the official hospital point for approximate map placement.
  // https://www.tuftsmedicine.org/get-care/locations/melrosewakefield-hospital-emergency-department-trauma-center
  const campus = id === "70 ROWE STREET 02176" ? "585 LEBANON STREET 02176" : id;
  return { ...site, id, campus };
});

// Multiple buildings can share a street address. Prefer the state's specific
// hospital point over a campus centroid, and never choose between tied matches.
const byHospital = new Map();
const byAddress = new Map();
for (const { attributes: a, geometry } of await points(facilities, "EMERGENCY_DEPT='Yes'", "STREET_ADDRESS,ZIP_CODE")) {
  add(byHospital, key(a.STREET_ADDRESS, a.ZIP_CODE), geometry);
}

const unresolved = sites.filter(site => site.kind !== "hospital" || byHospital.get(site.campus)?.size !== 1);
for (let i = 0; i < unresolved.length; i += 8) {
  const conditions = unresolved.slice(i, i + 8).map(({ id }) => {
    const [, number, street, zip] = id.match(/^([0-9A-Z-]+) ([A-Z0-9 .-]+) (\d{5})$/) ?? [];
    if (!zip) throw new Error("Check the street address and ZIP for " + id);
    return "(POSTCODE='" + zip + "' AND STREET_NAME='" + street + "' AND FULL_NUMBER_STANDARDIZED='" + number + "')";
  });
  const rows = await points(addresses, conditions.join(" OR "), "FULL_NUMBER_STANDARDIZED,STREET_NAME,POSTCODE");
  for (const { attributes: a, geometry } of rows) {
    add(byAddress, key(a.FULL_NUMBER_STANDARDIZED + " " + a.STREET_NAME, a.POSTCODE), geometry);
  }
}

const pins = {};
for (const { address, id, campus, kind } of sites) {
  const hospital = kind === "hospital" && byHospital.get(campus);
  const matches = hospital?.size === 1 ? hospital : byAddress.get(id);
  if (matches?.size === 1) pins[address] = JSON.parse([...matches][0]);
  else if (providerPoints.has(address)) pins[address] = providerPoints.get(address);
  else console.warn("Review " + address + " (" + (matches?.size ?? 0) + " address points)");
}
if (!Object.keys(pins).length) throw new Error("No care locations matched");
const output = new URL("../lib/careCoordinates.json", import.meta.url);
await writeFile(output, JSON.stringify(pins, null, 2) + "\n");
console.log("Wrote approximate map points for " + Object.keys(pins).length + " of " + sites.length + " locations.");

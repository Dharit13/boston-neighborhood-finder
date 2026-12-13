"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Neighborhood, Region, UserInput } from "@/lib/types";
import { getNeighborhoodExtra, HOBBY_OPTIONS } from "@/lib/neighborhoodExtras";
import { getNeighborhoodCulture } from "@/lib/neighborhoodCulture";
import {
  MBTA_LINE_HEX,
  MBTA_LINE_NAME,
  estimateStationWalkMinutes,
  planMbtaTrip,
  resolveDestinationCoords,
  type MbtaTripPlan,
} from "@/lib/mbtaTransit";
import { getMbtaOfficialUrl } from "@/components/ui/TransitDepartureBadge";
import MbtaAlertsPanel from "@/components/results/MbtaAlertsPanel";
import {
  BrandLogoBox,
  BuildingMonogramBox,
  VenueLogoBox,
  getVenueCategoryLabel,
  parsePlaceEntry,
} from "./BrandMark";

interface Props {
  neighborhood: Neighborhood;
  indexNumber: number;
  totalCount: number;
  nextNeighborhood: Neighborhood;
  prevNeighborhood: Neighborhood;
}

const REGION_LABELS: Record<Region, string> = {
  boston: "Boston Proper",
  "inner-suburb": "Inner Core",
  "outer-ring": "Greater Boston",
};

const APT_SLUGS: Record<string, string> = {
  "back-bay": "back-bay-boston-ma",
  "beacon-hill": "beacon-hill-boston-ma",
  "south-end": "south-end-boston-boston-ma",
  "south-boston": "south-boston-ma",
  seaport: "seaport-boston-ma",
  "east-boston": "east-boston-ma",
  "north-end": "north-end-boston-boston-ma",
  charlestown: "charlestown-ma",
  allston: "allston-ma",
  brighton: "brighton-ma",
  "fenway-kenmore": "fenway-boston-ma",
  "mission-hill": "mission-hill-ma",
  "jamaica-plain": "jamaica-plain-ma",
  roxbury: "roxbury-ma",
  "dorchester-north": "dorchester-ma",
  "dorchester-south": "dorchester-ma",
  roslindale: "roslindale-ma",
  "hyde-park": "hyde-park-ma",
  mattapan: "mattapan-ma",
  "west-roxbury": "west-roxbury-ma",
  "cambridge-harvard": "harvard-square-cambridge-ma",
  "cambridge-kendall": "kendall-square-cambridge-ma",
  "cambridge-central": "central-square-cambridge-ma",
  "cambridge-porter": "porter-square-cambridge-ma",
  "cambridge-inman": "inman-square-cambridge-ma",
  "somerville-davis": "davis-square-somerville-ma",
  "somerville-union": "union-square-somerville-ma",
  "somerville-assembly": "assembly-square-somerville-ma",
  "somerville-east": "east-somerville-somerville-ma",
  brookline: "brookline-ma",
  everett: "everett-ma",
  malden: "malden-ma",
  medford: "medford-ma",
  chelsea: "chelsea-ma",
  revere: "revere-ma",
  quincy: "quincy-ma",
  milton: "milton-ma",
  watertown: "watertown-ma",
  waltham: "waltham-ma",
  newton: "newton-ma",
  "financial-district": "financial-district-boston-ma",
  "west-end": "west-end-boston-boston-ma",
  "downtown-crossing": "downtown-boston-boston-ma",
  "chinatown-leather-district": "chinatown-boston-ma",
};

function getRentalPortalUrls(n: Neighborhood): {
  zillow: string;
  apartments: string;
} {
  const slug = (s: string) => s.replace(/\s+/g, "-");
  const prefixMatch = n.name.match(/^(Cambridge|Somerville)\s*-\s*(.+)$/);
  const city = prefixMatch
    ? prefixMatch[1]
    : n.region !== "boston"
    ? n.name
    : "Boston";
  const hood = prefixMatch
    ? prefixMatch[2]
    : n.region !== "boston"
    ? ""
    : n.name;
  const searchHood = hood
    .replace(/\s*\/\s*.*/g, "")
    .replace(/\s+(North|South)$/g, "");
  const zillowPath = searchHood
    ? `${slug(searchHood)}-${slug(city)}-MA_rb`
    : `${slug(city)}-MA_rb`;
  const aptSlug = APT_SLUGS[n.id] ?? `${slug(n.name).toLowerCase()}-ma`;

  return {
    zillow: `https://www.zillow.com/homes/for_rent/${zillowPath}/`,
    apartments: `https://www.apartments.com/${aptSlug}/`,
  };
}

export default function NeighborhoodShowcase({
  neighborhood: n,
  indexNumber,
  totalCount,
  nextNeighborhood,
  prevNeighborhood,
}: Props) {
  const extra = getNeighborhoodExtra(n.id);
  const culture = getNeighborhoodCulture(n.id, n.name);
  const rentalUrls = getRentalPortalUrls(n);

  const medianStudio = Math.round((n.rent.studio[0] + n.rent.studio[1]) / 2);
  const median1Br = Math.round((n.rent.oneBr[0] + n.rent.oneBr[1]) / 2);
  const median2Br = Math.round((n.rent.twoBr[0] + n.rent.twoBr[1]) / 2);

  const [tripPlan, setTripPlan] = useState<MbtaTripPlan | null>(null);

  useEffect(() => {
    let cancelled = false;
    const raw = sessionStorage.getItem("wizardInput");
    if (!raw) return;
    try {
      const parsed: Partial<UserInput> = JSON.parse(raw);
      const office = parsed.officeAddress?.trim();
      if (!office) return;
      resolveDestinationCoords(office).then((coords) => {
        if (cancelled || !coords) return;
        setTripPlan(
          planMbtaTrip(n.centroid.lat, n.centroid.lng, n.busRoutes, coords)
        );
      });
    } catch {
      /* ignore */
    }
    return () => {
      cancelled = true;
    };
  }, [n]);

  const gyms = (extra?.gyms ?? []).map((g) => parsePlaceEntry(g, "gym"));
  const groceries = (extra?.groceries ?? []).map((g) =>
    parsePlaceEntry(g, "grocery")
  );

  const formattedIndex = String(indexNumber).padStart(2, "0");
  const formattedTotal = String(totalCount).padStart(2, "0");

  return (
    <main className="flex-1 w-full bg-[#F5F5F7] text-[#1D1D1F]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 pt-7 pb-20 space-y-6">
        {/* === APPLE PRODUCT HEADER BAR === */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-2">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#6E6E73]">
              <Link
                href="/results"
                className="text-[#1D1D1F] hover:opacity-70 transition-opacity"
              >
                ← Shortlist &amp; Map
              </Link>
              <span>·</span>
              <Link
                href="/dashboard"
                className="hover:text-[#1D1D1F] transition-colors"
              >
                All 44 Areas
              </Link>
              <span>·</span>
              <span className="font-mono text-[11px]">
                {formattedIndex}/{formattedTotal} {REGION_LABELS[n.region]}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.02] text-[#1D1D1F]">
                {n.name}
              </h1>
              <span className="px-3.5 py-1.5 rounded-full bg-white text-xs font-semibold text-[#1D1D1F] shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
                {culture.persona}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={rentalUrls.zillow}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold transition-colors shadow-2xs"
            >
              Zillow Rentals ↗
            </a>
            <a
              href={rentalUrls.apartments}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full bg-white hover:bg-[#E8E8ED] text-xs font-semibold text-[#1D1D1F] transition-colors shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
            >
              Apartments.com ↗
            </a>
            <a
              href="https://www.mbta.com/trip-planner"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full bg-white hover:bg-[#E8E8ED] text-xs font-semibold text-[#1D1D1F] transition-colors shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
            >
              MBTA Trip Planner ↗
            </a>
          </div>
        </div>

        {/* ================================================================ */}
        {/* APPLE KEYNOTE SUMMARY FEATURE BENTO BOARD (12-COLUMN GRID)       */}
        {/* ================================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* BENTO TILE 1 (7 COLS): CENTERPIECE NEIGHBORHOOD VISUAL ANCHOR */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-7 relative rounded-[30px] overflow-hidden min-h-[360px] lg:min-h-[440px] bg-[#1D1D1F] shadow-[0_8px_30px_rgba(0,0,0,0.06)] flex flex-col justify-end"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/neighborhoods/${n.id}.jpg`}
              alt={n.name}
              className="neighborhood-photo absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

            <div className="relative z-10 p-6 sm:p-8 text-white space-y-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/75">
                The Character
              </span>
              <p className="text-lg sm:text-[21px] font-semibold leading-snug tracking-[-0.015em] max-w-2xl">
                {culture.editorialHeadline}
              </p>
            </div>
          </motion.section>

          {/* RIGHT 5 COLS STACK: BIG KEYNOTE NUMBERS + SPACE-BLACK MBTA TILE */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* BENTO TILE 2: OVERSIZED APPLE SPEC NUMBERS (RENT, WALK, TRANSIT, SAFETY) */}
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.04 }}
              className="rounded-[30px] bg-white p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between gap-5"
            >
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                    1BR Median Rent
                  </span>
                  <div className="text-4xl sm:text-[44px] font-bold tracking-[-0.04em] text-[#1D1D1F] leading-none mt-1">
                    ${median1Br.toLocaleString()}
                    <span className="text-base font-medium text-[#6E6E73] tracking-normal">
                      /mo
                    </span>
                  </div>
                </div>
                <div className="text-right text-xs text-[#6E6E73] space-y-0.5">
                  <div>
                    Studio{" "}
                    <strong className="font-mono text-[#1D1D1F]">
                      ${medianStudio.toLocaleString()}
                    </strong>
                  </div>
                  <div>
                    2 Bed{" "}
                    <strong className="font-mono text-[#1D1D1F]">
                      ${median2Br.toLocaleString()}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#F0F0F2]">
                <div>
                  <div className="text-3xl font-bold tracking-[-0.03em] text-[#1D1D1F]">
                    {n.walkScore}
                  </div>
                  <div className="text-xs font-medium text-[#6E6E73]">
                    Walk Score
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold tracking-[-0.03em] text-[#1D1D1F]">
                    {n.transitScore}
                  </div>
                  <div className="text-xs font-medium text-[#6E6E73]">
                    Transit Score
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold tracking-[-0.03em] text-[#1D1D1F]">
                    {n.safety}
                  </div>
                  <div className="text-xs font-medium text-[#6E6E73]">
                    Safety Index
                  </div>
                </div>
              </div>
            </motion.section>

            {/* BENTO TILE 3: SPACE-BLACK MBTA, SILVER LINE & COMMUTER RAIL TILE */}
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.08 }}
              className="flex-1 rounded-[30px] bg-[#1D1D1F] text-white p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.1)] flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A1A1A6]">
                  MBTA Subway &amp; Commuter Rail
                </span>
                <a
                  href="https://www.mbta.com/schedules/subway"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-full bg-white/12 hover:bg-white/20 text-[11px] font-semibold text-white transition-colors"
                >
                  MBTA.com ↗
                </a>
              </div>

              {/* Clickable Official MBTA Station Pills */}
              <div className="flex flex-wrap gap-2">
                {n.mbtaStations.slice(0, 4).map((s) => {
                  const walk = estimateStationWalkMinutes(
                    n.centroid.lat,
                    n.centroid.lng,
                    s.name
                  );
                  return (
                    <a
                      key={`${s.line}-${s.name}`}
                      href={getMbtaOfficialUrl(s.line)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/18 transition-colors text-xs font-medium"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: MBTA_LINE_HEX[s.line] }}
                      />
                      <span className="font-semibold">{s.name}</span>
                      <span className="text-white/65">· ~{walk}m</span>
                    </a>
                  );
                })}
                {n.busRoutes.slice(0, 3).map((route) => (
                  <a
                    key={route}
                    href={
                      route.startsWith("SL")
                        ? "https://www.mbta.com/schedules/silver"
                        : "https://www.mbta.com/schedules/bus"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/18 transition-colors text-xs font-medium"
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: route.startsWith("SL")
                          ? "#7C878E"
                          : "#F59E0B",
                      }}
                    />
                    <span>Route {route}</span>
                  </a>
                ))}
              </div>

              {/* Commuter Rail Hub Link */}
              <a
                href={culture.commuterRail.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3.5 rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 transition-colors flex items-center gap-3"
              >
                <span className="w-10 h-10 rounded-xl bg-[#80276C] text-white font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                  CR
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white truncate">
                      {culture.commuterRail.station}
                    </span>
                    <span className="text-[11px] text-[#A1A1A6] flex-shrink-0">
                      {culture.commuterRail.access} ↗
                    </span>
                  </div>
                  <p className="text-[11px] text-[#A1A1A6] truncate mt-0.5">
                    {culture.commuterRail.lines}
                  </p>
                </div>
              </a>
            </motion.section>
          </div>

          {/* OPTIONAL SAVED DOOR-TO-DOOR COMMUTE STRIP (12 COLS IF OFFICE SET) */}
          {tripPlan && (
            <section className="lg:col-span-12 rounded-[26px] bg-white p-5 sm:px-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0071E3]">
                  Your Saved Commute Route
                </span>
                <h2 className="text-lg font-bold text-[#1D1D1F]">
                  {n.name} → {tripPlan.destination.label} (~
                  {tripPlan.totalMinutes} min total)
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-3 py-1.5 rounded-full bg-[#F5F5F7] font-medium">
                  1. Walk ~{tripPlan.walkToBoardMinutes}m to{" "}
                  <strong>{tripPlan.boardStation.name}</strong> (
                  {MBTA_LINE_NAME[tripPlan.boardStation.line]})
                </span>
                {tripPlan.transfers.map((tr, i) => (
                  <span
                    key={`${tr.station}-${i}`}
                    className="px-3 py-1.5 rounded-full bg-[#EFF6FF] text-[#0071E3] font-semibold"
                  >
                    2. Transfer at {tr.station} → {MBTA_LINE_NAME[tr.toLine]}
                  </span>
                ))}
                <span className="px-3 py-1.5 rounded-full bg-[#F5F5F7] font-medium">
                  Exit <strong>{tripPlan.exitStation.name}</strong> (~
                  {tripPlan.exitStation.walkMinutes}m walk)
                </span>
              </div>
            </section>
          )}

          {/* BENTO TILE 4 (6 COLS): BIG GYM & BOUTIQUE STUDIO APP-ICON BOARD */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="lg:col-span-6 rounded-[30px] bg-white p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] space-y-6"
          >
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Gyms &amp; Boutique Studios
              </span>
              <h2 className="text-2xl sm:text-[26px] font-bold tracking-[-0.025em] text-[#1D1D1F] mt-1">
                Walk to your workout.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {gyms.map((gym) => (
                <a
                  key={`${gym.name}-${gym.locationNote}`}
                  href={gym.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F5F5F7] hover:bg-[#EBEBF0] transition-colors"
                >
                  <BrandLogoBox name={gym.name} kind="gym" size="lg" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <h3 className="text-sm font-bold text-[#1D1D1F] truncate">
                        {gym.name}
                      </h3>
                      <span className="text-xs text-[#6E6E73] group-hover:text-[#0071E3] flex-shrink-0">
                        ↗
                      </span>
                    </div>
                    {gym.locationNote && (
                      <div className="text-xs text-[#6E6E73] truncate">
                        {gym.locationNote}
                      </div>
                    )}
                    {gym.walkTime && (
                      <div className="text-[11px] font-semibold text-[#0071E3] mt-1">
                        {gym.walkTime}
                      </div>
                    )}
                  </div>
                </a>
              ))}
            </div>

            {extra && Object.entries(extra.hobbies).length > 0 && (
              <div className="pt-4 border-t border-[#F0F0F2] flex flex-wrap gap-2">
                {Object.entries(extra.hobbies).map(([hId, desc]) => {
                  const label =
                    HOBBY_OPTIONS.find((o) => o.id === hId)?.label ?? hId;
                  return (
                    <div
                      key={hId}
                      className="w-full p-3 rounded-2xl bg-[#F5F5F7] text-xs leading-snug"
                    >
                      <strong className="text-[#1D1D1F]">{label}:</strong>{" "}
                      <span className="text-[#515154]">{desc}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.section>

          {/* BENTO TILE 5 (6 COLS): BIG GROCERY LOGOS + WEEKLY FARMERS MARKET SCHEDULE */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.12 }}
            className="lg:col-span-6 rounded-[30px] bg-white p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between gap-6"
          >
            <div className="space-y-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Groceries &amp; Open-Air Produce
                </span>
                <h2 className="text-2xl sm:text-[26px] font-bold tracking-[-0.025em] text-[#1D1D1F] mt-1">
                  Daily markets &amp; farm stands.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {groceries.map((g) => (
                  <a
                    key={`${g.name}-${g.locationNote}`}
                    href={g.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F5F5F7] hover:bg-[#EBEBF0] transition-colors"
                  >
                    <BrandLogoBox name={g.name} kind="grocery" size="lg" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <h3 className="text-sm font-bold text-[#1D1D1F] truncate">
                          {g.name}
                        </h3>
                        <span className="text-xs text-[#6E6E73] group-hover:text-[#0071E3] flex-shrink-0">
                          ↗
                        </span>
                      </div>
                      {g.locationNote && (
                        <div className="text-xs text-[#6E6E73] truncate">
                          {g.locationNote}
                        </div>
                      )}
                      {g.walkTime && (
                        <div className="text-[11px] font-semibold text-[#15803D] mt-1">
                          {g.walkTime}
                        </div>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Farmers Market Feature Highlight Card */}
            <a
              href={culture.farmersMarket.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 sm:p-5 rounded-[22px] bg-[#ECFDF5] hover:bg-[#D1FAE5]/80 transition-colors flex items-start gap-4"
            >
              <div className="w-[54px] h-[54px] rounded-[16px] bg-[#14532D] text-white flex flex-col items-center justify-center flex-shrink-0 shadow-xs">
                <span className="text-xs font-extrabold">FARM</span>
                <span className="text-[8px] font-mono tracking-wider opacity-80">
                  MKT
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#14532D] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                    {culture.farmersMarket.schedule}
                  </span>
                  <span className="text-xs font-semibold text-[#14532D]">
                    Details ↗
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#14532D] mt-1.5">
                  {culture.farmersMarket.name}
                </h3>
                <p className="text-xs text-[#166534] mt-0.5 leading-relaxed">
                  {culture.farmersMarket.note}
                </p>
              </div>
            </a>
          </motion.section>

          {/* BENTO TILE 6 (7 COLS): THINGS TO DO — FOOD HALLS, MUSEUMS, THEATERS, CINEMAS, ARENAS & HOTELS */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.14 }}
            className="lg:col-span-7 rounded-[30px] bg-white p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] space-y-6"
          >
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Museums · Food Halls · Theaters · Cinemas · Arenas · Hotels
              </span>
              <h2 className="text-2xl sm:text-[26px] font-bold tracking-[-0.025em] text-[#1D1D1F] mt-1">
                Culture &amp; weekend anchors.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {culture.venues.map((v) => (
                <a
                  key={v.name}
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5 p-4 rounded-2xl bg-[#F5F5F7] hover:bg-[#EBEBF0] transition-colors"
                >
                  <VenueLogoBox name={v.name} category={v.category} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                        {getVenueCategoryLabel(v.category)} · {v.proximity}
                      </span>
                      <span className="text-xs text-[#6E6E73] group-hover:text-[#0071E3] flex-shrink-0">
                        ↗
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#1D1D1F] mt-0.5 leading-snug">
                      {v.name}
                    </h3>
                    <p className="text-xs text-[#515154] mt-1 leading-relaxed">
                      {v.highlight}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.section>

          {/* BENTO TILE 7 (5 COLS): COMMUNITY BUILDINGS TO LIVE IN */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.16 }}
            className="lg:col-span-5 rounded-[30px] bg-white p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between gap-5"
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                    Residential Communities
                  </span>
                  <h2 className="text-2xl sm:text-[26px] font-bold tracking-[-0.025em] text-[#1D1D1F] mt-1">
                    Places to live.
                  </h2>
                </div>
                {extra && (
                  <span className="px-3 py-1 rounded-full bg-[#F5F5F7] text-[11px] font-semibold text-[#1D1D1F]">
                    {extra.buildingType}
                  </span>
                )}
              </div>

              <div className="space-y-3">
                {culture.communities.map((c) => (
                  <a
                    key={c.name}
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F5F5F7] hover:bg-[#EBEBF0] transition-colors"
                  >
                    <BuildingMonogramBox name={c.name} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0071E3]">
                          {c.style}
                        </span>
                        <span className="text-xs text-[#6E6E73] group-hover:text-[#0071E3]">
                          ↗
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#1D1D1F] mt-0.5">
                        {c.name}
                      </h3>
                      <p className="text-xs text-[#515154] mt-0.5 leading-relaxed">
                        {c.note}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <a
              href={rentalUrls.zillow}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-2xl bg-[#1D1D1F] hover:bg-[#333336] text-white text-xs font-semibold text-center transition-colors"
            >
              Browse All {n.name} Listings on Zillow ↗
            </a>
          </motion.section>

          {/* BENTO ROW 4: CANDID LANDLORD REALITY (6 COLS) + STREET REALITY & LIVE ALERTS (6 COLS) */}
          {extra && (
            <>
              <section className="lg:col-span-6 rounded-[30px] bg-white p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] space-y-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Landlords &amp; Lease Reality
                </span>
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                  Who owns the buildings
                </h3>
                <p className="text-sm text-[#515154] leading-relaxed">
                  {extra.landlordReality}
                </p>

                <ul className="pt-3 border-t border-[#F0F0F2] space-y-1.5">
                  {n.localTips
                    .split(/(?<!\bSt|\bMt|\bDr|\bAve|\bSq)\.\s+/)
                    .filter((tip: string) => tip.trim().length > 0)
                    .map((tip: string, i: number) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-[#6E6E73] leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-1.5 flex-shrink-0" />
                        <span>{tip.replace(/\.$/, "").trim()}.</span>
                      </li>
                    ))}
                </ul>
              </section>

              <section className="lg:col-span-6 rounded-[30px] bg-white p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                    Night Walkability &amp; Street Context
                  </span>
                  <h3 className="text-xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                    On-the-ground feel
                  </h3>
                  <p className="text-sm text-[#515154] leading-relaxed">
                    {extra.streetReality}
                  </p>
                </div>

                <MbtaAlertsPanel lines={n.mbtaLines} />
              </section>
            </>
          )}
        </div>

        {/* === NEXT / PREVIOUS NEIGHBORHOOD SWITCHER CARDS === */}
        <footer className="pt-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Link
              href={`/neighborhood/${prevNeighborhood.id}`}
              className="group p-4 rounded-[26px] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-md transition-all flex items-center gap-4"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/neighborhoods/${prevNeighborhood.id}.jpg`}
                alt={prevNeighborhood.name}
                className="neighborhood-photo w-20 h-16 rounded-2xl object-cover flex-shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-[#6E6E73]">
                  ← Previous Neighborhood
                </div>
                <div className="text-base font-bold text-[#1D1D1F] truncate mt-0.5 group-hover:text-[#0071E3] transition-colors">
                  {prevNeighborhood.name}
                </div>
              </div>
            </Link>

            <Link
              href={`/neighborhood/${nextNeighborhood.id}`}
              className="group p-4 rounded-[26px] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-md transition-all flex items-center justify-between gap-4 text-right"
            >
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold text-[#6E6E73]">
                  Next Neighborhood →
                </div>
                <div className="text-base font-bold text-[#1D1D1F] truncate mt-0.5 group-hover:text-[#0071E3] transition-colors">
                  {nextNeighborhood.name}
                </div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/neighborhoods/${nextNeighborhood.id}.jpg`}
                alt={nextNeighborhood.name}
                className="neighborhood-photo w-20 h-16 rounded-2xl object-cover flex-shrink-0"
              />
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 px-2 text-xs text-[#6E6E73]">
            <span>Greater Boston · 44 Neighborhood Feature Boards</span>
            <div className="flex flex-wrap items-center gap-5 font-medium">
              <a
                href="https://www.mbta.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1D1D1F]"
              >
                MBTA.com ↗
              </a>
              <a
                href="https://www.mbta.com/schedules/subway"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1D1D1F]"
              >
                Subway Map ↗
              </a>
              <a
                href="https://www.mbta.com/schedules/commuter-rail"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1D1D1F]"
              >
                Commuter Rail ↗
              </a>
              <a
                href="https://www.mbta.com/alerts/subway"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1D1D1F]"
              >
                Live T Alerts ↗
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}

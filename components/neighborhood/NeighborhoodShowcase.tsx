"use client";

import { useEffect, useState } from "react";
import SaveButton from "@/components/saved/SaveButton";
import Link from "next/link";
import { Icon } from "@/components/gallery/Artwork";
import styles from "./GuideNavigation.module.css";
import RegionalTravel from "./RegionalTravel";
import travelStyles from "./RegionalTravel.module.css";
import type { Neighborhood, Region, UserInput } from "@/lib/types";
import { getNeighborhoodExtra, HOBBY_OPTIONS } from "@/lib/neighborhoodExtras";
import { getNeighborhoodCulture } from "@/lib/neighborhoodCulture";
import {
  MBTA_LINE_NAME,
  planMbtaTrip,
  resolveDestinationCoords,
  type MbtaTripPlan,
} from "@/lib/mbtaTransit";
import { getMbtaOfficialUrl } from "@/components/ui/TransitDepartureBadge";
import LineBadges from "@/components/ui/LineBadges";
import { neighborhoodStops } from "@/lib/neighborhoodTransit";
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

function GuideDirection({ direction, area }: {
  direction: "Previous" | "Next";
  area: Pick<Neighborhood, "id" | "name">;
}) {
  const previous = direction === "Previous";
  const prefix = area.name.match(/^(Cambridge|Somerville) - /)?.[0] ?? "";
  return (
    <Link
      href={`/neighborhood/${area.id}`}
      rel={previous ? "prev" : "next"}
      aria-label={`${direction} neighborhood, ${area.name}`}
      className={styles.direction}
    >
      <span className={styles.arrow}>
        <Icon name={previous ? "left" : "right"} size={18} />
      </span>
      <span>
        <span className={styles.label}>{direction}</span>
        <span className={styles.destination}>
          <span className={styles.city}>{prefix}</span>{area.name.slice(prefix.length)}
        </span>
      </span>
    </Link>
  );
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
    try {
      const raw = sessionStorage.getItem("wizardInput");
      if (!raw) return;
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
    <main className={`${styles.guide} flex-1 w-full`}>
      <nav aria-label="Neighborhood guides" className={styles.bar}>
        <div className={styles.row}>
          <GuideDirection direction="Previous" area={prevNeighborhood} />
          <Link
            href="/dashboard"
            aria-label={`All neighborhoods, guide ${indexNumber} of ${totalCount}`}
            className={styles.index}
          >
            <Icon name="all" size={16} />
            <span className={styles.all}>All neighborhoods</span>
            <span className={styles.count}>{formattedIndex} / {formattedTotal}</span>
          </Link>
          <GuideDirection direction="Next" area={nextNeighborhood} />
        </div>
      </nav>
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 pt-7 pb-20 space-y-6 wrap-anywhere">
        <div className="flex flex-wrap items-end justify-between gap-5 pb-2">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5 text-sm font-medium text-[#c4c6bf]">
              <Link
                href="/results"
                className="text-[#ff9066] hover:underline underline-offset-4"
              >
                ← Shortlist &amp; Map
              </Link>
              <span>·</span>
              <span>{REGION_LABELS[n.region]}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className={styles.title}>
                {n.name}
              </h1>
              <span className={styles.persona}>
                {culture.persona}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <SaveButton item={{ id: "area:" + n.id, title: n.name, href: "/neighborhood/" + n.id, category: "Neighborhoods" }} />
            <a
              href={rentalUrls.zillow}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-semibold transition-colors shadow-2xs"
            >
              Zillow Rentals ↗
            </a>
            <a
              href={rentalUrls.apartments}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-sm font-semibold text-white transition-colors shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
            >
              Apartments.com ↗
            </a>
            <a
              href="#airport-rail"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#ff9066] hover:bg-[#ffab8c] text-[#101110] text-sm font-semibold transition-colors"
            >
              Airport &amp; rail <Icon name="south" size={15} />
            </a>
            <Link href={`/care?near=${n.id}`} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#115c53] hover:bg-[#0f4842] text-white text-sm font-semibold transition-colors">
              <Icon name="care" size={17} /> Nearby care
            </Link>
            <a
              href="https://www.mbta.com/trip-planner"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full bg-[#f4f2eb] hover:bg-[#E8E8ED] text-sm font-semibold text-[#1D1D1F] transition-colors shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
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
          <section data-reveal
            className="lg:col-span-7 relative rounded-[30px] overflow-hidden min-h-[360px] lg:min-h-[440px] bg-[#1D1D1F] shadow-[0_8px_30px_rgba(0,0,0,0.06)] flex flex-col justify-end"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/neighborhoods/${n.id}.jpg`}
              alt={n.name}
              className="neighborhood-photo absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/90 via-black/55 to-transparent" />

            <div className="relative z-10 p-6 sm:p-8 text-[#f4f2eb] space-y-1.5">
              <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-[#ff9066]">
                The Character
              </span>
              <p className="[font-family:var(--font-display)] text-[22px] sm:text-[29px] font-bold leading-[1.13] tracking-[-0.025em] max-w-2xl">
                {culture.editorialHeadline}
              </p>
            </div>
          </section>

          {/* RIGHT 5 COLS STACK: BIG KEYNOTE NUMBERS + SPACE-BLACK MBTA TILE */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* BENTO TILE 2: OVERSIZED APPLE SPEC NUMBERS (RENT, WALK, TRANSIT, SAFETY) */}
            <section data-reveal
              className="rounded-[30px] bg-[#ff9066] p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between gap-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-[#3b2119]">
                    Estimated 1BR rent
                  </span>
                  <div className="text-4xl sm:text-[50px] [font-family:var(--font-display)] font-extrabold tracking-[-0.04em] text-[#101110] leading-none mt-1">
                    ${median1Br.toLocaleString()}
                    <span className="text-base font-medium text-[#3b2119] tracking-normal">
                      /mo
                    </span>
                  </div>
                </div>
                <div className="text-right text-sm text-[#3b2119] space-y-0.5">
                  <div>
                    Studio{" "}
                    <strong className="tabular-nums text-[#101110]">
                      ${medianStudio.toLocaleString()}
                    </strong>
                  </div>
                  <div>
                    2 Bed{" "}
                    <strong className="tabular-nums text-[#101110]">
                      ${median2Br.toLocaleString()}
                    </strong>
                  </div>
                </div>
              </div>

              <p className="text-sm leading-snug text-[#3b2119]">
                Estimates use the midpoint of each rent range in our research snapshot. Check current listings for today’s prices.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-black/20">
                <div>
                  <div className="text-3xl [font-family:var(--font-display)] font-extrabold tracking-[-0.03em] text-[#101110]">
                    {n.walkScore}
                  </div>
                  <div className="text-sm font-medium text-[#3b2119]">
                    Walk Score
                  </div>
                </div>
                <div>
                  <div className="text-3xl [font-family:var(--font-display)] font-extrabold tracking-[-0.03em] text-[#101110]">
                    {n.transitScore}
                  </div>
                  <div className="text-sm font-medium text-[#3b2119]">
                    Transit Score
                  </div>
                </div>
                <div>
                  <div className="text-3xl [font-family:var(--font-display)] font-extrabold tracking-[-0.03em] text-[#101110]">
                    {n.safety}
                  </div>
                  <div className="text-sm font-medium text-[#3b2119]">
                    Safety Index
                  </div>
                </div>
              </div>
            </section>

            {/* Local transit */}
            <section data-reveal
              className={`${travelStyles.panel} flex-1 shadow-[0_8px_30px_rgba(0,0,0,0.1)] flex flex-col justify-between gap-4`}
            >
              <div className={travelStyles.heading}>
                <h2>Local MBTA service</h2>
                <a
                  href="https://www.mbta.com/schedules/subway"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-full bg-white/12 hover:bg-white/20 whitespace-nowrap text-sm font-semibold text-white transition-colors"
                >
                  MBTA.com ↗
                </a>
              </div>

              {/* Clickable Official MBTA Station Pills */}
              <div className="flex flex-wrap gap-2">
                {neighborhoodStops(n).slice(0, 4).map(stop => (
                  <a
                    key={stop.id}
                    href={`https://www.mbta.com/stops/${stop.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/18 transition-colors text-[0.9375rem] font-medium"
                  >
                    <LineBadges lines={stop.lines} />
                    <span className="font-semibold">{stop.name}</span>
                    {stop.walkMinutes && <span className="text-white/90 whitespace-nowrap">· ~{stop.walkMinutes}m</span>}
                  </a>
                ))}
                {n.busRoutes.slice(0, 3).map((route) => (
                  <a
                    key={route}
                    href={getMbtaOfficialUrl(route.startsWith("SL") ? "silver" : "bus")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/18 transition-colors text-sm font-medium"
                  >
                    <LineBadges lines={[route.startsWith("SL") ? "silver" : "bus"]} />
                    <span>Route {route}</span>
                  </a>
                ))}
              </div>
            </section>
          </div>

          <div id="airport-rail" className="lg:col-span-12 scroll-mt-[calc(var(--site-nav-height)+88px)]">
            <RegionalTravel center={n.centroid} />
          </div>

          {/* OPTIONAL SAVED DOOR-TO-DOOR COMMUTE STRIP (12 COLS IF OFFICE SET) */}
          {tripPlan && (
            <section className="lg:col-span-12 rounded-[26px] bg-[#f4f2eb] p-5 sm:px-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-[#005ab5]">
                  Your Saved Commute Route
                </span>
                <h2 className="text-lg font-bold text-[#1D1D1F]">
                  {n.name} → {tripPlan.destination.label} (~
                  {tripPlan.totalMinutes} min total)
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="px-3 py-1.5 rounded-full bg-[#eae8e2] font-medium">
                  1. Walk ~{tripPlan.walkToBoardMinutes}m to{" "}
                  <strong>{tripPlan.boardStation.name}</strong> (
                  {MBTA_LINE_NAME[tripPlan.boardStation.line]})
                </span>
                {tripPlan.transfers.map((tr, i) => (
                  <span
                    key={`${tr.station}-${i}`}
                    className="px-3 py-1.5 rounded-full bg-[#EFF6FF] text-[#005ab5] font-semibold"
                  >
                    2. Transfer at {tr.station} → {MBTA_LINE_NAME[tr.toLine]}
                  </span>
                ))}
                <span className="px-3 py-1.5 rounded-full bg-[#eae8e2] font-medium">
                  Exit <strong>{tripPlan.exitStation.name}</strong> (~
                  {tripPlan.exitStation.walkMinutes}m walk)
                </span>
              </div>
            </section>
          )}

          {/* BENTO TILE 4 (6 COLS): BIG GYM & BOUTIQUE STUDIO APP-ICON BOARD */}
          <section data-reveal
            className="lg:col-span-6 rounded-[30px] bg-[#f4f2eb] p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col gap-6"
          >
            <div>
              <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-[#54545a]">
                Gyms &amp; Boutique Studios
              </span>
              <h2 className="text-2xl sm:text-[26px] font-bold tracking-[-0.025em] text-[#1D1D1F] mt-1">
                Walk to your workout.
              </h2>
            </div>

            <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 gap-3.5 lg:auto-rows-fr">
              {gyms.map((gym) => (
                <a
                  key={`${gym.name}-${gym.locationNote}`}
                  href={gym.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center gap-3.5 sm:last:odd:col-span-2 p-3.5 rounded-2xl bg-[#eae8e2] hover:bg-[#e1ddd3] transition-colors ${
                    gyms.length <= groceries.length ? "lg:col-span-2" : ""
                  }`}
                >
                  <BrandLogoBox name={gym.name} kind="gym" size="lg" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <h3 className="text-base font-bold text-[#1D1D1F] leading-tight">
                        {gym.name}
                      </h3>
                      <span className="text-sm text-[#54545a] group-hover:text-[#005ab5] flex-shrink-0">
                        ↗
                      </span>
                    </div>
                    {gym.locationNote && (
                      <div className="text-sm text-[#54545a]">
                        {gym.locationNote}
                      </div>
                    )}
                    {gym.walkTime && (
                      <div className="text-sm font-semibold text-[#005ab5] mt-1">
                        {gym.walkTime}
                      </div>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* BENTO TILE 5 (6 COLS): BIG GROCERY LOGOS + WEEKLY FARMERS MARKET SCHEDULE */}
          <section data-reveal
            className="lg:col-span-6 rounded-[30px] bg-[#f4f2eb] p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col gap-3.5"
          >
            <div className="space-y-6">
              <div>
                <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-[#54545a]">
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
                    className="group flex items-center gap-3.5 sm:last:odd:col-span-2 p-3.5 rounded-2xl bg-[#eae8e2] hover:bg-[#e1ddd3] transition-colors"
                  >
                    <BrandLogoBox name={g.name} kind="grocery" size="lg" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <h3 className="text-base font-bold text-[#1D1D1F] leading-tight">
                          {g.name}
                        </h3>
                        <span className="text-sm text-[#54545a] group-hover:text-[#005ab5] flex-shrink-0">
                          ↗
                        </span>
                      </div>
                      {g.locationNote && (
                        <div className="text-sm text-[#54545a]">
                          {g.locationNote}
                        </div>
                      )}
                      {g.walkTime && (
                        <div className="text-sm font-semibold text-[#15803D] mt-1">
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
                <span className="text-sm font-extrabold">FARM</span>
                <span className="text-xs font-mono tracking-wider">
                  MKT
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#14532D] text-white font-mono text-[0.8125rem] font-bold uppercase tracking-wider">
                    {culture.farmersMarket.schedule}
                  </span>
                  <span className="text-sm font-semibold text-[#14532D]">
                    Details ↗
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#14532D] mt-1.5">
                  {culture.farmersMarket.name}
                </h3>
                <p className="text-[0.9375rem] text-[#166534] mt-0.5 leading-relaxed">
                  {culture.farmersMarket.note}
                </p>
              </div>
            </a>
          </section>

          {extra && Object.entries(extra.hobbies).length > 0 && (
            <section aria-label="Local activities" className="lg:col-span-12 flex flex-wrap gap-3">
              {Object.entries(extra.hobbies).map(([hId, desc]) => {
                const label =
                  HOBBY_OPTIONS.find((o) => o.id === hId)?.label ?? hId;
                return (
                  <div
                    key={hId}
                    className="flex-1 basis-56 rounded-2xl bg-[#f4f2eb] px-5 py-4 text-[0.9375rem] leading-relaxed shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
                  >
                    <strong className="text-[#1D1D1F]">{label}:</strong>{" "}
                    <span className="text-[#515154]">{desc}</span>
                  </div>
                );
              })}
            </section>
          )}

          {/* BENTO TILE 6 (7 COLS): THINGS TO DO — FOOD HALLS, MUSEUMS, THEATERS, CINEMAS, ARENAS & HOTELS */}
          <section data-reveal
            className="lg:col-span-7 rounded-[30px] bg-[#f4f2eb] p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] space-y-6"
          >
            <div>
              <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-[#54545a]">
                Museums · Food Halls · Theaters · Cinemas · Arenas · Hotels
              </span>
              <h2 className="text-2xl sm:text-[26px] font-bold tracking-[-0.025em] text-[#1D1D1F] mt-1">
                Culture &amp; weekend anchors.
              </h2>
              <Link href="/food-halls" className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#005ab5] hover:underline">
                Explore Boston food halls <Icon name="right" size={17} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {culture.venues.map((v) => (
                <a
                  key={v.name}
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5 p-4 rounded-2xl bg-[#eae8e2] hover:bg-[#e1ddd3] transition-colors"
                >
                  <VenueLogoBox name={v.name} category={v.category} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[0.8125rem] font-semibold uppercase tracking-wider text-[#54545a]">
                        {getVenueCategoryLabel(v.category)} · {v.proximity}
                      </span>
                      <span className="text-sm text-[#54545a] group-hover:text-[#005ab5] flex-shrink-0">
                        ↗
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#1D1D1F] mt-0.5 leading-snug">
                      {v.name}
                    </h3>
                    <p className="text-[0.9375rem] text-[#414146] mt-1 leading-relaxed">
                      {v.highlight}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* BENTO TILE 7 (5 COLS): COMMUNITY BUILDINGS TO LIVE IN */}
          <section data-reveal
            className="lg:col-span-5 rounded-[30px] bg-[#f4f2eb] p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between gap-5"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-[#54545a]">
                    Residential Communities
                  </span>
                  <h2 className="text-2xl sm:text-[26px] font-bold tracking-[-0.025em] text-[#1D1D1F] mt-1">
                    Places to live.
                  </h2>
                </div>
                {extra && (
                  <span className="px-3 py-1 rounded-full bg-[#eae8e2] text-sm font-semibold text-[#1D1D1F]">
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
                    className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#eae8e2] hover:bg-[#e1ddd3] transition-colors"
                  >
                    <BuildingMonogramBox name={c.name} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[0.8125rem] font-semibold uppercase tracking-wider text-[#005ab5]">
                          {c.style}
                        </span>
                        <span className="text-sm text-[#54545a] group-hover:text-[#005ab5]">
                          ↗
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#1D1D1F] mt-0.5">
                        {c.name}
                      </h3>
                      <p className="text-[0.9375rem] text-[#414146] mt-0.5 leading-relaxed">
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
              className="w-full py-3 rounded-2xl bg-[#1D1D1F] hover:bg-[#333336] text-white text-sm font-semibold text-center transition-colors"
            >
              Browse All {n.name} Listings on Zillow ↗
            </a>
          </section>

          {/* BENTO ROW 4: CANDID LANDLORD REALITY (6 COLS) + STREET REALITY & LIVE ALERTS (6 COLS) */}
          {extra && (
            <>
              <section className="lg:col-span-6 rounded-[30px] bg-[#f4f2eb] p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] space-y-3">
                <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-[#54545a]">
                  Landlords &amp; Lease Reality
                </span>
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                  Who owns the buildings
                </h3>
                <p className="text-base text-[#414146] leading-relaxed">
                  {extra.landlordReality}
                </p>

                <ul className="pt-3 border-t border-black/10 space-y-1.5">
                  {n.localTips
                    .split(/(?<!\bSt|\bMt|\bDr|\bAve|\bSq)\.\s+/)
                    .filter((tip: string) => tip.trim().length > 0)
                    .map((tip: string, i: number) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-[0.9375rem] text-[#515154] leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-1.5 flex-shrink-0" />
                        <span>{tip.replace(/\.$/, "").trim()}.</span>
                      </li>
                    ))}
                </ul>
              </section>

              <section className="lg:col-span-6 rounded-[30px] bg-[#f4f2eb] p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-[#54545a]">
                    Night Walkability &amp; Street Context
                  </span>
                  <h3 className="text-xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                    On-the-ground feel
                  </h3>
                  <p className="text-base text-[#414146] leading-relaxed">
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
              className="group p-4 rounded-[26px] bg-[#f4f2eb] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-md transition-all flex items-center gap-4"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/neighborhoods/${prevNeighborhood.id}.jpg`}
                alt={prevNeighborhood.name}
                className="neighborhood-photo w-20 h-16 rounded-2xl object-cover flex-shrink-0"
              />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#54545a]">
                  ← Previous Neighborhood
                </div>
                <div className="text-base font-bold text-[#1D1D1F] leading-tight mt-0.5 group-hover:text-[#9b3612] transition-colors">
                  {prevNeighborhood.name}
                </div>
              </div>
            </Link>

            <Link
              href={`/neighborhood/${nextNeighborhood.id}`}
              className="group p-4 rounded-[26px] bg-[#f4f2eb] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-md transition-all flex items-center justify-between gap-4 text-right"
            >
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-[#54545a]">
                  Next Neighborhood →
                </div>
                <div className="text-base font-bold text-[#1D1D1F] leading-tight mt-0.5 group-hover:text-[#9b3612] transition-colors">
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

          <div className="flex flex-wrap items-center justify-between gap-4 px-2 text-sm text-[#c4c6bf]">
            <span>Greater Boston · {totalCount} neighborhoods</span>
            <div className="flex flex-wrap items-center gap-5 font-medium">
              <a
                href="https://www.mbta.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ff9066]"
              >
                MBTA.com ↗
              </a>
              <a
                href="https://www.mbta.com/schedules/subway"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ff9066]"
              >
                Subway Map ↗
              </a>
              <a
                href="https://www.mbta.com/schedules/commuter-rail"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ff9066]"
              >
                Commuter Rail ↗
              </a>
              <a
                href="https://www.mbta.com/alerts/subway"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ff9066]"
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

"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { ScoredNeighborhood, UserInput, Region } from "@/lib/types";
import { getRentAsPercentOfIncome } from "@/lib/budget";
import {
  MBTA_LINE_HEX,
  MBTA_LINE_NAME,
  type MbtaTripPlan,
} from "@/lib/mbtaTransit";
import { getNeighborhoodExtra, HOBBY_OPTIONS } from "@/lib/neighborhoodExtras";
import { neighborhoodStops } from "@/lib/neighborhoodTransit";
import RegionalTravel from "@/components/neighborhood/RegionalTravel";
import TransitDepartureBadge from "@/components/ui/TransitDepartureBadge";
import MbtaAlertsPanel from "./MbtaAlertsPanel";
import { useAiErrorState, formatResetAt } from "./useAiErrorState";

interface Props {
  scored: ScoredNeighborhood;
  navigation?: React.ReactNode;
  tripPlan?: MbtaTripPlan | null;
  userInput: UserInput;
  monthlyIncome: number;
  isComparing?: boolean;
  onToggleCompare?: (id: string) => void;
  onClose: () => void;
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

const ZILLOW_OVERRIDES: Record<string, string> = {
  seaport: "https://www.zillow.com/boston-ma-02210/rentals/",
  "financial-district": "https://www.zillow.com/boston-ma-02110/rentals/",
  "cambridge-kendall": "https://www.zillow.com/cambridge-ma-02142/rentals/",
  "cambridge-central": "https://www.zillow.com/cambridge-ma-02139/rentals/",
  "cambridge-porter":
    "https://www.zillow.com/homes/for_rent/Porter-Square-Somerville-MA_rb/",
  "cambridge-inman":
    "https://www.zillow.com/homes/for_rent/Inman-Square-Somerville-MA_rb/",
  "somerville-assembly":
    "https://www.zillow.com/homes/for_rent/Assembly-Square-Somerville-MA_rb/",
};

function getRentalUrls(
  id: string,
  name: string,
  region: string
): { zillow: string; apartments: string } {
  let city: string;
  let hood: string;

  const prefixMatch = name.match(/^(Cambridge|Somerville)\s*-\s*(.+)$/);
  if (prefixMatch) {
    city = prefixMatch[1];
    hood = prefixMatch[2];
  } else if (region !== "boston") {
    city = name;
    hood = "";
  } else {
    city = "Boston";
    hood = name;
  }

  const searchHood = hood
    .replace(/\s*\/\s*.*/g, "")
    .replace(/\s+(North|South)$/g, "");

  const slug = (s: string) => s.replace(/\s+/g, "-");

  const zillowUrl =
    ZILLOW_OVERRIDES[id] ??
    (() => {
      const zillowPath = searchHood
        ? `${slug(searchHood)}-${slug(city)}-MA_rb`
        : `${slug(city)}-MA_rb`;
      return `https://www.zillow.com/homes/for_rent/${zillowPath}/`;
    })();

  const aptSlug = APT_SLUGS[id] ?? `${slug(name).toLowerCase()}-ma`;

  return {
    zillow: zillowUrl,
    apartments: `https://www.apartments.com/${aptSlug}/`,
  };
}

function ScoreBar({ label, score }: { label: string; score: number }) {
  const fill =
    score >= 70
      ? "bg-[#1B4965]"
      : score >= 50
      ? "bg-amber-600"
      : "bg-[#B42318]";
  return (
    <div>
      <div className="flex justify-between text-xs font-medium mb-1">
        <span className="text-[#5C6166]">{label}</span>
        <span className="font-mono font-semibold text-[#1D1F21]">
          {score}/100
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-[#E8E8E5] overflow-hidden">
        <div
          className={`h-full rounded-full ${fill} transition-all duration-500`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

export default function NeighborhoodProfile({
  scored,
  navigation,
  tripPlan,
  userInput,
  monthlyIncome,
  isComparing = false,
  onToggleCompare,
  onClose,
}: Props) {
  const n = scored.neighborhood;
  const rentPercent = getRentAsPercentOfIncome(
    scored.perPersonRent,
    monthlyIncome
  );
  const [prevNeighborhoodId, setPrevNeighborhoodId] = useState(n.id);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(true);
  const { error, setError, handleResponse, reauth } = useAiErrorState();
  if (prevNeighborhoodId !== n.id) {
    setPrevNeighborhoodId(n.id);
    setAiSummary(null);
    setAiLoading(true);
    setError(null);
  }

  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current!;
    const previousOverflow = document.body.style.overflow;
    const trigger = document.activeElement;
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/ai-summary", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            neighborhood: {
              name: n.name,
              region: n.region,
              description: n.description,
              perPersonRent: scored.perPersonRent,
              rentPercent,
              matchScore: scored.matchScore,
              safety: n.safety,
              safetyTrend: n.safetyTrend,
              walkScore: n.walkScore,
              transitScore: n.transitScore,
              communityScore: n.communityScore,
              mbtaLines: n.mbtaLines,
              commuteMinutes:
                tripPlan?.totalMinutes ?? scored.commuteMinutes,
              commuteRoute: tripPlan?.routeSummary ?? scored.commuteRoute,
            },
            userPrefs: userInput,
          }),
        });
        const ok = await handleResponse(res);
        if (cancelled) return;
        if (ok) {
          const data = await res.json();
          if (!cancelled && data?.summary) setAiSummary(data.summary);
        }
      } catch {
        // silent fallback
      } finally {
        if (!cancelled) setAiLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n.id]);

  const rentalUrls = getRentalUrls(n.id, n.name, n.region);
  const extra = getNeighborhoodExtra(n.id);

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${n.name} neighborhood guide`}
      className="fixed inset-0 m-0 w-full max-w-none h-dvh max-h-none bg-transparent p-0 border-0 overflow-hidden backdrop:bg-black/25 backdrop:backdrop-blur-[1px]"
      onCancel={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="ml-auto w-full max-w-[560px] h-full bg-white border-l border-[#E8E8E5] shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Sticky Clean Drawer Header */}
        <div className="shrink-0 px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-[#5C6166]">
                {REGION_LABELS[n.region]}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#EDF4F8] text-[#1B4965] font-mono text-[11px] font-semibold">
                {Math.round(scored.matchScore)}% match
              </span>
            </div>
            <h2 className="text-lg font-bold text-[#1D1F21] truncate mt-0.5">
              {n.name}
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {onToggleCompare && (
              <button
                type="button"
                aria-pressed={isComparing}
                aria-label={`Compare ${n.name}`}
                onClick={() => onToggleCompare(n.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  isComparing
                    ? "bg-[#1B4965] border-[#1B4965] text-white"
                    : "bg-white border-[#E8E8E5] text-[#1D1F21] hover:border-[#1B4965]"
                }`}
              >
                {isComparing ? "✓ Selected" : "+ Compare"}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              ref={closeRef}
              aria-label="Close neighborhood guide"
              className="w-8 h-8 rounded-lg border border-[#E8E8E5] bg-[#F4F4F2] hover:bg-[#E8E8E5] text-[#1D1F21] flex items-center justify-center text-base leading-none"
            >
              &times;
            </button>
          </div>
        </div>

        {navigation}
        <div key={n.id} className="min-h-0 overflow-y-auto border-t border-[#E8E8E5] p-5 sm:p-6 space-y-6">
          {/* Unobstructed 16:10 Neighborhood Photograph + Clean Description Below */}
          <div className="space-y-3">
            <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#EFECE6] ring-1 ring-black/[0.06]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/neighborhoods/${n.id}.jpg`}
                alt={n.name}
                className="neighborhood-photo w-full h-full object-cover"
              />
            </div>
            <p className="text-sm text-[#5C6166] leading-relaxed">
              {n.description}
            </p>
          </div>

          {/* Primary Rent & Listing CTAs */}
          <div className="rounded-xl bg-[#F7F7F5] border border-[#E8E8E5] p-4 space-y-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-[#5C6166]">
                  Your estimated monthly cost
                </div>
                <div className="font-mono text-2xl font-bold text-[#1D1F21] mt-0.5">
                  ${scored.perPersonRent.toLocaleString()}
                  <span className="text-xs font-normal text-[#5C6166]">
                    /mo ({rentPercent}% of take-home)
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E8E8E5] text-xs">
              {[
                { label: "Studio", range: n.rent.studio },
                { label: "1 Bedroom", range: n.rent.oneBr },
                { label: "2 Bedroom", range: n.rent.twoBr },
              ].map((row) => (
                <div key={row.label}>
                  <div className="text-[#8A8F94] text-[11px]">{row.label}</div>
                  <div className="font-mono font-semibold text-[#1D1F21] mt-0.5">
                    ${row.range[0].toLocaleString()}–$
                    {row.range[1].toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={rentalUrls.zillow}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-lg bg-[#1B4965] hover:bg-[#13364B] text-white text-xs font-semibold text-center transition-colors"
              >
                View on Zillow ↗
              </a>
              <a
                href={rentalUrls.apartments}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-lg bg-[#15803D] border border-transparent hover:bg-[#166534] text-white text-xs font-semibold text-center transition-colors"
              >
                Apartments.com ↗
              </a>
            </div>
          </div>

          {/* Step-by-Step MBTA Door-to-Door Journey + Walk Times */}
          {tripPlan && (
            <div className="rounded-xl bg-[#F7F7F5] border border-[#E8E8E5] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#1B4965]">
                    MBTA Step-by-Step Route
                  </div>
                  <h3 className="text-sm font-bold text-[#1D1F21]">
                    {n.name} → {tripPlan.destination.label}
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#1B4965] text-white font-mono text-xs font-semibold">
                  ~{tripPlan.totalMinutes} min total
                </span>
              </div>

              <div className="space-y-2">
                {tripPlan.busFeeder && (
                  <div className="flex items-center gap-3 p-2.5 rounded-lg bg-white border border-[#E8E8E5]">
                    <TransitDepartureBadge
                      lines={["bus"]}
                      stationName={`Bus ${tripPlan.busFeeder.route}`}
                      actionLabel="Feeder"
                    />
                    <span className="text-xs text-[#5C6166]">
                      Ride local bus to{" "}
                      <strong className="text-[#1D1F21]">
                        {tripPlan.busFeeder.toStation}
                      </strong>
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2.5 p-2.5 rounded-lg bg-white border border-[#E8E8E5]">
                  <TransitDepartureBadge
                    lines={[tripPlan.boardStation.line]}
                    stationName={tripPlan.boardStation.name}
                    actionLabel="1 · Board"
                    walkMinutes={tripPlan.walkToBoardMinutes}
                  />
                  <span className="text-xs text-[#5C6166]">
                    ~{tripPlan.walkToBoardMinutes}m walk, then{" "}
                    <strong
                      style={{
                        color: MBTA_LINE_HEX[tripPlan.boardStation.line],
                      }}
                    >
                      {MBTA_LINE_NAME[tripPlan.boardStation.line]}
                    </strong>
                    {tripPlan.legs[0]?.stops
                      ? ` (${tripPlan.legs[0].stops} stop${
                          tripPlan.legs[0].stops > 1 ? "s" : ""
                        })`
                      : ""}
                  </span>
                </div>

                {tripPlan.transfers.map((tr, idx) => (
                  <div
                    key={`${tr.station}-${idx}`}
                    className="flex flex-wrap items-center gap-2.5 p-2.5 rounded-lg bg-[#EDF4F8] border border-[#1B4965]/20"
                  >
                    <TransitDepartureBadge
                      lines={[tr.toLine]}
                      stationName={tr.station}
                      actionLabel="2 · Transfer"
                    />
                    <span className="text-xs text-[#1D1F21]">
                      Switch from <strong>{MBTA_LINE_NAME[tr.fromLine]}</strong>{" "}
                      to{" "}
                      <strong style={{ color: MBTA_LINE_HEX[tr.toLine] }}>
                        {MBTA_LINE_NAME[tr.toLine]}
                      </strong>
                      {tripPlan.legs[idx + 1]?.stops
                        ? ` (${tripPlan.legs[idx + 1].stops} stop${
                            tripPlan.legs[idx + 1].stops > 1 ? "s" : ""
                          })`
                        : ""}
                    </span>
                  </div>
                ))}

                <div className="flex flex-wrap items-center gap-2.5 p-2.5 rounded-lg bg-white border border-[#E8E8E5]">
                  <span
                    className="px-2.5 py-1 rounded-md text-white text-xs font-semibold flex items-center gap-1.5"
                    style={{
                      backgroundColor:
                        MBTA_LINE_HEX[tripPlan.exitStation.line],
                    }}
                  >
                    <span className="w-3.5 h-3.5 rounded-full bg-white/20 flex items-center justify-center text-[8px] font-black">
                      T
                    </span>
                    Exit: {tripPlan.exitStation.name}
                  </span>
                  <span className="text-xs font-medium text-[#1D1F21]">
                    → ~{tripPlan.exitStation.walkMinutes} min walk to{" "}
                    {tripPlan.destination.label}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Nearby Stations & Walk Times */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C6166]">
              Nearby MBTA Stations &amp; Bus Lines
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {neighborhoodStops(n).slice(0, 6).map(stop => (
                <TransitDepartureBadge
                  key={stop.id}
                  lines={stop.lines}
                  stationName={stop.name}
                  walkMinutes={stop.walkMinutes}
                  compact
                />
              ))}
              {n.busRoutes.slice(0, 4).map((route) => (
                <TransitDepartureBadge
                  key={route}
                  lines={[route.startsWith("SL") ? "silver" : "bus"]}
                  stationName={`Route ${route}`}
                  compact
                />
              ))}
            </div>
          </div>

          <RegionalTravel center={n.centroid} />

          {/* Groceries, Boutique Studios & Walk Times */}
          {extra && (
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C6166]">
                Walkable Groceries &amp; Boutique Studios
              </h3>

              <div className="rounded-xl bg-[#F7F7F5] border border-[#E8E8E5] p-4 space-y-3.5">
                <div>
                  <div className="text-[11px] font-semibold text-[#8A8F94] mb-1.5">
                    Markets &amp; Groceries
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {extra.groceries.map((g) => (
                      <span
                        key={g}
                        className="px-2.5 py-1 rounded-md bg-white border border-[#E8E8E5] text-xs font-medium text-[#1D1F21]"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold text-[#8A8F94] mb-1.5">
                    Gyms &amp; Boutique Studios
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {extra.gyms.map((gym) => (
                      <span
                        key={gym}
                        className="px-2.5 py-1 rounded-md bg-white border border-[#E8E8E5] text-xs font-medium text-[#1D1F21]"
                      >
                        {gym}
                      </span>
                    ))}
                  </div>
                </div>

                {Object.entries(extra.hobbies).length > 0 && (
                  <div className="pt-2.5 border-t border-[#E8E8E5] space-y-1.5">
                    <div className="text-[11px] font-semibold text-[#1B4965]">
                      Hobbies &amp; Outdoor Access
                    </div>
                    {Object.entries(extra.hobbies).map(([hId, desc]) => {
                      const label =
                        HOBBY_OPTIONS.find((o) => o.id === hId)?.label ?? hId;
                      const isPicked = userInput.hobbies?.includes(
                        hId as NonNullable<UserInput["hobbies"]>[number]
                      );
                      return (
                        <div
                          key={hId}
                          className={`text-xs leading-snug p-2 rounded-lg ${
                            isPicked
                              ? "bg-[#EDF4F8] text-[#1D1F21]"
                              : "text-[#5C6166]"
                          }`}
                        >
                          <strong className="text-[#1D1F21]">{label}:</strong>{" "}
                          {desc}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Landlords, Building Mix & Street Reality */}
          {extra && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C6166]">
                  Landlords &amp; Street Reality
                </h3>
                <span className="px-2.5 py-0.5 rounded-md bg-[#F4F4F2] text-[#1D1F21] text-[11px] font-semibold">
                  {extra.buildingType}
                </span>
              </div>

              <div className="rounded-xl bg-[#F7F7F5] border border-[#E8E8E5] p-4 space-y-3">
                <div>
                  <div className="text-[11px] font-semibold text-[#5C6166] mb-0.5">
                    Buildings &amp; Landlord Mix
                  </div>
                  <p className="text-xs text-[#1D1F21] leading-relaxed">
                    {extra.landlordReality}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[#E8E8E5]">
                  <div className="text-[11px] font-semibold text-[#5C6166] mb-0.5">
                    Night Walkability &amp; Street Context
                  </div>
                  <p className="text-xs text-[#1D1F21] leading-relaxed">
                    {extra.streetReality}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Scores & Block Notes */}
          <div className="rounded-xl bg-[#F7F7F5] border border-[#E8E8E5] p-4 space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Walk Score", val: n.walkScore },
                { label: "Transit", val: n.transitScore },
                { label: "Bike Score", val: n.bikeScore },
              ].map((m) => (
                <div
                  key={m.label}
                  className="p-2.5 rounded-lg bg-white border border-[#E8E8E5] text-center"
                >
                  <div className="font-mono text-base font-bold text-[#1D1F21]">
                    {m.val}
                  </div>
                  <div className="text-[10px] font-medium text-[#8A8F94]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <ScoreBar label="Safety" score={scored.scores.safety} />
              <ScoreBar label="Lifestyle Fit" score={scored.scores.lifestyle} />
              <ScoreBar label="Community" score={scored.scores.community} />
            </div>

            <ul className="pt-2 border-t border-[#E8E8E5] space-y-1.5">
              {n.localTips
                .split(/(?<!\bSt|\bMt|\bDr|\bAve|\bSq)\.\s+/)
                .filter((tip: string) => tip.trim().length > 0)
                .map((tip: string, i: number) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs text-[#5C6166] leading-relaxed"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#1B4965] mt-2 flex-shrink-0" />
                    <span>{tip.replace(/\.$/, "").trim()}.</span>
                  </li>
                ))}
            </ul>
          </div>

          {/* Personalized AI Summary if Anthropic key is configured */}
          {(aiSummary ||
            error?.kind === "unauthorized" ||
            error?.kind === "rateLimited") &&
            !aiLoading && (
              <div className="rounded-xl bg-[#EDF4F8] border border-[#1B4965]/20 p-4">
                <div className="text-xs font-semibold text-[#1B4965] mb-1.5">
                  Why This Fits You
                </div>
                {error?.kind === "unauthorized" ? (
                  <p className="text-xs text-[#B42318]">
                    Session expired.{" "}
                    <button onClick={reauth} className="underline font-bold">
                      Sign in again
                    </button>
                  </p>
                ) : error?.kind === "rateLimited" ? (
                  <p className="text-xs text-[#5C6166]">
                    Hourly limit reached. {formatResetAt(error.resetAt)}
                  </p>
                ) : (
                  <ul className="space-y-1.5">
                    {(aiSummary ?? "")
                      .split(/\n/)
                      .map((line: string) => line.replace(/^-\s*/, "").trim())
                      .filter((line: string) => line.length > 0)
                      .map((point: string, i: number) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-[#1D1F21]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1B4965] mt-1.5 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            )}

          <MbtaAlertsPanel lines={n.mbtaLines} />
        </div>
      </motion.div>
    </dialog>
  );
}

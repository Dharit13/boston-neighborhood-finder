"use client";

import Link from "next/link";
import styles from "./ShortlistNavigation.module.css";
import type {
  TieredRecommendation,
  ScoredNeighborhood,
  UserInput,
  HobbyId,
} from "@/lib/types";
import type { MbtaTripPlan } from "@/lib/mbtaTransit";
import { neighborhoodStops } from "@/lib/neighborhoodTransit";
import { getNeighborhoodCulture } from "@/lib/neighborhoodCulture";
import TransitDepartureBadge from "@/components/ui/TransitDepartureBadge";

interface Props {
  recommendations: TieredRecommendation[];
  extraMatches?: ScoredNeighborhood[];
  tripPlans?: Map<string, MbtaTripPlan>;
  selectedHobbies?: HobbyId[];
  selectedId?: string | null;
  compareIds?: string[];
  onToggleCompare?: (id: string) => void;
  onHover?: (id: string | null) => void;
  onSelect: (id: string) => void;
  livingArrangement: UserInput["livingArrangement"];
}

export function splitAmenityWalk(raw: string): {
  place: string;
  shortPlace: string;
  walk: string | null;
} {
  const match = raw.match(/^(.*?)\s*\((~?\d+\s*min\s*walk)\)\s*$/i);
  if (!match) {
    const short = raw.split("·")[0].trim();
    return { place: raw, shortPlace: short, walk: null };
  }
  const fullPlace = match[1].trim();
  const shortPlace = fullPlace.split("·")[0].trim();
  return {
    place: fullPlace,
    shortPlace,
    walk: match[2].replace(/\s*min\s*walk/i, "m"),
  };
}

export default function RecommendationCards({
  recommendations,
  extraMatches = [],
  tripPlans,
  selectedId,
  compareIds = [],
  onToggleCompare,
  onHover,
  livingArrangement,
}: Props) {
  if (recommendations.length === 0) {
    return (
      <div className="rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-8 text-center">
        <h3 className="text-base font-semibold text-[#111111]">
          No neighborhoods fit this rent cap
        </h3>
        <p className="text-sm text-[#666666] mt-1 max-w-md mx-auto">
          Try a different apartment size or roommate arrangement, or explore prices on the map.
        </p>
        <Link href="/matchmaker?step=1" className="mt-4 inline-block rounded-lg bg-[#1B4965] px-4 py-3 text-sm font-semibold text-white">
          Edit housing preferences
        </Link>
      </div>
    );
  }

  const isSplit =
    livingArrangement === "own-room" || livingArrangement === "shared-room";

  const unifiedCards: {
    scored: ScoredNeighborhood;
    rank: number;
    topLabel: string | null;
  }[] = [
    ...recommendations.map((rec, i) => ({
      scored: rec.neighborhood,
      rank: i + 1,
      topLabel: rec.label,
    })),
    ...extraMatches.map((s, i) => ({
      scored: s,
      rank: recommendations.length + i + 1,
      topLabel: null,
    })),
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-10">
      {unifiedCards.map(({ scored: n, rank, topLabel }) => {
        const id = n.neighborhood.id;
        const isSelected = selectedId === id;
        const isComparing = compareIds.includes(id);
        const plan = tripPlans?.get(id) ?? null;

        const primaryStation = neighborhoodStops(n.neighborhood)[0];
        const primaryBus = n.neighborhood.busRoutes[0];

        const culture = getNeighborhoodCulture(id, n.neighborhood.name);

        return (
          <article
            key={id}
            id={`match-${id}`}
            aria-current={isSelected ? "true" : undefined}
            onMouseEnter={() => onHover?.(id)}
            onMouseLeave={() => onHover?.(null)}
            className={`${styles.card} group flex flex-col`}
          >
            {/* Unobstructed 4:3 Gallery Frame */}
            <div
              className={`relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F2F2F0] transition-all duration-300 ${
                isSelected ? "ring-2 ring-offset-2 ring-[#1B4965]" : ""
              }`}
            >
              <Link
                href={`/neighborhood/${id}`}
                className="block w-full h-full focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/neighborhoods/${id}.jpg`}
                  alt={n.neighborhood.name}
                  loading={rank <= 4 ? "eager" : "lazy"}
                  className="neighborhood-photo w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </Link>

              <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium backdrop-blur-sm ${
                    rank === 1
                      ? "bg-[#111111] text-white"
                      : "bg-white/95 text-[#111111]"
                  }`}
                >
                  #{rank}
                  {topLabel ? ` · ${topLabel}` : ""} ·{" "}
                  {Math.round(n.matchScore)}%
                </span>

                {onToggleCompare && (
                  <button
                    type="button"
                    aria-label={`Compare ${n.neighborhood.name}`}
                    aria-pressed={isComparing}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onToggleCompare(id);
                    }}
                    className={`pointer-events-auto px-2.5 py-1 rounded-full text-[11px] font-medium backdrop-blur-sm transition-colors ${
                      isComparing
                        ? "bg-[#111111] text-white"
                        : "bg-white/92 text-[#111111] hover:bg-white"
                    }`}
                  >
                    {isComparing ? "✓ Selected" : "+ Compare"}
                  </button>
                )}
              </div>
            </div>

            {/* Clean Un-Squeezed Halvor Caption (Opens Full Neighborhood Page) */}
            <Link
              href={`/neighborhood/${id}`}
              className="pt-3.5 space-y-1.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4965]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#111111] leading-tight text-balance group-hover:opacity-70 transition-opacity">
                  {n.neighborhood.name}
                </h3>
                <div className="flex-shrink-0 text-right">
                  <span className="font-mono text-sm font-medium text-[#111111]">
                    ${n.perPersonRent.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#767676]">
                    /mo{isSplit ? " share" : ""}
                  </span>
                </div>
              </div>

              <p className="text-[13px] text-[#666666] truncate">
                {culture.persona}
              </p>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                {plan ? (
                  <TransitDepartureBadge
                    lines={[plan.boardStation.line]}
                    stationName={plan.boardStation.name}
                    walkMinutes={plan.walkToBoardMinutes}
                    compact
                  />
                ) : primaryStation ? (
                  <TransitDepartureBadge
                    lines={primaryStation.lines}
                    stationName={primaryStation.name}
                    walkMinutes={primaryStation.walkMinutes}
                    compact
                  />
                ) : primaryBus ? (
                  <TransitDepartureBadge
                    lines={[primaryBus.startsWith("SL") ? "silver" : "bus"]}
                    stationName={`Route ${primaryBus}`}
                    compact
                  />
                ) : (
                  <span className="text-xs text-[#767676]">
                    Walk {n.neighborhood.walkScore}
                  </span>
                )}

                <span className="text-xs font-medium text-[#111111] flex-shrink-0">
                  {plan
                    ? `~${plan.totalMinutes}m → ${plan.exitStation.name}`
                    : "Open Guide →"}
                </span>
              </div>
            </Link>
          </article>
        );
      })}
    </div>
  );
}

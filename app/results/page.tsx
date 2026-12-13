"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import type {
  UserInput,
  Neighborhood,
  ScoredNeighborhood,
  TieredRecommendation,
  BudgetTier,
  HobbyId,
} from "@/lib/types";
import { HOBBY_OPTIONS, applyHobbyBonus } from "@/lib/neighborhoodExtras";
import { deriveWeights } from "@/lib/weights";
import {
  scoreBudget,
  scoreCommute,
  scoreSafety,
  scoreLifestyle,
  scoreCommunity,
  computeMatchScoresTopsis,
  applyMbtaBonus,
  applyAgeAdjustment,
  applyUrbanAdjustment,
} from "@/lib/scoring";
import {
  calculateBudgetTiers,
  getRentAsPercentOfIncome,
} from "@/lib/budget";
import { getPerPersonRent } from "@/lib/neighborhoods";
import {
  planMbtaTrip,
  resolveDestinationCoords,
  type MbtaTripPlan,
} from "@/lib/mbtaTransit";
import RecommendationOverview from "@/components/results/RecommendationOverview";
import RecommendationCards from "@/components/results/RecommendationCards";
import NeighborhoodProfile from "@/components/results/NeighborhoodProfile";
import NewsPanel from "@/components/results/NewsPanel";
import ChatPanel from "@/components/results/ChatPanel";
import CompareView from "@/components/results/CompareView";

import dynamic from "next/dynamic";

const NeighborhoodMap = dynamic(
  () => import("@/components/results/NeighborhoodMap"),
  { ssr: false }
);

const SAMPLE_PROFILE: UserInput = {
  ageGroup: "26-29",
  monthlyIncome: 7200,
  roommates: 0,
  livingArrangement: "alone",
  apartmentSize: "1br",
  maxRent: 2800,
  budgetPriority: "balanced",
  officeDays: 3,
  officeAddress: "Back Bay / Prudential",
  mbtaPreference: ["red", "green"],
  sliders: {
    nightlifeVsQuiet: 2,
    urbanVsSuburban: 2,
    trendyVsFamily: 2,
    communityVsPrivacy: 3,
    budgetVsConvenience: 3,
  },
  selectedVibes: ["Young Professional"],
  hobbies: ["running", "arts"],
  avoidCollegeArea: true,
  needsParking: false,
};

const QUICK_SPOTS = [
  "Kendall Square / MIT",
  "Back Bay / Prudential",
  "Financial District",
  "Seaport District",
  "Northeastern University",
  "Boston University",
  "Longwood Medical Area",
  "Harvard Square",
];

const ARRANGEMENT_SHORT: Record<UserInput["livingArrangement"], string> = {
  alone: "Solo",
  couple: "Couple",
  "own-room": "Roommate",
  "shared-room": "Shared",
};

function ResultsInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const focusParam = searchParams.get("spot");

  const [input, setInput] = useState<UserInput | null>(null);
  const [destDraft, setDestDraft] = useState("");
  const [neighborhoods, setNeighborhoods] = useState<Neighborhood[]>([]);
  const [scored, setScored] = useState<ScoredNeighborhood[]>([]);
  const [tripPlans, setTripPlans] = useState<Map<string, MbtaTripPlan>>(
    () => new Map()
  );
  const [recommendations, setRecommendations] = useState<
    TieredRecommendation[]
  >([]);
  const [selectedId, setSelectedId] = useState<string | null>(focusParam);
  const [prevFocusParam, setPrevFocusParam] = useState<string | null>(
    focusParam
  );
  if (focusParam !== prevFocusParam) {
    setPrevFocusParam(focusParam);
    if (focusParam) setSelectedId(focusParam);
  }
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem("wizardInput");
    if (!stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInput(SAMPLE_PROFILE);
      setDestDraft(SAMPLE_PROFILE.officeAddress ?? "");
      return;
    }
    try {
      const parsed: UserInput = JSON.parse(stored);
      setInput(parsed);
      setDestDraft(parsed.officeAddress ?? "");
    } catch {
      setInput(SAMPLE_PROFILE);
      setDestDraft(SAMPLE_PROFILE.officeAddress ?? "");
    }
  }, []);

  useEffect(() => {
    fetch("/data/neighborhoods.json")
      .then((r) => r.json())
      .then(setNeighborhoods);
  }, []);

  const applyDestination = (addr: string | null) => {
    if (!input) return;
    const cleaned = addr?.trim() ? addr.trim() : null;
    const updated: UserInput = {
      ...input,
      officeAddress: cleaned,
      officeDays: cleaned && input.officeDays === 0 ? 3 : input.officeDays,
    };
    setInput(updated);
    setDestDraft(cleaned ?? "");
    sessionStorage.setItem("wizardInput", JSON.stringify(updated));
  };

  const toggleHobbyFilter = (hobbyId: HobbyId) => {
    if (!input) return;
    const curr = input.hobbies ?? [];
    const next = curr.includes(hobbyId)
      ? curr.filter((h) => h !== hobbyId)
      : [...curr, hobbyId];
    const updated: UserInput = { ...input, hobbies: next };
    setInput(updated);
    sessionStorage.setItem("wizardInput", JSON.stringify(updated));
  };

  useEffect(() => {
    if (!input || neighborhoods.length === 0) return;

    let cancelled = false;

    async function scoreAll() {
      setLoading(true);
      const hasDest = Boolean(input!.officeAddress?.trim());
      const weights = deriveWeights(
        input!.sliders,
        input!.officeDays > 2 || hasDest,
        input!.budgetPriority,
        input!.vibeStrength
      );
      const tiers = calculateBudgetTiers(input!.monthlyIncome, input!.maxRent);

      const plans = new Map<string, MbtaTripPlan>();
      if (hasDest && input!.officeAddress) {
        const destCoords = await resolveDestinationCoords(input!.officeAddress);
        if (destCoords) {
          for (const n of neighborhoods) {
            plans.set(
              n.id,
              planMbtaTrip(
                n.centroid.lat,
                n.centroid.lng,
                n.busRoutes,
                destCoords
              )
            );
          }
        }
      }

      if (cancelled) return;
      setTripPlans(plans);

      const budgetForScoring = tiers.stretched;

      const dimensionData = neighborhoods.map((n) => {
        const perPersonRent = getPerPersonRent(
          n,
          input!.roommates,
          input!.livingArrangement,
          input!.apartmentSize
        );
        const plan = plans.get(n.id);
        const commuteMinutes = plan?.totalMinutes ?? null;

        let commuteScore = scoreCommute(commuteMinutes);
        commuteScore = applyMbtaBonus(
          commuteScore,
          n.mbtaLines,
          input!.mbtaPreference
        );

        const scores = {
          budget: scoreBudget(
            perPersonRent,
            budgetForScoring,
            input!.budgetPriority
          ),
          commute: commuteScore,
          safety: scoreSafety(n.safety),
          lifestyle: scoreLifestyle(input!.sliders, n.lifestyleProfile),
          community: scoreCommunity(n.communityScore),
        };

        return {
          neighborhood: n,
          scores,
          commuteMinutes,
          commuteRoute: plan?.routeSummary ?? null,
          perPersonRent,
        };
      });

      const allDimensionScores = dimensionData.map((d) => d.scores);
      const topsisScores = computeMatchScoresTopsis(
        allDimensionScores,
        weights
      );

      const scoredList: ScoredNeighborhood[] = dimensionData.map((d, i) => {
        const overBudget = d.perPersonRent > budgetForScoring;
        let matchScore = topsisScores[i];

        matchScore = applyAgeAdjustment(
          matchScore,
          input!.ageGroup,
          d.neighborhood
        );

        matchScore = applyUrbanAdjustment(
          matchScore,
          input!.sliders.urbanVsSuburban,
          d.neighborhood.lifestyleProfile.urbanVsSuburban
        );

        matchScore = applyHobbyBonus(
          matchScore,
          input!.hobbies,
          d.neighborhood.id
        );

        if (input!.avoidCollegeArea && d.neighborhood.collegeArea) {
          matchScore = matchScore * 0.3;
        }

        if (input!.needsParking && !d.neighborhood.parkingFriendly) {
          matchScore = matchScore * 0.3;
        }

        if (overBudget) matchScore = 0;

        return {
          neighborhood: d.neighborhood,
          scores: d.scores,
          matchScore,
          commuteMinutes: d.commuteMinutes,
          commuteRoute: d.commuteRoute,
          perPersonRent: d.perPersonRent,
          rentPercent: getRentAsPercentOfIncome(
            d.perPersonRent,
            input!.monthlyIncome
          ),
          overBudget,
        };
      });

      scoredList.sort((a, b) => b.matchScore - a.matchScore);
      setScored(scoredList);

      const recs: TieredRecommendation[] = [];
      const usedIds = new Set<string>();
      const top3 = scoredList
        .filter((s) => {
          if (s.perPersonRent > budgetForScoring) return false;
          if (usedIds.has(s.neighborhood.id)) return false;
          usedIds.add(s.neighborhood.id);
          return true;
        })
        .slice(0, 3);

      const rankLabels: { label: string; color: string; tier: BudgetTier }[] = [
        { label: "Best Match", color: "blue", tier: "balanced" },
        { label: "Strong Fit", color: "green", tier: "balanced" },
        { label: "Great Option", color: "orange", tier: "balanced" },
      ];

      for (let i = 0; i < top3.length; i++) {
        const n = top3[i];
        const rank = rankLabels[i];
        recs.push({
          tier: rank.tier,
          label: rank.label,
          color: rank.color,
          neighborhood: n,
          tradeoffVsPrev: null,
        });
      }

      setRecommendations(recs);
      setLoading(false);
    }

    scoreAll();
    return () => {
      cancelled = true;
    };
  }, [input, neighborhoods]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 4) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const extraMatches = useMemo(() => {
    const topIds = new Set(
      recommendations.map((r) => r.neighborhood.neighborhood.id)
    );
    return scored
      .filter((s) => !s.overBudget && !topIds.has(s.neighborhood.id))
      .slice(0, 5);
  }, [scored, recommendations]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-24">
        <div className="text-center space-y-2.5">
          <div className="w-7 h-7 rounded-full border-2 border-[#1B4965] border-t-transparent animate-spin mx-auto" />
          <p className="text-sm font-medium text-[#5C6166]">
            Matching 44 Greater Boston neighborhoods…
          </p>
        </div>
      </div>
    );
  }

  const selectedNeighborhood = selectedId
    ? scored.find((s) => s.neighborhood.id === selectedId) ?? null
    : null;

  const focusRouteId =
    hoveredId ||
    selectedId ||
    recommendations[0]?.neighborhood.neighborhood.id ||
    null;
  const activeTripPlan = focusRouteId
    ? tripPlans.get(focusRouteId) ?? null
    : null;

  return (
    <div className="flex-1 flex flex-col">
      {/* SLIM STICKY FILTER STRIP (Airbnb / StreetEasy Single-Bar Pattern) */}
      <div className="sticky top-[58px] z-30 bg-white/95 backdrop-blur-md border-b border-[#E8E8E5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-2.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-3">
          {/* Compact Inline Commute Destination Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              applyDestination(destDraft);
            }}
            className="flex items-center gap-1.5 w-full lg:w-auto lg:min-w-[360px]"
          >
            <div className="relative flex-1">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#1D1F21] text-white text-[9px] font-black flex items-center justify-center">
                T
              </span>
              <input
                type="text"
                value={destDraft}
                onChange={(e) => setDestDraft(e.target.value)}
                placeholder="Office or campus for T route & walk times…"
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#F4F4F2] border border-transparent focus:border-[#1B4965] focus:bg-white text-xs font-medium text-[#1D1F21] placeholder:text-[#8A8F94] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-[#1B4965] hover:bg-[#13364B] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Route
            </button>
            {input?.officeAddress && (
              <button
                type="button"
                onClick={() => applyDestination(null)}
                className="px-2 py-1.5 text-xs font-medium text-[#5C6166] hover:text-[#1D1F21]"
              >
                Clear
              </button>
            )}
          </form>

          {/* Compact Scrollable Quick Destinations & Hobby Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar flex-1 min-w-0">
            {QUICK_SPOTS.slice(0, 4).map((spot) => {
              const active = input?.officeAddress === spot;
              return (
                <button
                  key={spot}
                  type="button"
                  onClick={() => applyDestination(spot)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                    active
                      ? "bg-[#1D1F21] text-white"
                      : "bg-[#F4F4F2] text-[#5C6166] hover:text-[#1D1F21]"
                  }`}
                >
                  {spot.split(" / ")[0]}
                </button>
              );
            })}

            <span className="h-4 w-[1px] bg-[#E8E8E5] mx-1 flex-shrink-0" />

            {HOBBY_OPTIONS.map((h) => {
              const active = input?.hobbies?.includes(h.id) ?? false;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => toggleHobbyFilter(h.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                    active
                      ? "bg-[#EDF4F8] text-[#1B4965] ring-1 ring-[#1B4965]/40 font-semibold"
                      : "bg-[#F4F4F2] text-[#5C6166] hover:text-[#1D1F21]"
                  }`}
                >
                  {h.label.split(" & ")[0]}
                </button>
              );
            })}
          </div>

          {/* Right Criteria Summary + Edit */}
          <div className="hidden xl:flex items-center gap-2 flex-shrink-0">
            {input && (
              <span className="text-xs font-medium text-[#5C6166]">
                ≤${input.maxRent.toLocaleString()}/mo ·{" "}
                {ARRANGEMENT_SHORT[input.livingArrangement]}
              </span>
            )}
            <button
              type="button"
              onClick={() => router.push("/?step=0")}
              className="px-3 py-1.5 rounded-lg border border-[#E8E8E5] hover:border-[#1D1F21] text-xs font-semibold text-[#1D1F21] transition-colors"
            >
              Filters
            </button>
          </div>
        </div>
      </div>

      {/* MAIN SPLIT-SCREEN: Left 2-Column Photo Stream + Right Sticky Desaturated T-Map */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto lg:grid lg:grid-cols-12">
        {/* LEFT 58% (7 cols): Breathable 2-Column Unobstructed Photo Grid */}
        <div className="lg:col-span-7 px-4 sm:px-8 py-6 pb-20 space-y-6">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#1D1F21]">
                Top neighborhoods for your criteria
              </h1>
              <p className="text-xs sm:text-[13px] text-[#5C6166] mt-0.5">
                Click any neighborhood for step-by-step T transfers, all nearby
                markets &amp; studios, and landlord notes.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="text-xs font-semibold text-[#1B4965] hover:underline whitespace-nowrap flex-shrink-0"
            >
              All 44 areas →
            </Link>
          </div>

          {input && recommendations.length > 0 && (
            <RecommendationOverview
              recommendations={recommendations}
              userInput={input}
            />
          )}

          {/* Compare Notice / Table */}
          {compareIds.length === 1 && (
            <div className="px-3.5 py-2 rounded-lg bg-[#EDF4F8] text-xs font-medium text-[#1D1F21] flex items-center justify-between">
              <span>
                1 neighborhood saved — select <strong>+ Compare</strong> on one
                more card to compare side by side.
              </span>
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="text-[#1B4965] font-semibold ml-3 hover:underline"
              >
                Cancel
              </button>
            </div>
          )}

          {compareIds.length >= 2 && input && (
            <CompareView
              items={scored.filter((s) =>
                compareIds.includes(s.neighborhood.id)
              )}
              livingArrangement={input.livingArrangement}
              onRemove={(id) =>
                setCompareIds((prev) => prev.filter((x) => x !== id))
              }
              onClear={() => setCompareIds([])}
            />
          )}

          {/* Harmonious 2-Column Unobstructed 4:3 Photo Grid */}
          {input && (
            <RecommendationCards
              recommendations={recommendations}
              extraMatches={extraMatches}
              tripPlans={tripPlans}
              selectedHobbies={input.hobbies ?? []}
              selectedId={selectedId}
              compareIds={compareIds}
              onToggleCompare={toggleCompare}
              onHover={setHoveredId}
              onSelect={(id) => router.push(`/neighborhood/${id}`)}
              livingArrangement={input.livingArrangement}
            />
          )}

          {/* Mobile Map Placement */}
          <div className="lg:hidden h-[400px] rounded-2xl overflow-hidden border border-[#E8E8E5]">
            <NeighborhoodMap
              recommendations={recommendations}
              allNeighborhoods={scored}
              selectedId={selectedId}
              hoveredId={hoveredId}
              onSelect={(id) => router.push(`/neighborhood/${id}`)}
              activeTripPlan={activeTripPlan}
            />
          </div>

          <NewsPanel />
        </div>

        {/* RIGHT 42% (5 cols): Sticky Full-Height Desaturated Architectural T-Map */}
        <aside className="hidden lg:block lg:col-span-5 border-l border-[#E8E8E5]">
          <div className="sticky top-[109px] h-[calc(100vh-109px)]">
            <NeighborhoodMap
              recommendations={recommendations}
              allNeighborhoods={scored}
              selectedId={selectedId}
              hoveredId={hoveredId}
              onSelect={(id) => router.push(`/neighborhood/${id}`)}
              activeTripPlan={activeTripPlan}
            />
          </div>
        </aside>
      </main>

      {/* SLIDE-OVER NEIGHBORHOOD DETAIL DRAWER (Progressive Disclosure) */}
      <AnimatePresence>
        {selectedNeighborhood && input && (
          <NeighborhoodProfile
            key={selectedNeighborhood.neighborhood.id}
            scored={selectedNeighborhood}
            tripPlan={
              tripPlans.get(selectedNeighborhood.neighborhood.id) ?? null
            }
            userInput={input}
            monthlyIncome={input.monthlyIncome}
            isComparing={compareIds.includes(
              selectedNeighborhood.neighborhood.id
            )}
            onToggleCompare={toggleCompare}
            onClose={() => setSelectedId(null)}
          />
        )}
      </AnimatePresence>

      <ChatPanel userInput={input} recommendations={recommendations} />
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense>
      <ResultsInner />
    </Suspense>
  );
}

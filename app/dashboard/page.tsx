"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Neighborhood, Region } from "@/lib/types";
import { computeDashboardData, type DashboardData } from "@/lib/dashboardData";
import { getNeighborhoodCulture } from "@/lib/neighborhoodCulture";
import { estimateStationWalkMinutes } from "@/lib/mbtaTransit";
import TransitDepartureBadge from "@/components/ui/TransitDepartureBadge";

const REGION_LABELS: Record<Region, string> = {
  boston: "Boston Proper",
  "inner-suburb": "Inner Core",
  "outer-ring": "Greater Boston",
};

type CategoryKey =
  | "all"
  | "value"
  | "transit"
  | "nightlife"
  | "quiet"
  | "urban"
  | "safest";

type SortKey = "rentAsc" | "rentDesc" | "walk" | "transit" | "safety";

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "all", label: "All 44" },
  { key: "value", label: "Best Value" },
  { key: "transit", label: "Top Transit" },
  { key: "nightlife", label: "Dining & Nightlife" },
  { key: "urban", label: "Walkable Core" },
  { key: "quiet", label: "Quiet & Leafy" },
  { key: "safest", label: "Safest (80+)" },
];

export default function DashboardPage() {
  const [neighborhoods, setNeighborhoods] = useState<Neighborhood[]>([]);
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState(false);

  const [category, setCategory] = useState<CategoryKey>("all");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("walk");

  useEffect(() => {
    fetch("/data/neighborhoods.json")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((list: Neighborhood[]) => {
        setNeighborhoods(list);
        setData(computeDashboardData(list));
      })
      .catch((err) => {
        console.error("Failed to load neighborhood data:", err);
        setError(true);
      });
  }, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    const valueNames = new Set(data.bestValue.map((x) => x.name));
    const transitNames = new Set(data.commuteFriendly.map((x) => x.name));
    const nightlifeNames = new Set(data.lifestyleClusters.nightlife);
    const quietNames = new Set(data.lifestyleClusters.quiet);
    const urbanNames = new Set(data.lifestyleClusters.urban);

    return neighborhoods
      .filter((n) => {
        if (q) {
          const culture = getNeighborhoodCulture(n.id, n.name);
          const hit =
            n.name.toLowerCase().includes(q) ||
            n.description.toLowerCase().includes(q) ||
            culture.persona.toLowerCase().includes(q);
          if (!hit) return false;
        }
        switch (category) {
          case "value":
            return valueNames.has(n.name);
          case "transit":
            return transitNames.has(n.name) || n.transitScore >= 85;
          case "nightlife":
            return (
              nightlifeNames.has(n.name) ||
              n.lifestyleProfile.nightlifeVsQuiet <= 2
            );
          case "quiet":
            return (
              quietNames.has(n.name) ||
              n.lifestyleProfile.nightlifeVsQuiet >= 4
            );
          case "urban":
            return urbanNames.has(n.name) || n.walkScore >= 88;
          case "safest":
            return n.safety >= 80;
          default:
            return true;
        }
      })
      .sort((a, b) => {
        const rentA = Math.round((a.rent.oneBr[0] + a.rent.oneBr[1]) / 2);
        const rentB = Math.round((b.rent.oneBr[0] + b.rent.oneBr[1]) / 2);
        switch (sortBy) {
          case "rentAsc":
            return rentA - rentB;
          case "rentDesc":
            return rentB - rentA;
          case "walk":
            return b.walkScore - a.walkScore;
          case "transit":
            return b.transitScore - a.transitScore;
          case "safety":
            return b.safety - a.safety;
        }
      });
  }, [neighborhoods, data, category, query, sortBy]);

  if (error) {
    return (
      <main className="flex-1 flex items-center justify-center py-24">
        <p className="text-sm font-medium text-[#B42318]">
          Failed to load Greater Boston neighborhood index.
        </p>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="flex-1 flex items-center justify-center py-24">
        <div className="w-6 h-6 rounded-full border-2 border-[#111111] border-t-transparent animate-spin" />
      </main>
    );
  }

  return (
    <main className="flex-1 w-full bg-white text-[#111111]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-10 pt-10 pb-24 space-y-10">
        {/* Halvor Minimal Macro-Typography Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#767676]">
              Index · 44 Greater Boston Neighborhoods
            </span>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.04em] leading-[1.02]">
              Every neighborhood,
              <br />
              its own character.
            </h1>
          </div>

          <div className="lg:col-span-4 lg:text-right space-y-3">
            <p className="text-sm text-[#555555] leading-relaxed">
              Open any neighborhood for full-scale guides to gyms, grocery
              stores, farmers markets, apartment buildings, museums, theaters,
              and MBTA / Commuter Rail links.
            </p>
            <div className="flex flex-wrap lg:justify-end gap-2">
              <Link
                href="/"
                className="px-4 py-2 rounded-full bg-[#111111] hover:bg-[#2A2A2A] text-white text-xs font-medium transition-colors"
              >
                Match My Commute →
              </Link>
              <a
                href="https://www.mbta.com/schedules/subway"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full border border-[#E5E5E5] hover:border-[#111111] text-xs font-medium text-[#111111] transition-colors"
              >
                MBTA Subway Map ↗
              </a>
            </div>
          </div>
        </div>

        {/* Clean Single-Row Filter Strip */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 py-4 border-y border-[#EAEAEA]">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = category === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setCategory(cat.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "bg-[#111111] text-white"
                      : "text-[#767676] hover:text-[#111111] hover:bg-[#F5F5F4]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search neighborhood…"
              className="px-3.5 py-1.5 rounded-full border border-[#E5E5E5] focus:border-[#111111] text-xs text-[#111111] placeholder:text-[#8E8E8E] focus:outline-none w-48"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label="Sort neighborhoods"
              className="px-3.5 py-1.5 rounded-full border border-[#E5E5E5] focus:border-[#111111] text-xs font-medium text-[#111111] focus:outline-none bg-white"
            >
              <option value="walk">Most Walkable</option>
              <option value="rentAsc">Lowest 1BR Rent</option>
              <option value="rentDesc">Highest 1BR Rent</option>
              <option value="transit">Strongest Transit</option>
              <option value="safety">Highest Safety</option>
            </select>
          </div>
        </div>

        {/* SPACIOUS 3-COLUMN HALVOR GALLERY GRID (Zero Squeezed Clutter) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filtered.map((n, idx) => {
            const median1Br = Math.round(
              (n.rent.oneBr[0] + n.rent.oneBr[1]) / 2
            );
            const primaryStation = n.mbtaStations[0];
            const primaryBus = n.busRoutes[0];
            const stationWalk = primaryStation
              ? estimateStationWalkMinutes(
                  n.centroid.lat,
                  n.centroid.lng,
                  primaryStation.name
                )
              : undefined;
            const culture = getNeighborhoodCulture(n.id, n.name);

            return (
              <Link
                key={n.id}
                href={`/neighborhood/${n.id}`}
                className="group flex flex-col focus:outline-none"
              >
                {/* Unobstructed 4:3 Gallery Frame */}
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F2F2F0]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/neighborhoods/${n.id}.jpg`}
                    alt={n.name}
                    loading={idx < 6 ? "eager" : "lazy"}
                    className="neighborhood-photo w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-medium text-[#111111]">
                      {REGION_LABELS[n.region]}
                    </span>
                  </div>
                </div>

                {/* Spacious Un-Squeezed Editorial Caption */}
                <div className="pt-3.5 space-y-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-2.5 min-w-0">
                      <span className="font-mono text-xs text-[#8E8E8E]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[#111111] truncate group-hover:opacity-70 transition-opacity">
                        {n.name}
                      </h2>
                    </div>
                    <span className="font-mono text-sm font-medium text-[#111111] flex-shrink-0">
                      ${median1Br.toLocaleString()}
                      <span className="text-xs text-[#767676]">/mo</span>
                    </span>
                  </div>

                  <p className="text-sm text-[#666666] truncate">
                    {culture.persona}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    {primaryStation ? (
                      <TransitDepartureBadge
                        line={primaryStation.line}
                        stationName={primaryStation.name}
                        walkMinutes={stationWalk}
                        compact
                      />
                    ) : primaryBus ? (
                      <TransitDepartureBadge
                        line={primaryBus.startsWith("SL") ? "silver" : "bus"}
                        stationName={`Route ${primaryBus}`}
                        walkMinutes={3}
                        compact
                      />
                    ) : (
                      <span className="text-xs text-[#767676]">
                        Walk {n.walkScore}
                      </span>
                    )}

                    <span className="text-xs font-medium text-[#111111] group-hover:translate-x-0.5 transition-transform flex-shrink-0">
                      Explore →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-sm text-[#767676] py-12">
            No neighborhoods match &ldquo;{query}&rdquo;.
          </p>
        )}

        {/* Halvor Footer With Direct Official MBTA Resources */}
        <footer className="pt-12 border-t border-[#EAEAEA] flex flex-wrap items-center justify-between gap-4 text-xs text-[#767676]">
          <span>Greater Boston · 44 Neighborhood Guides</span>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://www.mbta.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111111]"
            >
              MBTA.com ↗
            </a>
            <a
              href="https://www.mbta.com/schedules/subway"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111111]"
            >
              Subway Schedules ↗
            </a>
            <a
              href="https://www.mbta.com/schedules/commuter-rail"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111111]"
            >
              Commuter Rail ↗
            </a>
            <a
              href="https://www.mbta.com/trip-planner"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111111]"
            >
              Trip Planner ↗
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}

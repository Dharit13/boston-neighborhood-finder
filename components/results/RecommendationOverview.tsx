"use client";

import { useEffect, useState } from "react";
import type { TieredRecommendation, UserInput } from "@/lib/types";
import { useAiErrorState, formatResetAt } from "./useAiErrorState";

interface Props {
  recommendations: TieredRecommendation[];
  userInput: UserInput;
}

export default function RecommendationOverview({
  recommendations,
  userInput,
}: Props) {
  const [overview, setOverview] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { error, handleResponse, reauth } = useAiErrorState();

  const recKey = recommendations
    .map((r) => r.neighborhood.neighborhood.id)
    .join(",");

  useEffect(() => {
    if (recommendations.length === 0) return;

    let cancelled = false;

    const recData = recommendations.map((rec) => ({
      name: rec.neighborhood.neighborhood.name,
      label: rec.label,
      matchScore: Math.round(rec.neighborhood.matchScore),
      perPersonRent: rec.neighborhood.perPersonRent,
      rentPercent: rec.neighborhood.rentPercent,
      commuteMinutes: rec.neighborhood.commuteMinutes,
      commuteRoute: rec.neighborhood.commuteRoute,
      safety: rec.neighborhood.neighborhood.safety,
      walkScore: rec.neighborhood.neighborhood.walkScore,
      mbtaLines: rec.neighborhood.neighborhood.mbtaLines,
      stations: rec.neighborhood.neighborhood.mbtaStations
        .map((s) => s.name)
        .join(", "),
      description: rec.neighborhood.neighborhood.description,
    }));

    (async () => {
      try {
        const res = await fetch("/api/ai-overview", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            recommendations: recData,
            userPrefs: userInput,
          }),
        });
        const ok = await handleResponse(res);
        if (cancelled) return;
        if (ok) {
          const data = await res.json();
          if (!cancelled && data?.overview) setOverview(data.overview);
        }
      } catch {
        // silent fallback
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recKey]);

  const actionableError =
    error?.kind === "unauthorized" || error?.kind === "rateLimited";
  if (recommendations.length === 0) return null;
  if (!loading && !overview && !actionableError) return null;

  return (
    <section className="rounded-xl bg-[#EDF4F8] border border-[#1B4965]/15 p-4">
      <div className="text-xs font-semibold text-[#1B4965] mb-1.5">
        Shortlist Summary
      </div>

      {loading ? (
        <div className="space-y-2 py-1">
          <div className="h-3 w-3/4 rounded-full bg-[#1B4965]/10 animate-pulse" />
          <div className="h-3 w-full rounded-full bg-[#1B4965]/10 animate-pulse" />
        </div>
      ) : error?.kind === "unauthorized" ? (
        <p className="text-xs text-[#B42318]">
          Session expired.{" "}
          <button onClick={reauth} className="underline font-bold">
            Sign in again
          </button>
        </p>
      ) : error?.kind === "rateLimited" ? (
        <p className="text-xs text-[#5C6166]">
          Hourly AI limit reached. {formatResetAt(error.resetAt)}
        </p>
      ) : (
        (() => {
          const lines = (overview ?? "")
            .replace(/\*\*/g, "")
            .split(/\n/)
            .map((l) => l.trim())
            .filter((l) => l.length > 0);
          const intro = lines.filter((l) => !l.startsWith("- "));
          const bullets = lines
            .filter((l) => l.startsWith("- "))
            .map((l) => l.replace(/^-\s*/, ""));
          return (
            <div className="space-y-2">
              {intro.length > 0 && (
                <p className="text-sm text-[#1D1F21] leading-relaxed">
                  {intro.join(" ")}
                </p>
              )}
              {bullets.length > 0 && (
                <ul className="space-y-1.5">
                  {bullets.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-[#1D1F21] leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1B4965] mt-2 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })()
      )}
    </section>
  );
}

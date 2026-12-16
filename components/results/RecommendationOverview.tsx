"use client";

import { useEffect, useState } from "react";
import type { TieredRecommendation, UserInput } from "@/lib/types";
import { useAiErrorState, formatResetAt } from "./useAiErrorState";

interface Props {
  recommendations: TieredRecommendation[];
  userInput: UserInput;
}

export default function RecommendationOverview(props: Props) {
  const [requested, setRequested] = useState(false);
  if (!props.recommendations.length) return null;

  // The card positions stay fixed until the visitor asks for a summary.
  return (
    <details className="rounded-xl bg-[#EDF4F8] border border-[#1B4965]/15 text-[#1B4965]"
      onToggle={event => { if (event.currentTarget.open) setRequested(true); }}>
      <summary className="px-4 py-3 text-sm font-semibold">Shortlist summary</summary>
      {requested && <SummaryBody {...props} />}
    </details>
  );
}

function SummaryBody({
  recommendations,
  userInput,
}: Props) {
  const [overview, setOverview] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { error, handleResponse, reauth } = useAiErrorState();

  useEffect(() => {
    if (recommendations.length === 0) return;

    const controller = new AbortController();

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
      stations: [...new Set(rec.neighborhood.neighborhood.mbtaStations.map(s => s.name))].join(", "),
      description: rec.neighborhood.neighborhood.description,
    }));

    (async () => {
      try {
        const res = await fetch("/api/ai-overview", {
          method: "POST",
          signal: controller.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            recommendations: recData,
            userPrefs: userInput,
          }),
        });
        if (controller.signal.aborted) return;
        const ok = await handleResponse(res);
        if (ok) {
          const data = await res.json();
          if (!controller.signal.aborted && typeof data?.overview === "string") setOverview(data.overview.trim());
        }
      } catch {
        // The current top match remains available from local scoring.
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [recommendations, userInput, handleResponse]);

  const top = recommendations[0].neighborhood;
  return (
    <div aria-live="polite" className="px-4 pb-4">
      {loading ? (
        <p className="text-sm">Summarizing your matches…</p>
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
      ) : !overview || error ? (
        <p className="text-sm leading-relaxed text-[#1D1F21]">
          {top.neighborhood.name} ranks first with a {Math.round(top.matchScore)}% match.
          Estimated rent is ${top.perPersonRent.toLocaleString("en-US")} per person each month.
          {top.commuteMinutes !== null && <> The estimated commute is {top.commuteMinutes} minutes.</>}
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
    </div>
  );
}

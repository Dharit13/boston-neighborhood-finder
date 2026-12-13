"use client";

import { useEffect, useState } from "react";
import type { MbtaAlert, MbtaLine } from "@/lib/types";

interface Props {
  lines: MbtaLine[];
}

type Status = "loading" | "ok" | "empty" | "error";

const LINE_COLORS: Record<MbtaLine, string> = {
  red: "#da291c",
  orange: "#ed8b00",
  blue: "#003da5",
  green: "#00843d",
  silver: "#64748b",
  bus: "#d97706",
  ferry: "#0284c7",
};

const LINE_LABELS: Record<MbtaLine, string> = {
  red: "Red",
  orange: "Orange",
  blue: "Blue",
  green: "Green",
  silver: "Silver",
  bus: "Bus",
  ferry: "Ferry",
};

function effectLabel(effect: string): string {
  return effect
    .toLowerCase()
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function MbtaAlertsPanel({ lines }: Props) {
  const [status, setStatus] = useState<Status>("loading");
  const [alerts, setAlerts] = useState<MbtaAlert[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const queryableLines = lines.filter((l) => l !== "bus" && l !== "ferry");

  useEffect(() => {
    if (queryableLines.length === 0) return;

    let cancelled = false;
    setStatus("loading");
    (async () => {
      try {
        const res = await fetch(
          `/api/mbta-alerts?lines=${queryableLines.join(",")}`
        );
        const body = await res.json();
        if (cancelled) return;
        if (body && typeof body === "object" && "error" in body) {
          setStatus("error");
          return;
        }
        if (Array.isArray(body) && body.length > 0) {
          setAlerts(body);
          setStatus("ok");
        } else {
          setStatus("empty");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryableLines.join(",")]);

  if (queryableLines.length === 0) return null;

  return (
    <div className="rounded-xl bg-[#F7F7F5] border border-[#E8E8E5] p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              status === "empty"
                ? "bg-emerald-600"
                : status === "ok"
                ? "bg-amber-500 animate-pulse"
                : "bg-[#8A8F94]"
            }`}
          />
          <span className="text-xs font-semibold text-[#111111]">
            Live MBTA Status
          </span>
        </div>
        <div className="flex items-center gap-3">
          {status === "empty" && (
            <span className="text-xs font-medium text-emerald-700">
              Normal service
            </span>
          )}
          {status === "loading" && (
            <span className="text-xs text-[#767676]">Checking alerts…</span>
          )}
          <a
            href="https://www.mbta.com/alerts/subway"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#111111] underline underline-offset-4 hover:opacity-70"
          >
            MBTA Alerts ↗
          </a>
        </div>
      </div>

      {status === "ok" && (
        <ul className="space-y-2 mt-3">
          {alerts.map((alert) => {
            const isExpanded = expandedId === alert.id;
            const truncated =
              alert.description.length > 140 && !isExpanded
                ? alert.description.slice(0, 140).trimEnd() + "…"
                : alert.description;
            return (
              <li
                key={alert.id}
                className="p-3 rounded-lg bg-white border border-[#E8E8E5] space-y-1"
              >
                <div className="flex items-center gap-1.5 flex-wrap">
                  {alert.routes.map((route) => (
                    <span
                      key={route}
                      className="text-[10px] font-semibold text-white px-2 py-0.5 rounded"
                      style={{ backgroundColor: LINE_COLORS[route] }}
                    >
                      {LINE_LABELS[route]}
                    </span>
                  ))}
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-800">
                    {effectLabel(alert.effect)}
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#1D1F21]">
                  {alert.header}
                </div>
                {alert.description && (
                  <div className="text-xs text-[#5C6166] leading-relaxed">
                    {truncated}
                    {alert.description.length > 140 && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : alert.id)
                        }
                        className="ml-1.5 text-[#1B4965] font-semibold hover:underline"
                      >
                        {isExpanded ? "Less" : "More"}
                      </button>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

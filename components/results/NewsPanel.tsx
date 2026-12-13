"use client";

import { useEffect, useState } from "react";
import type { NewsItem } from "@/lib/types";

type CategorizedNewsItem = NewsItem & { category?: string };
type Status = "loading" | "ok" | "empty" | "error";

function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const diffMs = Date.now() - then;
  const mins = Math.round(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  return `${days}d ago`;
}

export default function NewsPanel() {
  const [status, setStatus] = useState<Status>("loading");
  const [items, setItems] = useState<CategorizedNewsItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/news");
        const body = await res.json();
        if (cancelled) return;
        if (body && typeof body === "object" && "error" in body) {
          setStatus("error");
          return;
        }
        if (Array.isArray(body) && body.length > 0) {
          setItems(body);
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
  }, []);

  if (status === "empty" || status === "error") return null;

  return (
    <section className="pt-6 border-t border-[#E8E8E5]">
      <div className="mb-3.5">
        <h2 className="text-base font-bold text-[#1D1F21]">
          Local Housing &amp; Transit News
        </h2>
        <p className="text-xs text-[#8A8F94]">
          Recent Greater Boston housing, MBTA, and neighborhood updates
        </p>
      </div>

      {status === "loading" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-20 rounded-xl bg-[#F7F7F5] border border-[#E8E8E5] animate-pulse"
            />
          ))}
        </div>
      )}

      {status === "ok" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {items.slice(0, 4).map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3.5 rounded-xl bg-[#F7F7F5] border border-[#E8E8E5] hover:border-[#1B4965] transition-colors flex flex-col justify-between gap-2"
            >
              <div>
                {item.category && (
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-[#1B4965] mb-1">
                    {item.category}
                  </span>
                )}
                <h3 className="text-xs sm:text-sm font-semibold text-[#1D1F21] group-hover:text-[#1B4965] transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h3>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#8A8F94]">
                <span className="truncate">
                  {item.source} · {relativeTime(item.publishedAt)}
                </span>
                <span>↗</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

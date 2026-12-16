import type { ReactNode } from "react";
import type { WhereCategory } from "@/lib/whereCategories";

const icons: Record<WhereCategory, ReactNode> = {
  views: <path d="M2 19h20M4 19V9h5v10m0-8h3V5l5-2v16m0-8h4v8M3 22h7m4 0h6" />,
  shopping: <path d="M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 0 1 8 0v4" />,
  "run-clubs": <><circle cx="15" cy="4" r="2"/><path d="m5 11 3-4 5 1 3 4h4M13 8l-3 6 5 2-1 6m-4-8-3 4H2" /></>,
  "city-hall": <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2" /></>,
  coffee: <path d="M4 9h13v4a6.5 6.5 0 1 1-13 0V9Zm13 1h2a3 3 0 0 1 0 6h-2M3 21h17M8 3q-2 1.5 0 3m5-3q-2 1.5 0 3" />,
  restaurants: <path d="M4 3v5a3 3 0 0 0 6 0V3M7 3v18m11-7h-4c0-6 1-9 5-11v18" />,
  steakhouses: <><path d="M4 18c-4-4-1-10 5-10 4 0 6-6 10-4 5 3 3 11-1 14-4 3-10 4-14 0Z"/><ellipse cx="8" cy="14" rx="2.5" ry="2"/><path d="m13 13 4-4m-2 7 3-3"/></>,
  "ice-cream": <path d="M6 12a2 2 0 0 1-1-3.7 7 7 0 0 1 14 0A2 2 0 0 1 18 12H6Zm1 0 5 10 5-10M9 7q1-2 3-2" />,
  nightclubs: <path d="M3 5h18l-9 10L3 5Zm9 10v6m-5 0h10M7 9h10m-3-1 4-6" />,
  concerts: <><path d="M9 17V5l12-3v12M9 9l12-3"/><ellipse cx="5.5" cy="18" rx="3.5" ry="3"/><ellipse cx="17.5" cy="15" rx="3.5" ry="3"/></>,
  bowling: <><circle cx="12" cy="12" r="9.5"/><path d="M8 9h.1m4-2h.1m.9 5h.1" strokeWidth="2.6"/></>,
  arcades: <path d="M7 6h10c3 0 4 5 5 11a2 2 0 0 1-3 2l-4-4H9l-4 4a2 2 0 0 1-3-2C3 11 4 6 7 6Zm1 3v4m-2-2h4m5 1h.2m2-2h.2" />,
};

export default function CategoryIcon({ id }: { id: WhereCategory }) {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[id]}</svg>;
}

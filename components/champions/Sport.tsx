import type { SportName } from "@/lib/localTeams";

const sports = {
  Basketball: <><circle cx="16" cy="16" r="13"/><path d="M6.8 6.8 25.2 25.2m0-18.4L6.8 25.2M3 14a13 13 0 0 0 11-11m4 26a13 13 0 0 1 11-11"/></>,
  Baseball: <><circle cx="16" cy="16" r="13"/><path d="M8 6a14 14 0 0 1 0 20M24 6a14 14 0 0 0 0 20m-15-15 4-1m-3 6h4m-5 5 4 1m6-12 4 1m-5 5h4m-3 6 4-1"/></>,
  Football: <><path d="M3 25C3 11 12 3 26 3q3 0 3 3c0 14-8 23-22 23q-4 0-4-4Z"/><path d="m5 16 11 11M16 5l11 11m-15 4 8-8m-3-1 4 4m-7-1 4 4m-7-1 4 4"/></>,
  Hockey: <g transform="rotate(-18 16 16)"><ellipse cx="16" cy="12" rx="13" ry="6"/><path d="M3 12v8a13 6 0 0 0 26 0v-8M6 20l.6.4m3 1.5.6.2m3.5.3h.6"/></g>,
  Soccer: <><circle cx="16" cy="16" r="13"/><path d="m16 10 6 4-2.3 7h-7.4L10 14zM16 10V6m6 8 4-1.5m-16 1.5-4-1.5m6.3 8.5-2.8 4m10.2-4 2.8 4M12 4l4 2 4-2m9 12-3-3.5.4-4m-20.8 0 .4 4L3 16m3.7 9 3-.2 2.3 3.6m8 0 2.3-3.6 3 .2"/></>,
  Rugby: <g transform="rotate(42 16 16)"><ellipse cx="16" cy="16" rx="9.5" ry="14.5"/><path d="M16 1.5c-5.5 7-5.5 22 0 29M9 7q7 3 14 0M9 25q7-3 14 0m-13-11h4m-4 4h4"/></g>,
  Lacrosse: <><path d="M4 28 16 16m-1 1c-2-5-6-10 .5-13.5 6-3.2 16 7 13 13C25 23 20 19 15 17Zm-2-7 9 9m-7-3L25 6m-5 12 7.5-7.5M14.5 12l7-7"/><circle cx="24" cy="26" r="3"/></>,
  Ultimate: <g transform="rotate(-24 16 16)"><ellipse cx="16" cy="14" rx="14" ry="6"/><path d="M2 14v3c0 8 28 8 28 0v-3M8 14c1-3 13-3 16 0"/></g>,
};

export default function Sport({ name }: { name: SportName }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {sports[name]}
    </svg>
  );
}

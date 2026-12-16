"use client";

import { useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import s from "./Today.module.css";

export default function Refresh() {
  const router = useRouter();
  const [busy, start] = useTransition();
  useEffect(() => {
    const refresh = () => {
      if (!document.hidden) start(() => router.refresh());
    };
    const timer = setInterval(refresh, 5 * 60_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [router]);
  return (
    <button className={s.reload} type="button" onClick={() => start(() => router.refresh())} disabled={busy}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 10a8 8 0 1 0-.2 5M20 4v6h-6"/>
      </svg>
      {busy ? "Refreshing" : "Refresh"}
    </button>
  );
}

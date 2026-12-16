"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/gallery/Artwork";
import Charles from "@/components/today/Charles";
import { formatDay } from "@/lib/sceneDates";
import s from "./CityBrief.module.css";

type Brief = { temperatureF: number | null; weatherTime?: string; gasPrice: number | null; gasRegion: string; gasDate?: string };
const clock = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" });

export default function CityBrief() {
  const [data, setData] = useState<Brief | null>();
  useEffect(() => {
    if (typeof fetch !== "function") return;
    const controller = new AbortController();
    async function getBrief() {
      if (document.hidden) return;
      try {
        const result = await fetch("/api/today", { signal: controller.signal });
        setData(result.ok ? await result.json() : null);
      } catch {
        if (!controller.signal.aborted) setData(null);
      }
    }
    getBrief();
    const timer = window.setInterval(getBrief, 600_000);
    document.addEventListener("visibilitychange", getBrief);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", getBrief);
    };
  }, []);
  return <div className={s.brief}>
    <Link href="/today" className={s.today} prefetch={false}>
      <div className={s.headline}>
        <h2>Boston Today <Icon name="arrow" size={34}/></h2>
        <p>MBTA alerts, Bluebikes, events and local news</p>
      </div>
      <div className={s.art}><Charles /></div>
      <div className={s.reading}>
        <span>Logan weather</span>
        <strong>{data?.temperatureF != null ? data.temperatureF + "°F" : "Forecast"}</strong>
        <small>NWS{data?.weatherTime ? " · " + clock.format(new Date(data.weatherTime)) : ""}</small>
      </div>
      <div className={s.reading}>
        <span>Regular gas</span>
        <strong>{data?.gasPrice != null ? <>${data.gasPrice.toFixed(2)}<em>/gal</em></> : "Prices"}</strong>
        <small>{data?.gasRegion ?? "Boston metro"}{data?.gasDate ? " · " + formatDay(data.gasDate) : ""}</small>
      </div>
    </Link>
    <nav aria-label="Plan and save">
      <Link href="/search"><Icon name="search" />Search Boston</Link>
      <Link href="/my-boston"><Icon name="bookmark"/>My Boston</Link>
      <Link href="/weekend"><Icon name="map"/>Plan my weekend</Link>
      <Link href="/moving"><Icon name="list"/>Moving to Boston</Link>
    </nav>
  </div>;
}

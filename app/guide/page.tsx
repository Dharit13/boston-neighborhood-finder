import type { Metadata } from "next";
import { Suspense } from "react";
import CityGuide from "@/components/guide/CityGuide";
import styles from "@/components/guide/Guide.module.css";
import { Icon } from "@/components/gallery/Artwork";
import { getGuideNews } from "@/lib/guideNews";
import { bostonDate, formatDay } from "@/lib/sceneDates";
import { getUser } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Boston City Guide — Openings, Museums, Free Tickets & Tours",
  description: "See what’s new in Boston, compare sightseeing tours and find free museum nights and Boston Public Library passes.",
};

export const dynamic = "force-dynamic";

async function Headlines() {
  const news = await getGuideNews();
  if (!news.length) return null;
  return (
    <section className={styles.news} aria-labelledby="headlines">
      <h2 id="headlines">In the news</h2>
      <div>{news.map(story => (
        <a key={story.url} href={story.url} target="_blank" rel="noreferrer">
          <span>{story.source} · {formatDay(bostonDate(new Date(story.publishedAt)))}</span>
          <strong>{story.title}</strong><Icon name="arrow" />
        </a>
      ))}</div>
    </section>
  );
}

export default async function GuidePage() {
  const user = await getUser();
  return (
    <main className={styles.guide}>
      <CityGuide today={bostonDate()} explore={user ? "/dashboard" : "/sign-in"}>
        <Suspense fallback={null}><Headlines /></Suspense>
      </CityGuide>
    </main>
  );
}

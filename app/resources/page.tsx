import type { Metadata } from "next";
import { Suspense } from "react";
import { Icon } from "@/components/gallery/Artwork";
import { FoodGuide, LocalNews, ResourceDirectory } from "@/components/resources/Resources";
import { cityHome, greenwaySchedule, publishers, serviceRequests } from "@/lib/bostonResources";
import { getResourceNews } from "@/lib/resourceNews";
import { hallPhoto } from "@/lib/foodHalls";
import styles from "@/components/resources/Resources.module.css";

export const metadata: Metadata = {
  title: "Boston Resources — City Services, Food Halls, Food Trucks & Local News",
  description: "Find Boston.gov, Boston 311, food courts and markets, food truck schedules, local headlines, parking information, MBTA alerts and community services.",
};

async function News() {
  return <LocalNews stories={await getResourceNews()} />;
}

function Skyline() {
  return (
    <svg className={styles.skyline} viewBox="0 0 104 74" fill="none" aria-hidden="true">
      <circle cx="69" cy="30" r="24" fill="#ff7346" />
      <g fill="var(--paper)" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
        <path d="M2 56h7V40h9V27l12-6v35h7V13h4V8h9v5h4v43h6V39h5l4-6 4 6h5v17h5V28h9v28h10M45.5 8V1M69 33v-8" />
        <path d="M14 56h12M42 18h7m-7 6h7m-7 6h7m-7 6h7m-7 6h7m-7 6h7M19 32h6m-6 6h6m-6 6h6M63 45h12M10 62h34m5 0h20m4 0h22m-71 6h10m5 0h31m5 0h8" />
      </g>
    </svg>
  );
}

export default function ResourcesPage() {
  return (
    <main id="resources" className={styles.page}>
      <header className={styles.masthead}>
        <h1>Boston Resources</h1>
        <Skyline />
        <div className={styles.quick}>
          <a href={cityHome} target="_blank" rel="noopener noreferrer">Boston.gov <Icon name="arrow" size={20} /></a>
          <a href={serviceRequests} target="_blank" rel="noopener noreferrer">Boston 311 <Icon name="arrow" size={20} /></a>
          <a href="#resource-search" aria-label="Search the resource directory" title="Search the resource directory"><Icon name="search" size={22} /></a>
        </div>
      </header>
      <div className={styles.front}>
        <FoodGuide />
        <Suspense fallback={<div role="status" className={styles.loading}>Loading local news…</div>}>
          <News />
        </Suspense>
      </div>
      <ResourceDirectory />
      <footer className={styles.footer}>
        <details>
          <summary>Sources &amp; photography</summary>
          <p>Headlines come from <a href={publishers.WBUR}>WBUR</a> and the <a href={publishers["City Hall"]}>City of Boston</a>. Dates and times are local to Boston.</p>
          <p>Food truck hours and locations are published by the <a href={greenwaySchedule}>Rose Kennedy Greenway Conservancy</a>. Check the schedule for seasonal changes.</p>
          <p><a href={hallPhoto.source}>Boston Public Market Q’s Nuts</a> by {hallPhoto.author} via Wikimedia Commons, resized and cropped for display under <a href={hallPhoto.license}>CC BY-SA 4.0</a>.</p>
          <p><a href="https://commons.wikimedia.org/wiki/File:Food_trucks_in_Boston_-_2024_-_DSC3955_%2854192945616%29.jpg">Food trucks in Boston</a> by Jan Mark Holzer (<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>) and <a href="https://commons.wikimedia.org/wiki/File:Food_stands_in_Copley_Square_-_Boston,_MA_-_DSC04787.jpg">Food stands in Copley Square</a> by Daderot (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>). Photos via Wikimedia Commons, resized and cropped for display.</p>
        </details>
        <a href="#resources">Back to top ↑</a>
      </footer>
    </main>
  );
}

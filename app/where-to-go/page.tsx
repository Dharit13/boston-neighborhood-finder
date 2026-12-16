import type { Metadata } from "next";
import Link from "next/link";
import WhereToGo from "@/components/where/WhereToGo";
import { placePhotos } from "@/components/where/photos";
import styles from "@/components/where/Where.module.css";
import { whereCategories } from "@/lib/whereCategories";
import { cityHallSources, getCityHallEvents } from "@/lib/cityHallEvents";
import { bostonDate } from "@/lib/sceneDates";

export const metadata: Metadata = {
  title: "Where to go in Boston — Food, views, run clubs and nights out",
  description: "Search Greater Boston cafés, restaurants, steakhouses, ice cream shops, skyline views, shopping, run clubs, nightclubs, concerts, arcades, bowling and City Hall events.",
};

export const dynamic = "force-dynamic";

export default function PlacesPage() {
  const today = bostonDate();
  return (
    <main className={styles.page}>
      <WhereToGo events={getCityHallEvents(today)} today={today} sources={cityHallSources} />
      <footer className={styles.footer}>
        <details>
          <summary>How we chose these places &amp; photo credits</summary>
          <p>Our picks highlight a particular dish, activity or reason to visit. We checked venue pages and local reporting on December 15, 2026. Check the linked menus, calendars and meeting points before leaving.</p>
          <p>City Hall listings come from <a href={cityHallSources.events}>Boston.gov</a> and the <a href={cityHallSources.galleries}>City Hall galleries</a>. The listings refresh on request after 30 minutes. Saved picks stay in this browser.</p>
          <p>Photos are resized and cropped for display. Food, nightlife and game photos illustrate their categories. The running photo shows the Boston Marathon.</p>
          <div>{whereCategories.map(({ id, label }) => {
            const photo = placePhotos[id];
            return <p key={id}><a href={photo.source}>{label}</a> by {photo.author} · <a href={photo.licenseUrl}>{photo.license}</a></p>;
          })}</div>
        </details>
        <Link href="/guide">Back to City Guide</Link>
      </footer>
    </main>
  );
}

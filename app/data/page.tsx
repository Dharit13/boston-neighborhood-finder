import type { Metadata } from "next";
import Link from "next/link";
import CityData from "@/components/data/CityData";
import { Icon } from "@/components/gallery/Artwork";
import snapshot from "@/lib/citySeries.json";
import s from "@/components/data/Data.module.css";

export const metadata: Metadata = {
  title: "Boston City Data — Public records and annual trends",
  description: "Compare Boston’s 311 requests, inspections, permits, payroll, police reports, fire responses, street safety and public works by year.",
};

export default function DataPage() {
  const date = new Date(snapshot.asOf).toLocaleDateString("en-US", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" });
  return (
    <main className={s.page}>
      <div className={s.inner}>
        <header className={s.masthead}>
          <div>
            <h1>Boston City Data</h1>
            <p>Eight reports drawn from Boston’s public records.</p>
          </div>
          <div className={s.skyline} aria-hidden="true" />
        </header>
        <CityData />
        <footer className={s.footer}>
          <div>
            <h2>About the data</h2>
            <p>These citywide figures come from <a href="https://data.boston.gov/" target="_blank" rel="noreferrer">Analyze Boston <Icon name="arrow" size={15} /></a>.
              {" "}The charts compare complete years. Fire records end in 2024 and the other series end in 2025.
              Full reports include definitions, exclusions and available partial-year records.</p>
          </div>
          <div>
            <p>Analysis dated <time dateTime={snapshot.asOf}>{date}</time></p>
            <a href={"https://github.com/Dharit13/boston_public_data_analysis/tree/" + snapshot.commit} target="_blank" rel="noreferrer">
              Source on GitHub <Icon name="arrow" size={16} />
            </a>
            <Link href="/guide">City Guide <Icon name="right" size={16} /></Link>
          </div>
        </footer>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { Icon } from "@/components/gallery/Artwork";
import CareDirectory from "@/components/care/CareDirectory";
import neighborhoods from "@/public/data/neighborhoods.json";
import styles from "@/components/care/Care.module.css";

const areas = neighborhoods.map(({ id, name, centroid }) => ({ id, name, centroid }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

export const metadata: Metadata = {
  title: "Hospitals & Urgent Care — Greater Boston",
  description: "Find hospital emergency departments and urgent care clinics around Greater Boston. Check addresses, provider hours, phone numbers and directions.",
};

export default async function CarePage({ searchParams }: { searchParams: Promise<{ near?: string }> }) {
  const { near } = await searchParams;
  const initialArea = areas.find(area => area.id === near)?.id ?? "";
  return (
    <main className={styles.page} id="care">
      <header className={styles.masthead}>
        <div className={styles.inner}>
          <div className={styles.heading}>
            <h1>Hospitals &amp;<br /> urgent care</h1>
            <p>Find a hospital emergency department or a walk-in clinic in Greater Boston. <a href="https://www.mass.gov/info-details/where-to-go-for-medical-care-when-you-are-sick-or-hurt" target="_blank" rel="noreferrer">Where should I go? <Icon name="arrow" size={16} /></a></p>
          </div>
          <div className={styles.emergency}>
            <Icon name="care" size={84} />
            <span>Medical emergency?</span>
            <a href="tel:911"><Icon name="phone" size={19} /> Call 911</a>
          </div>
        </div>
      </header>
      <div className={styles.inner}>
        <CareDirectory key={initialArea} areas={areas} initialArea={initialArea} />
        <footer className={styles.footer}>
          <div>
            <p>Selected locations checked against provider websites on December 15, 2026. Confirm clinic hours, age limits and insurance coverage before visiting. Wait times and walk-in availability can change.</p>
            <p>Approximate map locations from <a href="https://www.mass.gov/info-details/massgis-data-master-address-data-statewide-address-points-for-geocoding">address points</a> and <a href="https://www.mass.gov/info-details/massgis-data-hospitals">hospital records</a> by MassGIS (Bureau of Geographic Information), Commonwealth of Massachusetts EOTSS, plus two clinic locations from <a href="https://carbonhealth.com/locations/boston-ma-fenway-boylston">Carbon Health</a> and <a href="https://www.afcurgentcare.com/malden/">AFC</a>.</p>
          </div>
          <a href="#care">Back to top ↑</a>
        </footer>
      </div>
    </main>
  );
}

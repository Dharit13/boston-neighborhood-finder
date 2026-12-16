import type { Metadata } from "next";
import CampusPhotos from "@/components/education/CampusPhotos";
import EducationDirectory from "@/components/education/EducationDirectory";
import styles from "@/components/education/Education.module.css";

export const metadata: Metadata = {
  title: "Schools, Colleges & Universities — Greater Boston",
  description: "Explore college and university campuses and K–12 schools across Greater Boston. Search by name, town, subject or grade and see locations on the map.",
};

export default function EducationPage() {
  return (
    <main className={styles.page} id="education">
      <section className={styles.cover} aria-labelledby="education-title">
        <div className={styles.spread}>
          <div className={styles.intro}>
            <h1 id="education-title">Schools &amp;<br /> Colleges</h1>
            <p className={styles.subtitle}>Compare college rankings, see what each campus is known for and find K–12 schools around Boston.</p>
          </div>
          <CampusPhotos />
        </div>
      </section>
      <EducationDirectory />
      <footer className={styles.footer}>
        <details>
          <summary>Directory sources &amp; photo credits</summary>
          <p>This selection covers Boston and the 13 nearby communities in our neighborhood guides. It includes public, charter and private schools. For the full directory, visit <a href="https://profiles.doe.mass.edu/">Massachusetts School and District Profiles</a>.</p>
          <p>Locations come from MassGIS <a href="https://www.mass.gov/info-details/massgis-data-colleges-and-universities">colleges and universities</a> (October 2026) and <a href="https://www.mass.gov/info-details/massgis-data-massachusetts-schools-pre-k-through-high-school">schools</a> (November 2026). School profiles reflect state records from October 23, 2026.</p>
          <p>Campus photos from Wikimedia Commons, resized and compressed for display.</p>
          <ul>
            <li><a href="https://commons.wikimedia.org/wiki/File:Gasson_Hall_in_Autumn.jpg">Gasson Hall in Autumn</a> by BCLicious (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>)</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:MIT_Killian_Court.jpg">MIT Killian Court</a> by Madcoverboy at English Wikipedia (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>)</li>
            <li><a href="https://commons.wikimedia.org/wiki/File:Widener_Library,_Harvard_University.jpg">Widener Library, Harvard University</a> by Kenneth C. Zirkel (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>)</li>
          </ul>
        </details>
        <a href="#education">Back to top ↑</a>
      </footer>
    </main>
  );
}

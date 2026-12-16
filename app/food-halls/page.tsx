import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/gallery/Artwork";
import HallDirectory, { BackToTop } from "@/components/food-halls/HallDirectory";
import styles from "@/components/food-halls/Halls.module.css";
import { foodHalls, hallPhoto } from "@/lib/foodHalls";
import { getFoodHallVendors } from "@/lib/foodHallVendors";

export const metadata: Metadata = {
  title: "Food halls & food courts in Greater Boston",
  description: "Where to eat at High Street Place, Hub Hall, Novo Marketplace and more. Find new openings, dishes to try, nearby T stops and directions.",
};

export default function FoodHallsPage() {
  return (
    <main id="food-halls" className={styles.page}>
      <header className={styles.cover}>
        <div className={styles.intro}>
          <Link href="/resources"><Icon name="left" /> Boston Resources</Link>
          <h1>Food halls <span>&amp; food courts</span></h1>
          <p>Find hand-pulled noodles, roast duck and more at {foodHalls.length} spots around Greater Boston.</p>
        </div>
        <figure>
          <Image src={hallPhoto.src} alt={hallPhoto.alt} fill preload sizes="(max-width: 680px) 100vw, 52vw" />
          <figcaption><Icon name="pin" size={16} /> Boston Public Market</figcaption>
        </figure>
      </header>
      <div className={styles.content}>
        <HallDirectory vendors={getFoodHallVendors()} />
        <footer className={styles.footer}>
          <details>
            <summary>Sources &amp; photography</summary>
            <p>We checked our picks on December 15, 2026. Vendor previews come from the halls’ directories and may be incomplete. Each kitchen sets its own hours. Check the venue before you go.</p>
            <p><a href={hallPhoto.source}>Boston Public Market Q’s Nuts</a> by {hallPhoto.author} via Wikimedia Commons, resized and cropped for display under <a href={hallPhoto.license}>CC BY-SA 4.0</a>.</p>
          </details>
          <BackToTop />
        </footer>
      </div>
    </main>
  );
}

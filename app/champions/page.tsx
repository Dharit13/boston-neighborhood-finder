import type { Metadata } from "next";
import { Anton, IBM_Plex_Mono } from "next/font/google";
import Champions from "@/components/champions/Champions";
import LocalTeams from "@/components/champions/LocalTeams";
import ChampionsArchive from "@/components/champions/ChampionsArchive";
import styles from "@/components/champions/Champions.module.css";

const varsity = Anton({ subsets: ["latin"], weight: "400", variable: "--font-varsity" });
const stats = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-stats" });

export const metadata: Metadata = {
  title: "City of Champions — Greater Boston",
  description: "Explore Boston’s championship seasons, opponents and results for the Celtics, Red Sox, Patriots and Bruins, then cheer for local teams and find their schedules.",
};

export default function ChampionsPage() {
  return (
    <main id="program" className={`${styles.page} ${varsity.variable} ${stats.variable}`}>
      <Champions />
      <LocalTeams />
      <ChampionsArchive />
    </main>
  );
}

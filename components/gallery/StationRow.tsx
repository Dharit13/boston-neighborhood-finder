import type { NeighborhoodStop } from "@/lib/neighborhoodTransit";
import LineBadges from "@/components/ui/LineBadges";
import { Icon } from "./Artwork";
import styles from "./Gallery.module.css";

export default function StationRow({ stop }: { stop: NeighborhoodStop }) {
  return (
    <span className={styles.transit}>
      <LineBadges lines={stop.lines} />
      <span className={styles.station}>{stop.name}</span>
      {stop.walkMinutes && <>
        <span className={styles.trail} aria-hidden="true" />
        <span className={styles.walk}>
          <Icon name="urban" size={16} />
          {stop.walkMinutes} min<span className="sr-only"> walk</span>
        </span>
      </>}
    </span>
  );
}

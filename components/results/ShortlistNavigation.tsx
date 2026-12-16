import Link from "next/link";
import { Icon } from "@/components/gallery/Artwork";
import type { ScoredNeighborhood } from "@/lib/types";
import styles from "./ShortlistNavigation.module.css";

interface Props {
  items: ScoredNeighborhood[];
  currentId: string;
  onChange: (id: string) => void;
  inProfile?: boolean;
}

export default function ShortlistNavigation({ items, currentId, onChange, inProfile }: Props) {
  const index = items.findIndex(item => item.neighborhood.id === currentId);
  if (index < 0 || items.length < 2) return null;

  const current = items[index].neighborhood;
  function direction(step: -1 | 1) {
    const target = items[(index + step + items.length) % items.length].neighborhood;
    const label = step === -1 ? "Previous" : "Next";
    return (
      <button type="button" aria-label={`${label} neighborhood, ${target.name}`}
        title={target.name} onClick={() => onChange(target.id)}>
        <Icon name={step === -1 ? "left" : "right"} size={18} />
        {label}
      </button>
    );
  }

  return (
    <nav aria-label={inProfile ? "Neighborhood profiles" : "Shortlist neighborhoods"}
      className={styles.nav} data-profile={inProfile}>
      <div className={styles.row}>
        {direction(-1)}
        <div className={styles.current} aria-live="polite" aria-atomic="true">
          <Link href={`/neighborhood/${current.id}`} aria-label={`Open ${current.name} guide, ${index + 1} of ${items.length}`}>
            <span className={styles.index}>{index + 1} / {items.length}</span>
            <span className={styles.name}>{current.name}</span>
            <Icon name="arrow" size={14} />
          </Link>
        </div>
        {direction(1)}
      </div>
    </nav>
  );
}

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import type { GalleryCard } from "@/lib/gallery";
import { Icon } from "./Artwork";
import styles from "./Gallery.module.css";

export function placeName(name: string) {
  return name.replace(/^(Cambridge|Somerville) - /, "");
}

type Props = {
  card: GalleryCard;
  index: number;
  total: number;
  move: (step: number) => void;
  children: ReactNode;
};

export default function NeighborhoodSpotlight({ card, index, total, move, children }: Props) {
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [previousPhoto, setPreviousPhoto] = useState(card.id);
  const name = placeName(card.name);
  const city = card.region === "boston" ? "Boston" : card.name.split(" - ")[0];
  const [first, second] = name.split("/");
  const longestWord = Math.max(...name.split(/[ /]/).map(word => word.length));
  return (
    <section className={styles.spotlight} aria-label="Featured neighborhood"
      onKeyDown={event => {
        if (event.altKey || event.metaKey || event.ctrlKey || total < 2) return;
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
      onTouchStart={event => {
        const { clientX: x, clientY: y } = event.touches[0];
        touch.current = event.touches.length === 1 ? { x, y } : null;
      }}
      onTouchEnd={event => {
        if (!touch.current || total < 2) return;
        const dx = event.changedTouches[0].clientX - touch.current.x;
        const dy = event.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 2) move(dx < 0 ? 1 : -1);
      }}>
      <div className={styles.scenery}>
        {previousPhoto !== card.id && <Image key={previousPhoto} data-place={previousPhoto}
          src={`/images/neighborhoods/${previousPhoto}.jpg`} fill sizes="(max-width: 860px) 100vw, max(58vw, 110vh)" alt="" />}
        <Image key={card.id} data-place={card.id} src={`/images/neighborhoods/${card.id}.jpg`} fill
          sizes="(max-width: 860px) 100vw, max(58vw, 110vh)" alt="" loading="eager" fetchPriority="high"
          onLoad={event => {
            if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) setPreviousPhoto(card.id);
            else event.currentTarget.dataset.ready = "true";
          }}
          onAnimationEnd={() => setPreviousPhoto(card.id)} />
      </div>
      <div className={styles.story}>
        <div aria-live="polite" aria-atomic="true">
          <div key={card.id} className={styles.copy}>
            <p className={styles.location}>
              <Icon name="pin" size={19} />{city}, MA
              <span className={styles.divider} />
              Est. ${card.rent.toLocaleString("en-US")}/mo
            </p>
            <h1 data-long={longestWord > 9} data-wide={name.length > 20}>
              {first}{second && <>/<wbr />{second}</>}
            </h1>
            <p className={styles.description}>{card.intro}</p>
          </div>
        </div>
        <div className={styles.actions}>{children}</div>
      </div>
      {total > 1 && <div className={styles.transport}>
        <button onClick={() => move(-1)} aria-label="Previous neighborhood"><Icon name="left" size={23} /></button>
        <button onClick={() => move(1)} aria-label="Next neighborhood"><Icon name="right" size={23} /></button>
        <div className={styles.progress} aria-hidden="true">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <div><div style={{ transform: `scaleX(${(index + 1) / total})` }} /></div>
          <span>{String(total).padStart(2, "0")}</span>
        </div>
      </div>}
    </section>
  );
}

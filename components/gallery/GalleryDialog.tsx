import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import SignInButtons from "@/app/sign-in/SignInButtons";
import type { GalleryCard } from "@/lib/gallery";
import type { NeighborhoodStop } from "@/lib/neighborhoodTransit";
import StationRow from "./StationRow";
import { Icon } from "./Artwork";
import styles from "./Gallery.module.css";

export type Prompt = { path: string; card?: GalleryCard; stop?: NeighborhoodStop; match?: boolean };

export function GalleryDialog({ prompt, children, onClose }: {
  prompt: Prompt; children?: ReactNode; onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const { card, match, path, stop } = prompt;
  const shortlist = path.split(/[?#]/)[0] === "/results";
  const nearby = card && stop ? [stop, ...card.stops.filter(s => s.id !== stop.id)].slice(0, 3) : [];
  useEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement;
    dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog ref={ref} aria-labelledby="gallery-dialog-title" className={styles.dialog}
      onCancel={onClose} onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}>
      <div className={styles.dialogBody}>
        <button className={styles.close} onClick={onClose} aria-label="Close"><Icon name="close" size={21} /></button>
        {card && (
          <div className={styles.cover}>
            <Image src={`/images/neighborhoods/${card.id}.jpg`} fill sizes="440px" alt="" />
          </div>
        )}
        <div className={styles.dialogCopy}>
          {!card && <div className={styles.miniMap} />}
          <h2 id="gallery-dialog-title">{card?.name ?? (match ? "Find my match" : shortlist ? "Shortlist & Map" : "Sign in to Greater Boston")}</h2>
          {card && <p>{card.description}</p>}
          {card && (
            <dl className={styles.stats}>
              <div><dt>Est. 1BR rent</dt><dd>${card.rent.toLocaleString("en-US")}/mo</dd></div>
              <div><dt>Walk score</dt><dd>{card.walkScore}/100</dd></div>
              <div><dt>Transit score</dt><dd>{card.transitScore}/100</dd></div>
            </dl>
          )}
          {nearby.length > 0 && (
            <nav aria-label="Nearby MBTA stations" className={styles.nearby}>
              {nearby.map(station => (
                <a key={station.id} href={`https://www.mbta.com/stops/${station.id}`}
                  target="_blank" rel="noopener noreferrer">
                  <StationRow stop={station} />
                  <Icon name="arrow" size={15} />
                </a>
              ))}
            </nav>
          )}
          <p>{card ? `Sign in to see the full ${card.name} guide.` :
            shortlist ? "Sign in to compare neighborhoods and see your shortlist on the map." :
            match ? "Sign in to get neighborhood recommendations based on your budget, commute, and lifestyle." :
              "Explore full neighborhood guides, plan your commute, and get personalized matches."}</p>
          {children}
          <SignInButtons nextPath={path} />
        </div>
      </div>
    </dialog>
  );
}

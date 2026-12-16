import { useEffect, useRef } from "react";
import { formatDay } from "@/lib/sceneDates";
import { placeMap } from "@/lib/sceneGuides";
import { Icon } from "../gallery/Artwork";
import { Artwork, titleOf, type Listing } from "./Posters";
import styles from "./Scene.module.css";

export function ListingDialog({ item, saved, toggle, close }: {
  item: Listing; saved: boolean; toggle: () => void; close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const overflow = document.body.style.overflow;
    const trigger = document.activeElement;
    const origin = trigger?.closest("section");
    const row = trigger?.closest("li");
    const neighbor = row?.nextElementSibling ?? row?.previousElementSibling;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      } else {
        // Unsaving inside this dialog can remove its original trigger.
        const next = neighbor?.querySelector<HTMLButtonElement>("[aria-haspopup=dialog]");
        (next ?? origin?.querySelector<HTMLElement>("[data-empty-action], [data-save-action]"))?.focus();
      }
    };
  }, []);

  const event = "next" in item;
  const place = event ? item.venue : item.address;
  const maps = event ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place + ", Boston area, MA")}` : placeMap(item);
  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby="listing-title" onCancel={close}
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className={styles.details}>
        <button type="button" className={styles.close} onClick={close} aria-label="Close details"><Icon name="close" size={21}/></button>
        <Artwork item={item} />
        <div>
          <span className={styles.kicker}>{event ? item.category : item.kind} · {event ? item.price : item.specialty}</span>
          <h2 id="listing-title">{titleOf(item)}</h2>
          {event && (
            <p className={styles.date}>
              <time dateTime={item.next}>{formatDay(item.next, true)}</time>
              {item.endDate && item.endDate > item.next && <> through {formatDay(item.endDate)}</>}
              <br/>{item.when}
            </p>
          )}
          <a className={styles.map} href={maps} target="_blank" rel="noopener noreferrer">
            <Icon name="pin" size={17} />{place}<Icon name="arrow" size={15} />
          </a>
          <p>{item.note}</p>
          <div className={styles.actions}>
            <a className={styles.primary} href={item.url} target="_blank" rel="noopener noreferrer">
              {event ? "Event website" : "photo" in item ? "Visit website" : "Store website"} <Icon name="arrow"/>
            </a>
            <button type="button" className={styles.secondary} onClick={toggle} aria-pressed={saved}>
              <Icon name="bookmark" filled={saved}/>{saved ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

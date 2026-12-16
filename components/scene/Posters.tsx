import { motion, useDragControls } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { CityEvent } from "@/lib/cityEvents";
import type { ThriftShop } from "@/lib/cityThrift";
import { scenePhoto, type LocalPlace } from "@/lib/sceneGuides";
import { formatDay } from "@/lib/sceneDates";
import styles from "./Scene.module.css";

export type Listing = (CityEvent & { next: string }) | ThriftShop | LocalPlace;
export const titleOf = (item: Listing) => "title" in item ? item.title : item.name;

// Each sheet has nine square illustrations, in reading order.
const artwork: Record<string, number> = {
  "emo-night-brooklyn": 0, "steriti-skating": 1,
  "sowa-vintage-market": 2, "harvard-square-holiday-fair": 3,
  "ica-free-thursday": 4, "first-night-fireworks": 6, "street-dogs": 7,
  "groovy-thrifty": 9, "vivant-vintage": 10, "second-street": 11, boomerangs: 12,
  "planet-records": 13, goodwill: 14, "raspberry-beret": 15, "buffalo-exchange": 11,
  "thrift-shop-of-boston": 12, "cambridge-antique-market": 12, covet: 16, "booksmith-cellar": 17,
  "wintery-songs": 18, gorillat: 19, "sowa-christmas-market": 20, "copley-movie-weekend": 21,
  winteractive: 22, "mad-max-and-friends": 23, "smore-in-the-parks": 24, "eras-collection": 25,
  "frog-pond-college-night": 26,
  "retrospect-vintage": 12, "great-eastern-trading": 15, "attic-cambridge": 16,
  "high-energy-vintage": 13, "blue-bandana-relics": 10,
  "forty-south-street": 10, "vintage-taste": 16, "sowa-vintage-stalls": 2,
};
const categoryArt = { Arts: 4, Outdoors: 3, Markets: 3, Nightlife: 7, Music: 7 };

export function Artwork({ item }: { item: Listing }) {
  if ("photo" in item) {
    return <span aria-hidden="true" className={styles.art}
      style={{ backgroundImage: `url("${scenePhoto(item.photo)}")`, backgroundSize: "cover", backgroundPosition: "center" }} />;
  }
  const cell = artwork[item.id] ?? ("category" in item ? categoryArt[item.category] : 5);
  return (
    <span className={styles.art} aria-hidden="true" data-sheet={["flyers", "thrift", "winter"][Math.floor(cell / 9)]}
      style={{ backgroundPosition: `${(cell % 3) * 50}% ${(Math.floor(cell / 3) % 3) * 50}%` }} />
  );
}

function Flyer({ item, onOpen, still }: { item: Listing; onOpen: (item: Listing) => void; still: boolean }) {
  const controls = useDragControls();
  const dragged = useRef(false);
  return (
    <div className={styles.slot}>
      <motion.button className={styles.flyer} type="button" aria-label={`Open ${titleOf(item)}`} aria-haspopup="dialog"
        drag={!still} dragListener={false} dragControls={controls} dragSnapToOrigin dragMomentum={false}
        onPointerDown={event => {
          dragged.current = false;
          // Touch gestures should always be able to scroll the guide.
          if (!still && event.pointerType === "mouse") controls.start(event);
        }}
        onDragStart={() => { dragged.current = true; }}
        whileDrag={{ scale: 1.1 }} whileHover={still ? undefined : { scale: 1.075 }}
        transition={{ type: "spring", stiffness: 340, damping: 23 }}
        onClick={event => { if (!dragged.current || event.detail === 0) onOpen(item); }}>
        <Artwork item={item} />
      </motion.button>
    </div>
  );
}

const highlights = [
  "emo-night-brooklyn", "steriti-skating", "harvard-square-holiday-fair", "garment-district",
  "sowa-vintage-market", "ica-free-thursday", "planet-records", "first-night-fireworks",
];

type HighlightsProps = { items: Listing[]; onOpen: (item: Listing) => void; still: boolean };

export function PosterWall({ items, onOpen, still }: HighlightsProps) {
  // When a one-off show ends, give its place to a different current listing.
  const featured = highlights.map(id => items.find(item => item.id === id));
  const others = items.filter(item => !featured.includes(item));
  return featured.map((pick, index) => {
    const item = pick ?? others.shift();
    return item && <Flyer key={index} item={item} onOpen={onOpen} still={still} />;
  });
}

const headlines = ["live shows.", "local picks.", "thrift finds.", "art nights.", "late bites.", "free events."];
export function Headline({ still }: { still: boolean }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (still) return;
    const timer = setInterval(() => setIndex(i => (i + 1) % headlines.length), 3600);
    return () => clearInterval(timer);
  }, [still]);
  return (
    <h1 aria-label="The Scene — Boston events, local picks and thrift stores">
      Boston’s <span key={index}>{headlines[index]}</span>
    </h1>
  );
}

export function Ticker({ items, onOpen, still }: HighlightsProps) {
  const picks = items.slice(0, 9);
  return (
    <div className={styles.ticker} data-still={still} role="group" aria-label="Featured listings"
      onBlur={event => {
        if (!still && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.scrollLeft = 0;
      }}>
      <div className={styles.track}>
        {[0, 1].map(copy => (
          <div className={styles.strip} key={copy} aria-hidden={copy === 1}>
            {picks.map(item => (
              <button type="button" key={item.id} tabIndex={copy === 1 ? -1 : 0} aria-haspopup="dialog"
                onFocus={event => {
                  if (event.currentTarget.matches(":focus-visible")) {
                    event.currentTarget.scrollIntoView?.({ block: "nearest", inline: "nearest" });
                  }
                }}
                onClick={() => onOpen(item)}>
                <Artwork item={item} />
                {titleOf(item)}
                <span>{"next" in item ? formatDay(item.next) : item.kind}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

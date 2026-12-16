import Image from "next/image";
import { ogCategories } from "@/lib/bostonOGs";
import { localGuides, placeMap, scenePhoto, walkingRoute, type LocalGuide } from "@/lib/sceneGuides";
import { thriftShops } from "@/lib/cityThrift";
import { Icon } from "../gallery/Artwork";
import FilterSelect from "../gallery/FilterSelect";
import styles from "./Scene.module.css";

const licenses: Record<string, string> = {
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

const symbols: Record<string, React.ReactNode> = {
  pizza: <><path d="M3 6Q12-1 21 6l-9 16zM5 9q7-5 14 0"/><circle cx="10" cy="11" r="1.2"/><circle cx="13.5" cy="15" r="1.2"/></>,
  seafood: <><path d="M6 12C10 4 18 5 22 12c-4 7-12 8-16 0zM6 12l-4-4v8zM15 7q-3 5 0 10"/><circle cx="17.5" cy="11" r=".55"/></>,
  diners: <path d="M3 9h14v4a7 7 0 0 1-14 0zM17 10h2a3 3 0 0 1 0 6h-2M2 21h19M7 2q-2 2 0 4m5-4q-2 2 0 4"/>,
  bakeries: <path d="M7 14c-6 1-7 5-3 7 3-4 5-3 8-3s5-1 8 3c4-2 3-6-3-7M4 15C2 10 5 7 7 7m10 0c2 0 5 3 3 8M9.5 18 7 7c0-5 10-5 10 0l-2.5 11"/>,
  "live-music": <><path d="M9 17V5l12-3v12M9 9l12-3"/><ellipse cx="5.5" cy="18" rx="3.5" ry="3"/><ellipse cx="17.5" cy="15" rx="3.5" ry="3"/></>,
  "books-records": <><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="3"/><path d="M5.5 12A6.5 6.5 0 0 1 12 5.5m6.5 6.5a6.5 6.5 0 0 1-6.5 6.5"/></>,
};

function groupedOptions(items: LocalGuide[]) {
  return [...new Set(items.map(item => item.group))].map(label => ({
    label,
    options: items.filter(item => item.group === label).map(item => ({
      value: item.id, label: item.label,
      icon: symbols[item.id] && (
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{symbols[item.id]}</svg>
      ),
    })),
  }));
}

const guides = groupedOptions(localGuides);
const categories = groupedOptions(ogCategories);

export function GuidePicker({ guide, category, choose }: {
  guide?: LocalGuide; category?: LocalGuide; choose: (guide: LocalGuide, category?: LocalGuide) => void;
}) {
  return (
    <div className={styles.guides} role="group" aria-label="Local guides">
      <FilterSelect label="Choose a local guide" appearance="paper" value={guide?.id ?? ""} groups={guides}
        display={<><Icon name="map" size={19}/>{guide?.label ?? "Browse guides"}</>}
        onChange={id => choose(localGuides.find(item => item.id === id)!)} />
      {guide && category && <FilterSelect label="Choose a Boston OGs category" appearance="paper"
        value={category.id} groups={categories} onChange={id => choose(guide, ogCategories.find(item => item.id === id))} />}
    </div>
  );
}

export default function LocalPicks({ guide, saved, toggle, browseVintage }: {
  guide: LocalGuide;
  saved: string[];
  toggle: (id: string) => void;
  browseVintage: () => void;
}) {
  const og = ogCategories.includes(guide);
  return (
    <article className={styles.spread} aria-label={og ? "Boston OGs" : guide.label}>
      <div className={styles.story}>
        <div className={styles.photo}>
          <Image src={scenePhoto(guide.photo)} alt={guide.alt} fill loading="eager"
            sizes="(max-width: 760px) 92vw, (max-width: 1220px) 42vw, 475px"
            style={{ objectPosition: guide.position }} />
          {!og && <span aria-hidden="true">{String(localGuides.indexOf(guide) + 1).padStart(2, "0")} / {String(localGuides.length).padStart(2, "0")}</span>}
        </div>
        <h2>{guide.title}</h2>
        <p>{guide.intro}</p>
        {guide.id === "freedom-trail" ? (
          <a className={styles.route} href="https://www.thefreedomtrail.org/visit/maps" target="_blank" rel="noopener noreferrer">
            <Icon name="map" /> Official Freedom Trail map <Icon name="arrow" />
          </a>
        ) : guide.id === "vintage-shops" ? (
          <button className={styles.route} onClick={browseVintage}>
            <Icon name="value" /> All {thriftShops.filter(item => item.kind === "Vintage").length} vintage shops <Icon name="right" />
          </button>
        ) : !og && (
          <a className={styles.route} href={walkingRoute(guide.stops)} target="_blank" rel="noopener noreferrer">
            <Icon name="map" /> Walking directions <Icon name="arrow" />
          </a>
        )}
        <a href={guide.reading.url} className={styles.reading} target="_blank" rel="noopener noreferrer">
          {guide.reading.label} <Icon name="arrow" size={15} />
        </a>
      </div>
      <ol className={styles.stops} aria-label={og ? guide.label : undefined} aria-live={og ? "polite" : undefined} data-ogs={og}>
        {guide.stops.map((stop, i) => {
          const marked = saved.includes(stop.id);
          return (
            <li key={stop.id}>
              <span className={styles.number} aria-hidden="true">{i + 1}</span>
              <div>
                <h3>
                  <a href={stop.url} target="_blank" rel="noopener noreferrer">
                    {stop.name} <Icon name="arrow" size={18} />
                  </a>
                </h3>
                <p>{stop.note}</p>
                <a className={styles.address} href={placeMap(stop)} target="_blank" rel="noopener noreferrer">
                  <Icon name="pin" size={16} /> {stop.address}
                </a>
              </div>
              <button className={styles.bookmark} aria-label={`${marked ? "Unsave" : "Save"} ${stop.name}`}
                aria-pressed={marked} onClick={() => toggle(stop.id)}>
                <Icon name="bookmark" size={21} filled={marked} />
              </button>
            </li>
          );
        })}
      </ol>
    </article>
  );
}

export function LocalPhotoCredits() {
  return (
    <details className={styles.credits}>
      <summary>Local photography</summary>
      <p>Photos from Wikimedia Commons and Unsplash, resized and cropped for display. The vintage clothing photo is illustrative.</p>
      {[...localGuides, ...ogCategories.filter(item => !localGuides.some(guide => guide.photo === item.photo))].map(({ credit, label }) =>
        <p key={label}><a href={credit.source}>{label}</a> by {credit.author} · <a href={credit.licenseUrl ?? licenses[credit.license]}>{credit.license}</a></p>
      )}
    </details>
  );
}

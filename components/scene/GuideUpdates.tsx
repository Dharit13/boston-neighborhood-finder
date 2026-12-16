import { use, useEffect, useRef, useState } from "react";
import type { LocalSources, sourceUrls } from "@/lib/localSources";
import { searchable, type LocalGuide } from "@/lib/sceneGuides";
import { getLegacyCategory } from "@/lib/legacyCategories";
import { formatDay } from "@/lib/sceneDates";
import { Icon } from "../gallery/Artwork";
import styles from "./Scene.module.css";

export type GuideFeed = { sources: Promise<LocalSources>; links: typeof sourceUrls };
type Source = keyof LocalSources;
const publications = {
  legacy: "City of Boston",
  films: "Coolidge After Midnite",
  trail: "Freedom Trail Foundation",
  markets: "Brighton Bazaar",
  brattle: "The Brattle",
};
const sourceByGuide: Record<string, Source> = {
  "coolidge-corner": "films", "freedom-trail": "trail", "vintage-shops": "markets", "harvard-square": "brattle",
};
const topics = {
  legacy: "Legacy businesses", films: "After Midnite films", trail: "Sites in trail order",
  markets: "Upcoming markets", brattle: "Brattle screenings",
};

const pageSize = 6;

function entries(data: LocalSources, links: GuideFeed["links"]) {
  return {
    legacy: data.legacy.map(({ name, year, neighborhood }) => {
      const category = getLegacyCategory(name);
      return {
        name, detail: [category, neighborhood, year].filter(Boolean).join(" · "), neighborhood, category,
        url: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${name}, ${neighborhood}, Boston, MA`),
      };
    }),
    films: data.films.map(({ name, date, url }) => ({ name, detail: formatDay(date), url })),
    markets: data.markets.map(({ name, date, time, location }) => ({
      name, detail: `${formatDay(date)} · ${time} · ${location}`, url: links.markets,
    })),
    brattle: data.brattle.map(({ name, date, time, url }) => ({ name, detail: `${formatDay(date)} · ${time}`, url })),
    trail: data.trail.map(({ name, url }, i) => ({ name, detail: `Stop ${i + 1}`, url })),
  };
}

export default function GuideUpdates({ feed, guide, query, clearEmptySearch }: {
  feed: GuideFeed; guide: LocalGuide; query: string; clearEmptySearch?: () => void;
}) {
  const { links, sources } = feed;
  const rows = entries(use(sources), links);
  const [expanded, setExpanded] = useState(false);
  const [area, setArea] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(0);
  const categorySelect = useRef<HTMLSelectElement>(null);
  const firstRow = useRef<HTMLAnchorElement>(null);
  const paging = useRef(false);
  function goToPage(next: number) {
    paging.current = true;
    setPage(next);
  }
  useEffect(() => {
    if (!paging.current) return;
    paging.current = false;
    firstRow.current?.focus();
  }, [page]);
  const source = sourceByGuide[guide.id] ?? "legacy";
  const areaName = guide.legacyArea || area;
  const legacyFilters = !query && source === "legacy" && !guide.legacyArea;
  const terms = searchable(query).split(/\s+/);
  const matches = query
    ? (Object.keys(rows) as Source[]).flatMap(key => rows[key]
      .filter(row => {
        const words = searchable([row.name, row.detail, publications[key], topics[key]].join(" "));
        return terms.every(term => words.includes(term));
      })
      .map(row => ({ ...row, detail: row.detail + " · " + publications[key] })))
    : source === "legacy" ? rows.legacy.filter(row =>
      (!areaName || row.neighborhood === areaName) && (!category || row.category === category)) : rows[source];
  if (query && !matches.length) return clearEmptySearch ? (
    <div className={styles.empty}>
      <h2>No matches found</h2>
      <button className={styles.primary} onClick={clearEmptySearch}>Clear filters</button>
    </div>
  ) : null;
  if (!matches.length && !(legacyFilters && rows.legacy.length)) return (
    <a className={styles.reading} href={links[source]} target="_blank" rel="noopener noreferrer">
      Check {publications[source]} for current listings <Icon name="arrow" size={16} />
    </a>
  );
  const title = query ? "From local sources" : topics[source];
  const show = expanded || !!query;
  const start = page * pageSize < matches.length ? page * pageSize : 0;
  const preview = matches[0];
  return (
    <aside className={styles.bulletin} aria-label={title}>
      {!query && <button className={styles.reveal} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        <Icon name={source === "legacy" ? "trophy" : source === "trail" ? "map" : "ticket"} size={20} />
        <strong>{title} <span>{matches.length}</span></strong>
        <span className={styles.teaser}>{!preview ? "No matches" : source === "trail" ?
          `${preview.name} to ${matches[matches.length - 1].name}` : `${preview.name} · ${preview.detail}`}</span>
        {!expanded && <span className={styles.byline}>{publications[source]}</span>}
        <span className={styles.more}>{expanded ? "Close" : "See all"}</span><Icon name="down" size={17} />
      </button>}
      {show && <div className={styles.feedBody}>
        <div className={styles.feedTools}>
          {query ? <strong>{title} · {matches.length}</strong> :
            <a href={links[source]} target="_blank" rel="noopener noreferrer">
              {publications[source]} <Icon name="arrow" size={16} />
            </a>}
          {legacyFilters && <div className={styles.awardFilters}>
            <select ref={categorySelect} aria-label="Legacy business category" value={category} onChange={e => { setCategory(e.target.value); setPage(0); }}>
              <option value="">All categories</option>
              {[...new Set(rows.legacy.flatMap(item => item.category ? [item.category] : []))].sort().map(name => <option key={name}>{name}</option>)}
            </select>
            <select aria-label="Legacy business neighborhood" value={area} onChange={e => { setArea(e.target.value); setPage(0); }}>
              <option value="">All neighborhoods</option>
              {[...new Set(rows.legacy.map(item => item.neighborhood))].sort().map(name => <option key={name}>{name}</option>)}
            </select>
          </div>}
        </div>
        {!matches.length && <p role="status" className={styles.noAwards}>
          No award winners match both filters.{" "}
          <button onClick={() => { setCategory(""); setArea(""); setPage(0); categorySelect.current?.focus(); }}>Show all businesses</button>
        </p>}
        <div className={styles.sourceRows}>
          {matches.slice(start, start + pageSize).map((row, i) =>
            <a ref={i === 0 ? firstRow : undefined} href={row.url} target="_blank" rel="noopener noreferrer" key={row.url + i}>
              <strong>{row.name}</strong><span>{row.detail}</span><Icon name="arrow" size={17} />
            </a>)}
        </div>
        {matches.length > pageSize && <div className={styles.feedPages}>
          <button aria-label="Previous listings" disabled={!start} onClick={() => goToPage(start / pageSize - 1)}><Icon name="left" /></button>
          <span role="status">{start + 1}–{Math.min(start + pageSize, matches.length)} of {matches.length}</span>
          <button aria-label="Next listings" disabled={start + pageSize >= matches.length} onClick={() => goToPage(start / pageSize + 1)}><Icon name="right" /></button>
        </div>}
      </div>}
    </aside>
  );
}

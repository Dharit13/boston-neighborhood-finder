"use client";

import { toggleItem, useSavedIds } from "@/components/saved/collection";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/gallery/Artwork";
import FilterSelect from "@/components/gallery/FilterSelect";
import { useGuideHash } from "@/components/guide/useGuideHash";
import { useRemovalFocus } from "@/components/guide/useRemovalFocus";
import type { CityHallEvent, cityHallSources } from "@/lib/cityHallEvents";
import { whereCategories, type WhereCategory } from "@/lib/whereCategories";
import { wherePlaces, type WherePlace } from "@/lib/wherePlaces";
import { placePhotos } from "./photos";
import CategoryIcon from "./CategoryIcon";
import s from "./Where.module.css";

const groups = [...new Set(whereCategories.map(item => item.group))];
const categoryGroups = groups.map(label => ({
  label, options: whereCategories.filter(item => item.group === label)
    .map(item => ({ value: item.id, label: item.label, icon: <CategoryIcon id={item.id} /> })),
}));
const normalize = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
  .replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const directions = (address: string) => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address);
const eventDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const eventKey = (event: CityHallEvent) => [event.name, event.date, event.url, event.time].join("|");
// Keep broad resource keywords such as "brunch" and "free" off individual listings.
const aliases: Partial<Record<WhereCategory, string>> = {
  views: "skyline sights", shopping: "shops stores", "run-clubs": "running clubs",
  coffee: "cafes coffeehouses", restaurants: "dining", steakhouses: "steak houses stake houses",
  "ice-cream": "icecream shops dessert", nightclubs: "night clubs nightlife", concerts: "concerts live music",
  arcades: "video games",
};
const categoryText = (id: WhereCategory) => whereCategories.find(c => c.id === id)!.label + " " + (aliases[id] ?? "");
const lookup = new Map(wherePlaces.map(item => [item.id, normalize([
  item.name, item.area, item.bestFor, item.tip, item.address,
  item.id === "reflecting-pool" ? "reflection pool" : "",
  ...[item.category, ...(item.also ?? [])].map(categoryText),
].join(" "))]));

function Bookmark({ name, active, toggle }: { name: string; active: boolean; toggle: () => void }) {
  return <button data-save-action className={s.bookmark} aria-label={(active ? "Unsave " : "Save ") + name} aria-pressed={active} onClick={toggle}>
    <Icon name="bookmark" size={21} filled={active} />
  </button>;
}

function Place({ entry, saved, toggle, secondary }: {
  entry: WherePlace; saved: boolean; toggle: () => void; secondary: boolean;
}) {
  const games = secondary && entry.also?.includes("arcades") && entry.source;
  return (
    <article className={s.entry}>
      <div className={s.location}>
        <span>{entry.area}</span>
        <h3><a href={entry.url} target="_blank" rel="noreferrer">{entry.name}</a></h3>
        {entry.address && <a className={s.address} href={directions(entry.address)} target="_blank" rel="noreferrer">
          <Icon name="pin" size={16} /> {entry.address.replace(/, MA$/, "")}
        </a>}
      </div>
      <div className={s.tip}>
        <strong>{entry.bestFor}</strong>
        <p>{entry.tip}</p>
        <div className={s.actions}>
          <a href={games || entry.url} target="_blank" rel="noreferrer">{games ? "Arcade games" : entry.action ?? "Visit website"} <Icon name="arrow" size={16} /></a>
          {entry.address && <a href={directions(entry.address)} target="_blank" rel="noreferrer">Directions <Icon name="arrow" size={16} /></a>}
          {entry.source && !games && <a href={entry.source} target="_blank" rel="noreferrer">Source <Icon name="arrow" size={15} /></a>}
        </div>
      </div>
      <Bookmark name={entry.name} active={saved} toggle={toggle} />
    </article>
  );
}

function CityEvent({ entry, today, saved, toggle }: {
  entry: CityHallEvent; today: string; saved: boolean; toggle: () => void;
}) {
  const start = eventDate.format(new Date(entry.date));
  const end = entry.endDate && eventDate.format(new Date(entry.endDate));
  return (
    <article className={s.entry}>
      <div className={s.when}>
        <strong>{end ? (entry.date <= today ? "Through " + end : start + " – " + end) : start}</strong>
        {entry.time && <span>{entry.time}</span>}
      </div>
      <div className={s.event}>
        <h3><a href={entry.url} target="_blank" rel="noreferrer">{entry.name} <Icon name="arrow" /></a></h3>
        <p>{entry.venue}</p>
      </div>
      <Bookmark name={entry.name} active={saved} toggle={toggle} />
    </article>
  );
}

export default function WhereToGo({ events, sources, today }: {
  events: Promise<CityHallEvent[]>; sources: typeof cityHallSources; today: string;
}) {
  const hash = useGuideHash();
  const selectedPlace = wherePlaces.find(place => "place-" + place.id === hash);
  const category = whereCategories.find(c => c.id === (selectedPlace?.category ?? hash)) ?? whereCategories[0];
  const [query, setQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const saved = useSavedIds("where");
  const [listings, setListings] = useState<CityHallEvent[]>();
  const heading = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLElement>(null);
  const rememberRemoval = useRemovalFocus(list, saved);
  useEffect(() => {
    // Back and Forward change the category without clicking a category control.
    function showCategory() {
      const slug = window.location.hash.slice(1);
      const selected = wherePlaces.find(place => "place-" + place.id === slug);
      setQuery(selected?.name ?? "");
      setSavedOnly(false);
    }
    showCategory();
    window.addEventListener("hashchange", showCategory);
    return () => window.removeEventListener("hashchange", showCategory);
  }, []);
  useEffect(() => {
    let active = true;
    events.then(data => { if (active) setListings(data); }, () => { if (active) setListings([]); });
    return () => { active = false; };
  }, [events]);

  function toggle(id: string, index: number) {
    if (savedOnly) rememberRemoval(index);
    toggleItem({ id: "where:" + id });
  }

  function reset() {
    setQuery("");
    setSavedOnly(false);
    if (heading.current && window.scrollY > 0) {
      heading.current.scrollIntoView({ block: "start" });
    }
  }

  const photo = placePhotos[category.id];
  const words = normalize(query).split(" ").filter(Boolean);
  const searching = words.length > 0;
  const browsing = !searching && !savedOnly;
  const inCityHall = browsing && category.id === "city-hall";
  const live = listings ?? [];
  const count = wherePlaces.filter(place => saved.includes(place.id)).length + live.filter(event => saved.includes(eventKey(event))).length;
  const matches = (text: string) => words.every(word => text.includes(word));
  const exactPlace = selectedPlace && query === selectedPlace.name && !savedOnly;
  const places = exactPlace ? [selectedPlace] : browsing ? [
    ...wherePlaces.filter(place => place.category === category.id),
    ...wherePlaces.filter(place => place.also?.some(id => id === category.id)),
  ] : wherePlaces.filter(place => (!savedOnly || saved.includes(place.id)) && matches(lookup.get(place.id)!));
  const results = inCityHall ? live : browsing || exactPlace ? [] : live.filter(event =>
    (!savedOnly || saved.includes(eventKey(event))) &&
    matches(normalize([event.name, event.venue, event.date, categoryText("city-hall")].join(" "))));
  const total = results.length + places.length;
  const countLabel = inCityHall ? "event" : category.id === "run-clubs" ? "club" : "place";

  return (
    <>
      <div ref={heading} className={s.toolbar}>
        <h1>Where to go</h1>
        <label className={s.search}>
          <Icon name="search" size={22} />
          <input ref={search} type="search" aria-label="Search places and events" placeholder={savedOnly ? "Search saved picks" : "Search places, dishes or areas"}
            value={query} onChange={e => setQuery(e.target.value)} />
          {query && <button aria-label="Clear search" onClick={() => { setQuery(""); search.current?.focus(); }}><Icon name="close" /></button>}
        </label>
        <button className={s.saved} aria-pressed={savedOnly} onClick={() => { setSavedOnly(!savedOnly); setQuery(""); }}>
          <Icon name="bookmark" filled={savedOnly} /> Saved {count > 0 && count}
        </button>
      </div>
      <div className={s.layout}>
        <nav className={s.categories} aria-label="Where to go categories">
          {groups.map(group => (
            <div key={group}>
              <p>{group}</p>
              {whereCategories.filter(item => item.group === group).map(item => (
                <a key={item.id} href={"#" + item.id} aria-current={browsing && category === item ? "location" : undefined}
                  onClick={reset}>
                  <CategoryIcon id={item.id} /> {item.label}
                </a>
              ))}
            </div>
          ))}
        </nav>
        <div className={s.mobile}>
          <FilterSelect label="Choose a category" appearance="paper" groups={categoryGroups} value={browsing ? category.id : ""}
            display={browsing ? category.label : "Browse all categories"} onChange={id => { reset(); window.location.hash = id; }} />
        </div>
        <section ref={list} className={s.list} aria-labelledby="places-title">
          {browsing ? (
            <header className={s.cover} key={category.id} data-group={category.group}>
              <div className={s.postcard}>
                <Image src={"/images/where/" + category.id + ".webp"} alt={photo.alt} fill loading="eager"
                  style={{ objectPosition: photo.position }} sizes="(max-width: 560px) 27vw, (max-width: 820px) 44vw, (max-width: 1550px) 33vw, 510px" />
              </div>
              <div className={s.coverText}>
                {total > 0 && <span className={s.tally}>
                  <CategoryIcon id={category.id} />
                  {total} {countLabel}{total === 1 ? "" : "s"}
                </span>}
                <h2 id="places-title">{category.label}</h2>
              </div>
              <p>{category.detail}</p>
            </header>
          ) : (
            <div className={s.resultTitle}>
              <h2 id="places-title">{savedOnly ? "Saved picks" : "Search results"}</h2>
              <span role="status">{total} {total === 1 ? "match" : "matches"}</span>
              <button data-empty-action onClick={() => { reset(); search.current?.focus({ preventScroll: true }); }}>Back to {category.label} <Icon name="right" size={18} /></button>
            </div>
          )}
          {inCityHall && <div className={s.hall}>
            <p>Gallery admission is free. Visit Monday through Friday, 9 AM to 5 PM. Times are local to Boston.</p>
            <div className={s.actions}>
              <a href={directions("1 City Hall Square, Boston, MA")} target="_blank" rel="noreferrer">1 City Hall Square <Icon name="pin" size={16} /></a>
              <a href={sources.downtown} target="_blank" rel="noreferrer">City calendar <Icon name="arrow" size={16} /></a>
              <a href={sources.plaza} target="_blank" rel="noreferrer">Plaza events <Icon name="arrow" size={16} /></a>
              <a href={sources.galleries} target="_blank" rel="noreferrer">Gallery hours <Icon name="arrow" size={16} /></a>
            </div>
          </div>}
          {results.map((event, index) => <CityEvent key={eventKey(event)} entry={event} today={today}
            saved={saved.includes(eventKey(event))} toggle={() => toggle(eventKey(event), index)} />)}
          {places.map((place, index) => <Place key={place.id} entry={place} saved={saved.includes(place.id)}
            secondary={browsing && category.id !== place.category} toggle={() => toggle(place.id, results.length + index)} />)}
          {!total && <div className={s.empty} role="status">
            {!listings ? "Checking the City Hall calendar…" : inCityHall ?
              "No current listings to show. Check the city calendar above for updates." : searching ?
              "No matches. Try a different place, neighborhood or activity." :
              "Use the bookmark beside a place or event to save it here."}
          </div>}
          <div className={s.related}>
            <Link href="/scene#boston-ogs">Boston OGs <Icon name="right" /></Link>
            <Link href="/food-halls">Food halls <Icon name="right" /></Link>
            <Link href="/guide#passes">Free tickets <Icon name="right" /></Link>
          </div>
        </section>
      </div>
    </>
  );
}

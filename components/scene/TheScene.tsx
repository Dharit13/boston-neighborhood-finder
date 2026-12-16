"use client";

import { toggleItem, useSavedIds } from "@/components/saved/collection";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { cityEvents } from "@/lib/cityEvents";
import { ogCategories } from "@/lib/bostonOGs";
import { thriftShops } from "@/lib/cityThrift";
import { localGuides, searchable, type LocalGuide, type LocalPlace } from "@/lib/sceneGuides";
import { formatDay, upcoming } from "@/lib/sceneDates";
import { Icon } from "../gallery/Artwork";
import SiteHeader from "../SiteHeader";
import FilterSelect from "../gallery/FilterSelect";
import { useRemovalFocus } from "../guide/useRemovalFocus";
import GuideUpdates, { type GuideFeed } from "./GuideUpdates";
import { Artwork, Headline, PosterWall, Ticker, titleOf, type Listing } from "./Posters";
import { ListingDialog } from "./ListingDialog";
import LocalPicks, { GuidePicker, LocalPhotoCredits } from "./LocalPicks";
import styles from "./Scene.module.css";

const views = ["Events", "Local picks", "Thrift stores"] as const;
// A stop on a neighborhood walk can also be one of the Boston OGs.
const guideStops = [...new Map(localGuides.flatMap(guide => guide.stops.map(stop => [stop.id, stop] as const))).values()];
const localPlaces = guideStops.filter((item): item is LocalPlace => "photo" in item);
const guideLabels = new Map<string, string>();
for (const guide of [...localGuides, ...ogCategories]) {
  for (const stop of guide.stops) {
    guideLabels.set(stop.id, [guideLabels.get(stop.id), guide.label].filter(Boolean).join(" "));
  }
}
const localIndex = [...guideStops, ...thriftShops.filter(item => item.kind === "Vintage" && !guideLabels.has(item.id))];
type View = typeof views[number] | "Saved";
const categories = ["All", "Music", "Arts", "Markets", "Nightlife", "Outdoors"];
const eventTypes = categories.map(value => ({ value, label: value === "All" ? "All events" : value }));
const kinds = ["All", "Thrift", "Vintage", "Resale"];

const motionPreference = () => window.matchMedia?.("(prefers-reduced-motion: reduce)");
function trackMotion(change: () => void) {
  const media = motionPreference();
  media?.addEventListener("change", change);
  return () => media?.removeEventListener("change", change);
}

export default function TheScene({ today, explore, feed }: { today: string; explore: string; feed?: GuideFeed }) {
  const [view, setView] = useState<View>("Events");
  const [guide, setGuide] = useState(localGuides[0]);
  const [ogCategory, setOGCategory] = useState(ogCategories[0]);
  const [filter, setFilter] = useState("All");
  const [free, setFree] = useState(false);
  const [weekend, setWeekend] = useState(false);
  const [query, setQuery] = useState("");
  const saved = useSavedIds("scene");
  const [selection, setSelection] = useState<Listing | null>(null);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(trackMotion, () => motionPreference()?.matches ?? false, () => true);
  const still = paused || reducedMotion;
  const directory = useRef<HTMLElement>(null);
  const rememberRemoval = useRemovalFocus(directory, saved);
  const search = useRef<HTMLInputElement>(null);
  const all = useMemo(() => [...upcoming(cityEvents, today), ...thriftShops, ...localPlaces], [today]);

  useEffect(() => {
    function readGuide() {
      const [guideId, categoryId] = window.location.hash.slice(1).split("/");
      const listing = all.find(item => "pick-" + item.id === guideId);
      if (listing) { setSelection(listing); return; }
      const match = localGuides.find(item => item.id === guideId);
      if (!match) return;
      setGuide(match);
      setOGCategory(ogCategories.find(item => item.id === categoryId) ?? ogCategories[0]);
      setView("Local picks");
      setQuery("");
      setFilter("All");
      directory.current?.scrollIntoView?.({ block: "start" });
    }
    readGuide();
    window.addEventListener("hashchange", readGuide);
    return () => window.removeEventListener("hashchange", readGuide);
  }, [all]);


  function toggle(id: string) {
    toggleItem({ id: "scene:" + id });
  }

  function chooseGuide(next: LocalGuide, category = next === guide ? ogCategory : ogCategories[0]) {
    setGuide(next);
    setOGCategory(category);
    setQuery("");
    const suffix = next.id === "boston-ogs" && category !== ogCategories[0] ? "/" + category.id : "";
    window.history.replaceState(null, "", "#" + next.id + suffix);
  }

  function browse(next: View, jump = false, category = "All") {
    setView(next);
    setQuery("");
    setFilter(category);
    if (next === "Local picks") chooseGuide(guide, ogCategory);
    else if (localGuides.some(item => "#" + item.id === window.location.hash.split("/")[0])) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    setFree(false);
    setWeekend(false);
    if (jump) {
      directory.current?.focus({ preventScroll: true });
      directory.current?.scrollIntoView?.({ behavior: still ? "instant" : "smooth" });
    }
  }

  const events = view === "Events";
  const local = view === "Local picks";
  const reading = local && !query.trim();
  const ogs = reading && guide.id === "boston-ogs";
  const noEvents = events && !all.some(item => "next" in item);
  const terms = searchable(query.trim()).split(/\s+/);
  const matches = (events ? upcoming(cityEvents, today, weekend) :
    view === "Saved" ? all.filter(item => saved.includes(item.id)) : local ? localIndex : thriftShops)
    .filter(item => {
      const event = "next" in item;
      if (filter !== "All" && (event ? item.category : item.kind) !== filter) return false;
      if (event && free && !item.free) return false;
      const description = event ? [item.venue, item.category] : [item.specialty, item.address, item.kind];
      const words = searchable([titleOf(item), ...description, item.note, guideLabels.get(item.id),
        !event && item.kind === "Vintage" ? "Vintage shops" : ""].join(" "));
      return terms.every(term => words.includes(term));
    });

  return (
    <div className={styles.page} id="scene" data-still={still}>
      <SiteHeader pathname="/scene" explore={explore}>
        <button className={styles.saved} aria-pressed={view === "Saved"} onClick={() => browse("Saved", true)}>
          <Icon name="bookmark" filled={saved.length > 0} size={17}/>Saved <span>{saved.length}</span>
        </button>
      </SiteHeader>
      <main>
        <section className={styles.hero} aria-label="Featured picks"
          onPointerMove={e => {
            if (e.pointerType !== "mouse" || still) return;
            const box = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--dx", (e.clientX - box.left) / box.width - .5 + "");
            e.currentTarget.style.setProperty("--dy", (e.clientY - box.top) / box.height - .5 + "");
          }}
          onPointerLeave={e => {
            e.currentTarget.style.removeProperty("--dx");
            e.currentTarget.style.removeProperty("--dy");
          }}>
          <PosterWall items={all} onOpen={setSelection} still={still}/>
          <div className={styles.intro}>
            <div className={styles.wordmark}>
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="5" aria-hidden="true">
                <path d="M16 0v32M0 16h32M4.7 4.7l22.6 22.6m0-22.6L4.7 27.3"/>
              </svg>
              The Scene
            </div>
            <Headline still={still} />
            <p>Gigs, vintage shops and local favorites<br/> across Greater Boston.</p>
            <div className={styles.actions}>
              <button className={styles.primary} onClick={() => browse("Events", true)}>Events <Icon name="south"/></button>
              <button className={styles.localButton} onClick={() => browse("Local picks", true)}><Icon name="pin"/>Local picks</button>
              <button className={styles.secondary} onClick={() => browse("Thrift stores", true)}><Icon name="value"/>Thrift stores</button>
            </div>
          </div>
          {!reducedMotion && <button className={styles.pause} onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play animations" : "Pause animations"}>
            <svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor" aria-hidden="true">
              <path d={paused ? "M5 2v16l13-8z" : "M4 3h4v14H4zm8 0h4v14h-4z"}/>
            </svg>
          </button>}
        </section>
        <Ticker items={all} onOpen={setSelection} still={still} />
        <section className={styles.directory} ref={directory} tabIndex={-1} aria-label="Citywide listings">
          <div className={styles.toolbar}>
            <div role="group" aria-label="Browse listings" className={styles.views}>
              {views.map(label => <button key={label} aria-pressed={label === view} onClick={() => browse(label)}>
                {label}
              </button>)}
            </div>
            <label className={styles.search}>
              <Icon name="search" size={19}/>
              <input ref={search} type="search" placeholder={events ? "Find a show or venue" : view === "Saved" ? "Search saved picks" : local ? "Find a place or tip" : "Find a shop or item"}
                aria-label={`Search ${view.toLowerCase()}`} value={query} onChange={e => setQuery(e.target.value)} />
            </label>
          </div>
          {local ? (
            <GuidePicker guide={reading ? guide : undefined} category={ogs ? ogCategory : undefined} choose={chooseGuide} />
          ) : view !== "Saved" && (
            <div className={styles.filters} role="group" aria-label="Filter listings">
              <div className={events ? styles.eventTypes : styles.shopTypes} role="group" aria-label={events ? "Event type" : "Shop type"}>
                {(events ? categories : kinds).map(label =>
                  <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>)}
              </div>
              {events && <>
                <FilterSelect label="Event type" appearance="paper" options={eventTypes} value={filter} onChange={setFilter} />
                <button aria-pressed={weekend} onClick={() => setWeekend(!weekend)}>This weekend</button>
                <button aria-pressed={free} onClick={() => setFree(!free)}>Free</button>
              </>}
            </div>
          )}
          {reading && <LocalPicks guide={ogs ? ogCategory : guide} saved={saved} toggle={toggle}
            browseVintage={() => browse("Thrift stores", true, "Vintage")} />}
          {local && feed && <Suspense fallback={<p className={styles.loading}>Checking local listings…</p>}>
            <GuideUpdates key={guide.id + ":" + query.trim()} feed={feed} guide={guide} query={query.trim()}
              clearEmptySearch={!matches.length ? () => { browse(view); search.current?.focus(); } : undefined} />
          </Suspense>}
          {!reading && !(local && feed && !matches.length) && <>
            <p className={styles.count} role="status">{matches.length} {local ? (matches.length === 1 ? "guide stop" : "guide stops") : (matches.length === 1 ? "pick" : "picks")}
              {view === "Saved" ? " saved on this device" : events ? " · Boston local time" : " · Greater Boston"}</p>
            <ul>
              {matches.map((item, index) => {
                const event = "next" in item;
                const name = titleOf(item);
                const marked = saved.includes(item.id);
                return (
                  <li className={styles.row} key={item.id}>
                    <button className={styles.listing} data-shop={!event} onClick={() => setSelection(item)} aria-haspopup="dialog">
                      <Artwork item={item} />
                      <span className={styles.summary}>
                        <span className={styles.meta}>
                          {event && <time dateTime={item.next}>{formatDay(item.next)}</time>}
                          {event ? item.when : item.kind}
                        </span>
                        <strong>{name}</strong>
                        <span className={styles.place}>{event ? item.venue : item.address}</span>
                      </span>
                      <span className={styles.tag}>{event ? item.category : item.kind}</span>
                      <span className={styles.cost} data-free={event && item.free}>{event ? item.price : item.specialty}</span>
                      <Icon name="arrow" size={23}/>
                    </button>
                    <button data-save-action className={styles.bookmark} aria-pressed={marked} aria-label={`${marked ? "Unsave" : "Save"} ${name}`}
                      onClick={() => {
                        if (view === "Saved") rememberRemoval(index);
                        toggle(item.id);
                      }}><Icon name="bookmark" size={21} filled={marked}/></button>
                  </li>
                );
              })}
            </ul>
            {!matches.length && (
              <div className={styles.empty}>
                <h2>{view === "Saved" && !saved.length ? "No saved picks yet" : noEvents ?
                  "More dates coming soon" : local ? "No matching guide stops" : "No matches found"}</h2>
                {view === "Saved" && !saved.length ? <>
                  <p>Use the bookmark on any event, local stop or shop to keep it here.</p>
                  <button data-empty-action className={styles.primary} onClick={() => browse("Events", true)}>Browse events</button>
                </> : noEvents ?
                  <a className={styles.primary} href="https://www.boston.gov/events" target="_blank" rel="noopener noreferrer">
                    Boston events calendar <Icon name="arrow"/>
                  </a> :
                  <button data-empty-action className={styles.primary} onClick={() => { browse(view); search.current?.focus(); }}>Clear filters</button>}
              </div>
            )}
          </>}
          {events && <nav className={styles.where} aria-label="More things to do">
            <Link href="/where-to-go">Where to go <Icon name="arrow" size={17} /></Link>
            <Link href="/where-to-go#run-clubs">Run clubs</Link>
            <Link href="/where-to-go#nightclubs">Nightclubs</Link>
            <Link href="/where-to-go#concerts">Concert venues</Link>
            <Link href="/where-to-go#city-hall">City Hall events</Link>
          </nav>}
          <footer className={styles.footer}>
            <p>Curated in Boston. Check times and availability before you go.</p>
            <LocalPhotoCredits />
            <a href="#scene">Back to top ↑</a>
          </footer>
        </section>
        {selection && <ListingDialog item={selection} close={() => {
          setSelection(null);
          if (window.location.hash.startsWith("#pick-")) window.history.replaceState(null, "", window.location.pathname);
        }} saved={saved.includes(selection.id)}
          toggle={() => toggle(selection.id)} />}
      </main>
    </div>
  );
}

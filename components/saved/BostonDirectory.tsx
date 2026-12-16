"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@/components/gallery/Artwork";
import { useRemovalFocus } from "@/components/guide/useRemovalFocus";
import { matchItems, type BostonItem } from "@/lib/bostonSearch";
import { useCollection } from "./collection";
import SaveButton from "./SaveButton";
import s from "./BostonDirectory.module.css";

const suggestions = ["Coffee", "Free events", "Red Line", "Museums", "Ivy League", "Urgent care"];
const kinds = {
  Guides: "compass", Neighborhoods: "urban", "Food & drink": "list", "Things to do": "pin",
  Events: "ticket", Education: "graduation", Services: "newspaper", Care: "care", Teams: "trophy",
  Moving: "list", "Weekend plan": "map", "City Data": "chart",
} as const;
const batch = 18;

function savedCityEvents(ids: Set<string>, items: BostonItem[]) {
  // Existing City Hall bookmarks encode the name, date, official link and time.
  // Keep them accessible even when the calendar rotates or is offline.
  const extras: BostonItem[] = [];
  for (const id of ids) {
    if (!id.startsWith("where:") || !id.includes("|") || items.some(item => item.id === id)) continue;
    const [title, date, href, time] = id.slice(6).split("|");
    if (!title || !/^https:\/\/(www\.)?boston\.gov\//.test(href)) continue;
    extras.push({ id, title, href, category: "Events", detail: [date, time, "Check the city calendar"].filter(Boolean).join(" · ") });
  }
  return extras;
}

function Result({ item, beforeRemove }: { item: BostonItem; beforeRemove?: () => void }) {
  const external = /^https?:/.test(item.href);
  const label = <>
    <span className={s.thumb} data-kind={item.category}>
      {item.image ? <Image alt="" src={item.image} fill sizes="80px"/> :
        <Icon name={kinds[item.category as keyof typeof kinds] ?? "pin"} size={28} />}
    </span>
    <span className={s.text}><small>{item.category}</small><strong>{item.title}</strong>
      {item.detail && <span>{item.detail}</span>}
    </span>
    <span className={s.arrow}><Icon name={external ? "arrow" : "right"} size={22} /></span>
  </>;
  return <li className={s.item}>
    {external ? <a href={item.href} target="_blank" rel="noreferrer">{label}<span className="sr-only">Opens in a new tab</span></a> :
      <Link href={item.href} prefetch={false}>{label}</Link>}
    <SaveButton item={item} onToggle={beforeRemove}/>
  </li>;
}

type Props = { catalog: BostonItem[]; initialQuery?: string; initialType?: string; savedOnly?: boolean };

export default function BostonDirectory({ catalog, initialQuery = "", initialType = "", savedOnly = false }: Props) {
  const { ids, plans, ready, temporary } = useCollection();
  const [query, setQuery] = useState(initialQuery);
  const [kind, setKind] = useState(Object.hasOwn(kinds, initialType) ? initialType : "");
  const [limit, setLimit] = useState(batch);
  const [events, setEvents] = useState<BostonItem[]>([]);
  const search = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLElement>(null);
  const rememberRemoval = useRemovalFocus(panel, useMemo(() => [...ids, ...plans.map(p => p.id)], [ids, plans]));

  useEffect(() => {
    if (!savedOnly && !initialQuery && window.matchMedia?.("(pointer: fine)")?.matches) {
      search.current?.focus({ preventScroll: true });
    }
  }, [savedOnly, initialQuery]);

  useEffect(() => {
    const controller = new AbortController();
    if (typeof fetch === "function") {
      fetch("/api/search/events", { signal: controller.signal })
        .then(response => response.ok ? response.json() : [])
        .then(items => { if (!controller.signal.aborted && Array.isArray(items)) setEvents(items); })
        .catch(() => { /* The curated events and all bookmarked listings are still available. */ });
    }
    return () => controller.abort();
  }, []);

  const all = useMemo(() => {
    const listings = [...catalog, ...events];
    return savedOnly ? [...plans, ...listings.filter(item => ids.has(item.id)), ...savedCityEvents(ids, listings)]
      : listings.filter(item => !item.past);
  }, [catalog, events, ids, plans, savedOnly]);
  const matches = useMemo(() => matchItems(all, query), [all, query]);
  const available = Object.keys(kinds).filter(key => all.some(item => item.category === key));
  const active = available.includes(kind) ? kind : "";
  const results = active ? matches.filter(item => item.category === active) : matches;
  const empty = savedOnly && ready && !all.length;

  function filter(value: string, type: string) {
    setQuery(value);
    setKind(type);
    setLimit(batch);
    if (!savedOnly) {
      const params = new URLSearchParams();
      if (value) params.set("q", value);
      if (type) params.set("type", type);
      window.history.replaceState(null, "", "/search" + (params.size ? "?" + params : ""));
    }
  }

  return <main className={s.page} data-saved={savedOnly}>
    <header className={s.hero}>
      <div className={s.inner}>
        <div className={s.heading}>
          <h1>{savedOnly ? "My" : "Search"} <span>Boston</span></h1>
          <p>{savedOnly ? (temporary ? "Storage is unavailable. New saves last for this visit." :
            "Your places, teams and weekend plans, saved in this browser.") :
            "Find a neighborhood, a place to eat, a show or a city service."}</p>
        </div>
        <div className={s.stack} aria-hidden="true">
          <div><Image src={savedOnly ? "/images/neighborhoods/beacon-hill.jpg" : "/images/guide/gardner.webp"} alt="" fill sizes="190px" /></div>
          <div><Image src={savedOnly ? "/images/neighborhoods/north-end.jpg" : "/images/boston/back-bay-skyline.jpg"} alt="" fill sizes="200px" /></div>
          <span><Icon name={savedOnly ? "bookmark" : "search"} size={39} filled={savedOnly}/></span>
        </div>
        {!empty && <div className={s.tools} role="search" aria-label={savedOnly ? "Saved collection" : "Greater Boston"}>
          <label className={s.input}>
            <Icon name="search" size={25}/>
            <input type="search" id="search-boston" ref={search} value={query} maxLength={180}
              aria-label={savedOnly ? "Search saved items" : "Search Greater Boston"}
              placeholder={savedOnly ? "Search your saves" : "Try “coffee in Cambridge”"}
              onChange={e => filter(e.target.value, active)} />
          </label>
          <label className={s.select}>
            <select value={active} onChange={e => filter(query, e.target.value)} aria-label="Filter by category">
              <option value="">All categories</option>
              {available.map(key => <option key={key}>{key}</option>)}
            </select>
            <Icon name="down" size={18}/>
          </label>
        </div>}
        {!savedOnly && <div className={s.suggest} aria-label="Suggested searches">
          {suggestions.map(text => <button type="button" key={text} aria-pressed={text === query && !active}
            onClick={() => filter(query === text ? "" : text, "")}>{text}</button>)}
        </div>}
      </div>
    </header>
    <section className={s.inner} aria-label={savedOnly ? "Saved items" : "Search results"} ref={panel}>
      {(!savedOnly || ready) && !empty && <div className={s.summary}>
        <h2 role="status">{results.length} {savedOnly ? (results.length === 1 ? "save" : "saves") : (results.length === 1 ? "result" : "results")}</h2>
        {query || active ? <button onClick={() => { filter("", ""); search.current?.focus(); }}>Clear filters <Icon name="close" size={17}/></button> :
          <Link href={savedOnly ? "/search" : "/my-boston"}>{savedOnly ? "Find more" : "My Boston"} <Icon name="right" size={18}/></Link>}
      </div>}
      {savedOnly && !ready ? <p role="status" className={s.loading}>Finding your saves…</p> :
        !results.length ? <div className={s.empty}>
          <h2>{empty ? "Save your first pick" : "No matches yet"}</h2>
          <p>{empty ? "Use the bookmark on a guide, place or plan. Teams you cheer for will show up here too." :
            "Try a shorter name, another neighborhood or a different category."}</p>
          {empty ? <Link data-empty-action href="/search">Search Boston <Icon name="right" /></Link> :
            <button data-empty-action onClick={() => { filter("", ""); search.current?.focus(); }}>Show everything <Icon name="right" /></button>}
        </div> :
        <><ul className={s.list}>
          {results.slice(0, limit).map((item, i) => <Result key={item.id} item={item} beforeRemove={savedOnly ? () => rememberRemoval(i) : undefined}/>)}
        </ul>
        {results.length > limit && <button type="button" className={s.more} onClick={() => setLimit(limit + batch)}>
          Show {Math.min(batch, results.length - limit)} more <Icon name="down"/></button>}</>}
      <footer className={s.footer}>
        <Link href="/today">Boston Today <Icon name="arrow" /></Link>
        <Link href="/weekend">Plan my weekend <Icon name="arrow" /></Link>
        <Link href="/moving">Moving to Boston <Icon name="arrow" /></Link>
      </footer>
    </section>
  </main>;
}

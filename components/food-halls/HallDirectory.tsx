"use client";

import { useEffect, useRef, useState } from "react";
import SaveButton from "@/components/saved/SaveButton";
import { Icon } from "@/components/gallery/Artwork";
import { useGuideHash } from "@/components/guide/useGuideHash";
import LineBadges from "@/components/ui/LineBadges";
import { foodHalls, hallArea, type FoodHall } from "@/lib/foodHalls";
import { MBTA_STOPS } from "@/lib/mbtaStops";
import styles from "./Halls.module.css";

type Directory = Record<string, string[]>;
const filters = ["All", "Boston", "Beyond Boston", "2026 openings"] as const;
const openedMonth = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g, "");

function matches(hall: FoodHall, filter: typeof filters[number], query: string, vendors: string[] = []) {
  if (filter === "Boston" && hall.city !== "Boston") return false;
  if (filter === "Beyond Boston" && hall.city === "Boston") return false;
  if (filter === "2026 openings" && !hall.opened?.date.startsWith("2026-")) return false;
  const terms = normalize([hall.name, hall.area, hall.city, hall.address, ...hall.orders.flat(), ...vendors,
    hall.stop && MBTA_STOPS[hall.stop]?.name].join(" "));
  return normalize(query.trim()).split(/\s+/).every(word => terms.includes(word));
}

function HallDetails({ hall, vendors, showVendors }: { hall: FoodHall; vendors?: string[]; showVendors: boolean }) {
  const stop = hall.stop && MBTA_STOPS[hall.stop];
  const directions = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(hall.address);
  const supermarket = hall.id === "99-asian-supermarket";
  return (
    <>
      <div className={styles.byline}>
        <span>{hallArea(hall)}</span>
        {hall.opened && <a href={hall.opened.source} target="_blank" rel="noreferrer">
          Opened {openedMonth.format(new Date(hall.opened.date + "-01"))} <Icon name="arrow" size={16} />
        </a>}
      </div>
      <h2>{hall.name}</h2>
      <div className={styles.travel}>
        <a href={directions} target="_blank" rel="noreferrer"><Icon name="pin" />{hall.address}</a>
        {stop ? <a href={"https://www.mbta.com/stops/" + hall.stop} target="_blank" rel="noreferrer">
          <LineBadges lines={stop.lines} /> {stop.name}
        </a> : <a href={directions + "&travelmode=transit"} target="_blank" rel="noreferrer">
          <Icon name="transit" /> Transit directions
        </a>}
      </div>
      <p className={styles.tip}>{hall.tip}</p>
      <h3>What to order</h3>
      <dl>
        {hall.orders.map(([counter, dish]) => (
          <div key={counter}><dt>{counter}</dt><dd>{dish}</dd></div>
        ))}
      </dl>
      {!!vendors?.length && <details className={styles.vendors} open={showVendors}>
        <summary>Vendor preview <Icon name="down" size={17} /></summary>
        <p>{vendors.join(" · ")}</p>
      </details>}
      <div className={styles.actions}>
        <a href={directions} target="_blank" rel="noreferrer">Directions <Icon name="arrow" /></a>
        <a href={hall.url} target="_blank" rel="noreferrer">{supermarket ? "Ba Lẹ menu" : "Food & drink"} <Icon name="arrow" /></a>
        {hall.visit && <a href={hall.visit} target="_blank" rel="noreferrer">{supermarket ? "Fat Boy BBQ" : "Visit info"} <Icon name="arrow" /></a>}
        <SaveButton item={{ id: "resource:/food-halls#" + hall.id, title: hall.name, href: "/food-halls#" + hall.id, category: "Food & drink" }} />
      </div>
    </>
  );
}

export function BackToTop() {
  return <button onClick={() => {
    const page = document.getElementById("food-halls");
    page?.scrollIntoView();
    page?.querySelector<HTMLAnchorElement>("header a")?.focus({ preventScroll: true });
  }}>Back to top ↑</button>;
}

export default function HallDirectory({ vendors }: { vendors?: Promise<Directory> }) {
  const hash = useGuideHash();
  const [filter, setFilter] = useState<typeof filters[number]>("All");
  const [query, setQuery] = useState("");
  const [directory, setDirectory] = useState<Directory | null | undefined>(vendors ? undefined : {});
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    let active = true;
    vendors?.then(
      listings => { if (active) setDirectory(listings); },
      () => { if (active) setDirectory(null); },
    );
    return () => { active = false; };
  }, [vendors]);
  const visible = foodHalls.filter(hall => matches(hall, filter, query, directory?.[hall.id]));
  const selected = visible.find(hall => hall.id === hash) ?? visible[0];
  const current = useRef<HTMLAnchorElement>(null);
  const menu = useRef<HTMLElement>(null);
  const keyboardTarget = useRef<string | null>(null);

  // Keep filters when switching between visible halls, but honor history links
  // to a hall excluded by a later search.
  const [previousHash, setPreviousHash] = useState(hash);
  if (previousHash !== hash) {
    setPreviousHash(hash);
    if (selected?.id !== hash && foodHalls.some(hall => hall.id === hash)) {
      setQuery("");
      setFilter("All");
    }
  }

  // On narrow screens the previous menu folds away above the newly selected row.
  useEffect(() => {
    if (hash && current.current?.hash === "#" + hash) {
      current.current.scrollIntoView?.({ block: window.innerWidth <= 800 ? "start" : "nearest" });
      if (keyboardTarget.current === hash) menu.current?.focus({ preventScroll: true });
    }
    keyboardTarget.current = null;
  }, [hash]);

  return (
    <section aria-label="Find a food hall">
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label="Filter food halls">
          {filters.map(label => <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
            {label}{label === "All" && " " + foodHalls.length}
          </button>)}
        </div>
        <label className={styles.search}>
          <Icon name="search" size={21} />
          <input ref={search} type="search" aria-label="Search food halls" placeholder="Hall, vendor, dish or area" value={query}
            onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      {selected ? <div className={styles.board}>
        <nav aria-label="Food halls" className={styles.index}>
          {visible.map((hall, i) => (
            <a key={hall.id} href={"#" + hall.id} aria-controls="hall-menu" style={{ order: i * 2 }}
              onClick={event => {
                if (event.detail || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                if (hash === hall.id) menu.current?.focus();
                else keyboardTarget.current = hall.id;
              }}
              ref={hall === selected ? current : undefined} aria-current={hall === selected ? "location" : undefined}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div><strong>{hall.name}</strong><small>{hallArea(hall)}</small></div>
              <Icon name="right" size={24} />
            </a>
          ))}
        </nav>
        <article ref={menu} tabIndex={-1} id="hall-menu" className={styles.menu} aria-label={selected.name}
          aria-live="polite" style={{ order: visible.indexOf(selected) * 2 + 1 }}>
          <HallDetails key={selected.id} hall={selected} vendors={directory?.[selected.id]}
            showVendors={!matches(selected, filter, query)} />
        </article>
      </div> : <div className={styles.empty} role="status">
        <p>{directory === undefined ? "Checking vendor menus…" : "No matching food halls"}</p>
        {directory === null && <div>Vendor menus are unavailable. Try a hall, dish or area.</div>}
        <button onClick={() => { setQuery(""); setFilter("All"); search.current?.focus(); }}>Clear filters</button>
      </div>}
    </section>
  );
}

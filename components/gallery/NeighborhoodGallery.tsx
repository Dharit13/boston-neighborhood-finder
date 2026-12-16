"use client";

import { toggleItem, useSavedIds } from "@/components/saved/collection";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useRemovalFocus } from "@/components/guide/useRemovalFocus";
import { guideGroups } from "@/lib/guideLinks";
import { AccountMenu } from "@/components/UserMenu";
import { filterGallery, galleryStop, type Category, type GalleryCard, type Sort } from "@/lib/gallery";
import { MBTA_LINE_OPTIONS } from "@/lib/mbtaLines";
import LineBadges from "@/components/ui/LineBadges";
import { Brand, Icon } from "./Artwork";
import { GalleryDialog, type Prompt } from "./GalleryDialog";
import NeighborhoodSpotlight, { placeName } from "./NeighborhoodSpotlight";
import FilterSelect from "./FilterSelect";
import StationRow from "./StationRow";
import PhotoCredits from "./PhotoCredits";
import styles from "./Gallery.module.css";

const categories: [Category, string][] = [
  ["all", "All"], ["value", "Best value"], ["transit", "Top transit"], ["nightlife", "Nightlife"],
  ["quiet", "Quiet"], ["urban", "Walkable"], ["safest", "Safety 80+"],
];
const sorts: Record<Sort, string> = {
  featured: "Featured", rentAsc: "Lowest rent", rentDesc: "Highest rent",
  walk: "Most walkable", transit: "Best transit", safety: "Highest safety",
};
const pageSize = 6;
const money = (amount: number) => "$" + amount.toLocaleString("en-US");

const rentOptions = [
  { value: "", label: "Any 1BR rent" },
  ...[2000, 2250, 2500, 2750, 3000, 3500, 4000].map(cap => ({
    value: String(cap), label: money(cap) + " or less",
  })),
];
const lineOptions = [
  { value: "all" as const, label: "All MBTA lines" },
  ...MBTA_LINE_OPTIONS,
];
const sortOptions = (Object.keys(sorts) as Sort[]).map(value => ({ value, label: sorts[value] }));

const defaultFilters: Parameters<typeof filterGallery>[1] = {
  query: "", category: "all", sort: "featured", line: "all", maxRent: null,
};

type Props = {
  cards: GalleryCard[];
  guest?: { next: string; error?: string };
  email?: string;
  children?: ReactNode;
};

function GuideMenu() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <div className={styles.guides} data-open={open}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
      <button ref={toggle} className={styles.more} aria-controls="gallery-guides" aria-expanded={open}
        onClick={event => {
          event.currentTarget.focus();
          setOpen(!open);
        }}>More <Icon name="down" size={15} /></button>
      <div id="gallery-guides" className={styles.guideLinks}>
        {guideGroups.map(group => (
          <div role="group" aria-label={group.label} key={group.label}>
            <p className={styles.groupTitle}>{group.label}</p>
            {group.links.map(item => (
              <Link key={item.href} href={item.href} title={item.title} className={styles.featureLink}
                aria-label={item.href === "/champions" ? item.title : item.label} onClick={() => setOpen(false)}>
                <Icon name={item.icon} size={19} />{item.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function NeighborhoodGallery({ cards, guest, email, children }: Props) {
  const [filters, setFilters] = useState(defaultFilters);
  const requestedPath = guest?.next.split(/[?#]/)[0];
  const { query, category, sort, line, maxRent } = filters;
  const [selection, setSelection] = useState(() =>
    Math.max(0, cards.findIndex(card => requestedPath === "/neighborhood/" + card.id))
  );
  const [filtersOpen, setFiltersOpen] = useState(false);
  const saved = useSavedIds("area");
  const [savedOnly, setSavedOnly] = useState(false);
  const requestedMatch = guest && requestedPath === "/matchmaker";
  const matchPrompt = { path: requestedMatch ? guest.next : "/matchmaker", match: true };
  const [prompt, setPrompt] = useState<Prompt | null>(
    requestedMatch ? matchPrompt : guest && (guest.error || requestedPath === "/results") ? { path: guest.next } : null
  );
  const main = useRef<HTMLElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const input = useRef<HTMLInputElement>(null);
  const catalog = useRef<HTMLElement>(null);
  const restoreAfterRemoval = useRemovalFocus(catalog, saved);
  const pendingReset = useRef<"top" | "catalog" | "search" | null>(null);

  function openSearch() {
    catalog.current?.scrollIntoView?.({ block: "start" });
    input.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (event.key !== "/" || event.defaultPrevented || event.isComposing || event.metaKey || event.ctrlKey || event.altKey ||
        (event.target instanceof HTMLElement && (event.target.isContentEditable ||
          event.target.closest('input, textarea, select, [role="textbox"], [role="combobox"]'))) ||
        document.querySelector("dialog[open]")) return;
      event.preventDefault();
      openSearch();
    }
    window.addEventListener("keydown", focusSearch);
    return () => {
      window.clearTimeout(hoverTimer.current);
      window.removeEventListener("keydown", focusSearch);
    };
  }, [cards]);

  function toggleSaved(id: string) {
    toggleItem({ id: "area:" + id });
  }

  function reset(showSaved: boolean, destination: "top" | "catalog" | "search" = "catalog") {
    window.clearTimeout(hoverTimer.current);
    pendingReset.current = destination;
    setSavedOnly(showSaved);
    setFiltersOpen(false);
    setFilters(defaultFilters);
    setSelection(0);
  }

  function updateFilters(change: Partial<typeof filters>) {
    window.clearTimeout(hoverTimer.current);
    setFilters(current => ({ ...current, ...change }));
    setSelection(0);
  }

  const filtered = filterGallery(savedOnly ? cards.filter(card => saved.includes(card.id)) : cards, filters);
  const index = Math.min(selection, Math.max(0, filtered.length - 1));
  const selected = filtered[index];
  const pages = Math.ceil(filtered.length / pageSize);
  const currentPage = Math.floor(index / pageSize);
  const start = currentPage * pageSize;
  const visible = filtered.slice(start, start + pageSize);
  const noSaves = savedOnly && !saved.length;
  const hasMatches = !!filtered.length;
  // On phones the photo above the list disappears for an empty search.
  // Scroll after React commits the new height so the controls stay in view.
  useLayoutEffect(() => {
    const destination = pendingReset.current;
    pendingReset.current = null;
    if (destination === "top") main.current?.scrollIntoView?.();
    if (destination === "catalog") catalog.current?.scrollIntoView?.({ block: "start" });
    if (destination === "search") openSearch();
  });
  useLayoutEffect(() => {
    if (document.activeElement === input.current) catalog.current?.scrollIntoView?.({ block: "start" });
  }, [hasMatches]);
  const filterCount = [category !== "all", maxRent, line !== "all", sort !== "featured"].filter(Boolean).length;
  const match = <><span>Find my match</span><span className={styles.compactMatch}>Match</span><Icon name="arrow" size={17} /></>;
  const guide = <>Open guide <Icon name="arrow" size={21} /></>;

  function goToPage(nextPage: number) {
    setSelection(nextPage * pageSize);
    catalog.current?.scrollIntoView?.({ block: "start" });
  }

  function showPreview(position: number) {
    setSelection(position);
    if (window.matchMedia?.("(max-width: 860px)").matches) {
      main.current?.scrollIntoView?.({ block: "start" });
    }
  }

  function preview(card: GalleryCard) {
    setPrompt({ path: "/neighborhood/" + card.id, card, stop: galleryStop(card, line, query) });
  }

  return (
    <div className={styles.gallery} data-page="explore">
      <button type="button" className="skip-content" onClick={openSearch}>Skip to neighborhood search</button>
      <header className={styles.header}>
        <div className={styles.bar}>
          <Link aria-label="Greater Boston" className={styles.brand} href="/"><Brand /></Link>
          <nav aria-label="Gallery" className={styles.nav}>
            <button onClick={() => reset(false, "top")} className={styles.explore}>Explore</button>
            {!guest && <Link href="/results" aria-label="Shortlist &amp; Map" className={styles.shortlist}>Shortlist<span> &amp; Map</span></Link>}
            <button aria-label={saved.length ? `Saved ${saved.length}` : "Saved"} aria-pressed={savedOnly} onClick={() => reset(!savedOnly)}>
              <Icon name="bookmark" size={19} filled={savedOnly} /><span>Saved</span>{saved.length > 0 && <span>{saved.length}</span>}
            </button>
            {guest ? <button className={styles.match} aria-label="Find my match" onClick={() => setPrompt(matchPrompt)}>{match}</button> :
              <Link className={styles.match} aria-label="Find my match" href="/matchmaker">{match}</Link>}
            <Link href="/guide" className={styles.cityGuide}><Icon name="compass" size={19} />City Guide</Link>
            <GuideMenu />
          </nav>
          {guest ? <button className={styles.signIn} onClick={() => setPrompt({ path: guest.next })}>Sign in <Icon name="arrow" size={15} /></button> :
            <AccountMenu email={email ?? ""} dark />}
        </div>
      </header>

      <main ref={main} className={styles.main}>
        {selected ? <NeighborhoodSpotlight card={selected} index={index} total={filtered.length}
          move={step => setSelection((index + step + filtered.length) % filtered.length)}>
          {guest ? <button className={styles.cta} onClick={() => preview(selected)}>{guide}</button> :
            <Link className={styles.cta} prefetch={false} href={`/neighborhood/${selected.id}`}>{guide}</Link>}
          <button className={styles.browse} onClick={() => catalog.current?.scrollIntoView?.()}>
            Browse areas <Icon name="south" size={18} />
          </button>
        </NeighborhoodSpotlight> : <div className={styles.resting}>
          <Image src="/images/boston/back-bay-skyline.jpg" fill alt="" sizes="58vw" />
        </div>}
        <section className={styles.index} ref={catalog} aria-labelledby="neighborhoods">
          <div className={styles.indexTitle}>
            {selected ? <h2 id="neighborhoods">{savedOnly ? "Saved" : "Neighborhoods"}</h2> :
              <h1 id="neighborhoods">{savedOnly ? "Saved" : "Neighborhoods"}</h1>}
            <nav className={styles.pager} aria-label="Gallery pages">
              <span aria-live="polite" aria-atomic="true">
                {pages > 1 ? `${start + 1}–${start + visible.length} of ${filtered.length}` :
                  `${filtered.length} ${filtered.length === 1 ? "area" : "areas"}`}
              </span>
              {pages > 1 && <>
                <button aria-label="Previous page" disabled={!currentPage} onClick={() => goToPage(currentPage - 1)}>
                  <Icon name="left" size={17} />
                </button>
                <button aria-label="Next page" disabled={currentPage + 1 === pages} onClick={() => goToPage(currentPage + 1)}>
                  <Icon name="right" size={17} />
                </button>
              </>}
            </nav>
          </div>
          <div className={styles.toolbox}>
            <label className={styles.search}>
              <Icon name="search" size={18} />
              <input type="search" aria-label="Search neighborhoods" ref={input} value={query}
                placeholder="Search areas or stops" onChange={e => updateFilters({ query: e.target.value })} />
              {!query && <kbd>/</kbd>}
            </label>
            <button className={styles.filterButton} aria-expanded={filtersOpen} aria-controls="gallery-filters"
              aria-label="Filters" onClick={() => setFiltersOpen(!filtersOpen)}>
              <Icon name="sliders" size={19} />Filters{filterCount > 0 && <span>{filterCount}</span>}
            </button>
          </div>
          {savedOnly && <p className={styles.savedHint}>Saved in this browser. <button onClick={() => reset(false, "search")}>View all neighborhoods</button></p>}
          <div id="gallery-filters" className={styles.toolbar} hidden={!filtersOpen}>
            <div className={styles.categories} role="group" aria-label="Neighborhood categories">
              {categories.map(([key, label]) => (
                <button key={key} aria-pressed={category === key} onClick={() => updateFilters({ category: key })}>
                  <Icon name={key} size={16} />{label}
                </button>
              ))}
            </div>
            <div className={styles.filters}>
              <FilterSelect appearance="explore" label="Maximum monthly one-bedroom rent" value={maxRent ? String(maxRent) : ""}
                display={maxRent ? "≤ " + money(maxRent) : "Rent"} options={rentOptions}
                active={!!maxRent} onChange={value => updateFilters({ maxRent: Number(value) || null })} />
              <FilterSelect appearance="explore" label="MBTA line" value={line} display={line === "all" ? "MBTA" : undefined}
                options={lineOptions} active={line !== "all"} onChange={line => updateFilters({ line })} />
              <FilterSelect appearance="explore" label="Sort neighborhoods" value={sort} options={sortOptions}
                active={sort !== "featured"} onChange={sort => updateFilters({ sort })} sortIcon />
            </div>
            {filterCount > 0 && <button className={styles.clear} onClick={() => updateFilters({ ...defaultFilters, query })}>
              Reset filters
            </button>}
          </div>
          <div>
            {visible.map((card, i) => {
              const isSaved = saved.includes(card.id);
              const path = "/neighborhood/" + card.id;
              const stop = galleryStop(card, line, query);
              const active = card.id === selected.id;
              const position = start + i;
              return (
                <article key={card.id} className={styles.row} data-active={active}
                  onPointerMove={event => {
                    // Passing over another row on the way to Open guide should not change the destination.
                    if (active || event.pointerType !== "mouse" || !window.matchMedia?.("(min-width: 861px)").matches) return;
                    window.clearTimeout(hoverTimer.current);
                    hoverTimer.current = window.setTimeout(() => setSelection(position), 100);
                  }}
                  onPointerLeave={() => window.clearTimeout(hoverTimer.current)}>
                  <button className={styles.show} aria-label={`Show ${card.name}`} aria-pressed={active}
                    onClick={() => showPreview(position)} />
                  <div className={styles.thumb}>
                    <Image alt="" src={`/images/neighborhoods/${card.id}.jpg`} fill sizes="108px" />
                  </div>
                  <div className={styles.caption}>
                    <h3>{placeName(card.name)}</h3>
                    {stop ? <StationRow stop={stop} /> : (
                      <div className={styles.transit}>
                        <LineBadges lines={["bus"]} />
                        <span className={styles.station}>{card.busRoutes.length ?
                          card.busRoutes.slice(0, 3).join(", ") : "Local bus"}</span>
                        <span className={styles.trail} aria-hidden="true" />
                        <span className={styles.walk}>Walk score {card.walkScore}</span>
                      </div>
                    )}
                  </div>
                  <div className={styles.meta}>
                    <span className={styles.price}>{money(card.rent)}<span>/mo</span></span>
                    <button className={styles.save} data-save-action onClick={() => {
                      if (savedOnly) restoreAfterRemoval(i);
                      toggleSaved(card.id);
                    }}
                      aria-label={`${isSaved ? "Unsave" : "Save"} ${card.name}`} aria-pressed={isSaved}>
                      <Icon name="bookmark" size={20} filled={isSaved} />
                    </button>
                    {guest ? <button className={styles.target} aria-label={`Preview ${card.name}`}
                      onClick={() => preview(card)}><Icon name="arrow" size={21} /></button> :
                      <Link href={path} prefetch={false} aria-label={`View ${card.name}`} className={styles.target}>
                        <Icon name="arrow" size={21} />
                      </Link>}
                  </div>
                </article>
              );
            })}
          </div>
          {pages > 1 && <nav className={styles.pageNumbers} aria-label="Choose a gallery page">
            {Array.from({ length: pages }, (_, i) => (
              <button key={i} aria-label={`Page ${i + 1}`} aria-current={i === currentPage ? "page" : undefined}
                onClick={() => goToPage(i)}>{i + 1}</button>
            ))}
          </nav>}
          {!filtered.length && <div className={styles.empty}>
            <h2>{noSaves ? "No saved neighborhoods yet" : "No matching neighborhoods"}</h2>
            <p>{noSaves ? "Select the bookmark beside a neighborhood to save it here." : "Try a different search or relax a filter."}</p>
            <button data-empty-action onClick={() => reset(!noSaves && savedOnly, "search")}>{noSaves ? "Explore neighborhoods" : "Clear filters"}</button>
          </div>}
        </section>
      </main>
      <footer className={styles.footer}>
        <span>Rents are estimated monthly prices for a one-bedroom apartment. Walk times are estimates from each neighborhood’s center.</span>
        <nav aria-label="More Boston links">
          <div>
            <strong>Transit</strong>
            <a href="https://www.mbta.com/schedules/subway" target="_blank" rel="noopener noreferrer">Subway ↗</a>
            <a href="https://www.mbta.com/schedules/commuter-rail" target="_blank" rel="noopener noreferrer">Commuter Rail ↗</a>
            <a href="https://www.mbta.com/trip-planner" target="_blank" rel="noopener noreferrer">Trip planner ↗</a>
          </div>
          {guideGroups.map(group => (
            <div key={group.label}>
              <strong>{group.label}</strong>
              {group.links.map(item => (
                <Link key={item.href} href={item.href} title={item.title}>
                  {item.href === "/champions" ? item.title : item.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <PhotoCredits />
      </footer>
      {prompt && <GalleryDialog prompt={prompt} onClose={() => setPrompt(null)}>
        {guest?.error && prompt.path === guest.next && <p role="alert" className={styles.error}>{guest.error} Please try again.</p>}
        {children}
      </GalleryDialog>}
    </div>
  );
}

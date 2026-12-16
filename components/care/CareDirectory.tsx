"use client";

import SaveButton from "@/components/saved/SaveButton";
import { careId } from "@/lib/bostonSearch";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@/components/gallery/Artwork";
import FilterSelect from "@/components/gallery/FilterSelect";
import { directions, findCare, phoneHref, serviceLabel, type CareKind } from "@/lib/careDirectory";
import type { CareArea, CareResult } from "@/lib/careTypes";
import s from "./Care.module.css";

const CareMap = dynamic(() => import("./CareMap"), {
  ssr: false, loading: () => <div role="status" className={s.loading}>Loading map…</div>,
});
const filters = [["all", "All locations"], ["hospital", "Hospitals"], ["urgent", "Urgent care"]] as const;
const pageSize = 8;

function Listing({ site, onLocate }: { site: CareResult; onLocate: () => void }) {
  return (
    <li className={s.row} data-kind={site.kind}>
      <div className={s.kind}>
        <span className={s.symbol} aria-hidden="true">{site.kind === "hospital" ? "H" : "U"}</span>
        <strong>{serviceLabel[site.kind]}</strong>
        <span>·</span> {site.area}
        {site.miles !== undefined && <b>{site.miles < .1 ? "<0.1" : site.miles.toFixed(1)} mi</b>}
      </div>
      <h2><a href={site.url} target="_blank" rel="noreferrer">{site.name} <Icon name="arrow" size={19} /></a></h2>
      <p className={s.address}>{site.address}</p>
      {(site.note || site.audience !== "Check with provider") &&
        <p className={s.note}>{site.audience !== "Check with provider" && <strong>{site.audience === "Children" ? "Pediatric care" : site.audience}. </strong>}{site.note}</p>}
      <div className={s.actions}>
        <a className={s.directions} href={directions(site)} target="_blank" rel="noreferrer" aria-label={`Directions to ${site.name}`}><Icon name="arrow" size={17} /> Directions</a>
        <a href={phoneHref(site)} aria-label={`Call ${site.name}, ${site.phoneLabel}, ${site.phone}`}><Icon name="phone" size={16} />{site.phone}<small>{site.phoneLabel === "Main" ? "main" : site.phoneLabel === "Emergency department" ? "ER" : ""}</small></a>
        <a href={site.url} target="_blank" rel="noreferrer">{site.kind === "urgent" ? "Hours & visits" : "Hospital info"} <Icon name="arrow" size={15} /></a>
        {site.point && <button onClick={onLocate} aria-label={`Show ${site.name} on map`}><Icon name="pin" size={16} /> Map</button>}
        <SaveButton item={{ id: careId(site), title: site.name, href: site.url, category: "Care" }} />
      </div>
    </li>
  );
}

export default function CareDirectory({ areas, initialArea }: { areas: CareArea[]; initialArea: string }) {
  const [kind, setKind] = useState<CareKind>("all");
  const [near, setNear] = useState(initialArea);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const [focus, setFocus] = useState<CareResult | null>(null);
  const [mobileMap, setMobileMap] = useState(false);
  const mapFrame = useRef<HTMLElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const area = areas.find(place => place.id === near);
  const results = useMemo(() => findCare(query, kind, area), [query, kind, area]);
  const pins = useMemo(() => results.filter(site => site.point), [results]);
  const options = [{ value: "", label: "All locations · A–Z" }, ...areas.map(place => ({ value: place.id, label: place.name }))];

  useEffect(() => {
    if (limit > pageSize) {
      list.current?.children[limit - pageSize]?.querySelector<HTMLAnchorElement>("h2 a")?.focus();
    }
  }, [limit]);

  function resetList() {
    setLimit(pageSize);
    setFocus(null);
  }
  function chooseArea(id: string) {
    setNear(id);
    resetList();
    const url = new URL(window.location.href);
    if (id) url.searchParams.set("near", id);
    else url.searchParams.delete("near");
    window.history.replaceState(null, "", url);
  }
  function clear() {
    setQuery("");
    setKind("all");
    chooseArea("");
    search.current?.focus();
  }
  function locate(site: CareResult) {
    setMobileMap(true);
    setFocus({ ...site });
    requestAnimationFrame(() => {
      mapFrame.current?.focus({ preventScroll: true });
      mapFrame.current?.scrollIntoView({ block: "nearest" });
    });
  }

  return (
    <>
      <div className={s.tools}>
        <div className={s.filters} role="group" aria-label="Type of care">
          {filters.map(([key, label]) => <button key={key} aria-pressed={kind === key}
            onClick={() => { setKind(key); resetList(); }}>{label}</button>)}
        </div>
        <label className={s.search}>
          <Icon name="search" size={20} />
          <input ref={search} type="search" aria-label="Search care locations" placeholder="Name, area or ZIP code" autoComplete="off"
            value={query} onChange={e => { setQuery(e.target.value); resetList(); }} />
        </label>
        <div className={s.near}>
          <FilterSelect label="Sort by distance from a neighborhood" options={options} value={near}
            display={area ? "Near " + area.name : "Choose a neighborhood"} appearance="paper" sortIcon onChange={chooseArea} />
        </div>
      </div>
      <div className={s.status}>
        <p role="status">{results.length} {results.length === 1 ? "location" : "locations"}{area ? " · Straight-line miles from the center of " + area.name : " · A–Z"}</p>
        {(query || kind !== "all" || area) && <button onClick={clear}>Reset <Icon name="close" size={16} /></button>}
        {!!pins.length && <button className={s.mapToggle} aria-expanded={mobileMap} aria-controls="care-map"
          onClick={() => setMobileMap(!mobileMap)}><Icon name="map" />{mobileMap ? "Hide map" : "Show map"}</button>}
      </div>
      {results.length === 0 ? <div className={s.empty}>
        <h2>No matching locations</h2>
        <p>Try another name or ZIP code, or choose a neighborhood to see nearby options.</p>
        <button onClick={clear}>Show all locations <Icon name="right" /></button>
      </div> : (
        <div className={s.split}>
          <div className={s.list}>
            <ul ref={list} aria-label="Care locations">
              {results.slice(0, limit).map(site => <Listing key={site.address + site.name} site={site} onLocate={() => locate(site)} />)}
            </ul>
            {results.length > limit && <button className={s.load} onClick={() => setLimit(limit + pageSize)}>Show {Math.min(pageSize, results.length - limit)} more <Icon name="down" /></button>}
          </div>
          {pins.length > 0 && <aside id="care-map" aria-label="Care map" ref={mapFrame} tabIndex={-1} className={s.mapFrame} data-open={mobileMap}>
            <CareMap sites={pins} focus={focus} area={area} />
            <div className={s.legend}>
              <span><b className={s.symbol}>H</b> Hospital</span>
              <span data-kind="urgent"><b className={s.symbol}>U</b> Urgent care</span>
              {area && <span><i />{area.name}</span>}
            </div>
            <p>Approximate locations. Check the provider’s entrance instructions.{pins.length !== results.length && ` ${results.length - pins.length} shown only in the list.`}</p>
          </aside>}
        </div>
      )}
    </>
  );
}

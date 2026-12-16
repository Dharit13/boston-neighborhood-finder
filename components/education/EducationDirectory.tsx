"use client";

import dynamic from "next/dynamic";
import SaveButton from "@/components/saved/SaveButton";
import { educationId } from "@/lib/bostonSearch";
import { useMemo, useRef, useState } from "react";
import { Icon } from "@/components/gallery/Artwork";
import FilterSelect from "@/components/gallery/FilterSelect";
import { colleges } from "@/lib/colleges";
import { directions, filterLocations, grades, type Location, type School } from "@/lib/education";
import schoolData from "@/public/data/boston-schools.json";
import styles from "./Education.module.css";

const EducationMap = dynamic(() => import("./EducationMap"), {
  ssr: false, loading: () => <div className={styles.map} role="status">Loading map…</div>,
});

const schools = schoolData as School[];
const pageSize = 6;
const empty = { query: "", city: "", sector: "", level: "", ivy: false };
const collegeOrder = [
  { value: "rank", label: "Massachusetts rank" },
  { value: "name", label: "Name A–Z" },
] as const;
const rankedColleges = [...colleges].sort((a, b) =>
  (a.maRank ?? Infinity) - (b.maRank ?? Infinity) || a.name.localeCompare(b.name)
);
const number = (n: number) => n.toLocaleString("en-US");

function options(all: string, values: string[], label = (value: string) => value) {
  return [{ value: "", label: all }, ...values.map(value => ({ value, label: label(value) }))];
}

const types = options("All types", [...new Set(colleges.map(place => place.kind))].sort());
const gradeOptions = options("All grades", grades, value =>
  value === "K" ? "Kindergarten" : value === "Pre-K" ? value : "Grade " + value
);

function LocationRow({ place, position }: { place: Location; position: number }) {
  const school = "grades" in place;
  return (
    <li className={styles.entry} data-college={!school}>
      {school ? <span className={styles.position} aria-hidden="true">{String(position).padStart(2, "0")}</span> :
        <div className={styles.rank}>
          {place.maRank ? <><span>#{place.maRank}</span> in MA</> : <small>Not listed</small>}
        </div>}
      <div className={styles.identity}>
        <div className={styles.name}>
          <h3><a href={place.url} target="_blank" rel="noopener noreferrer">{place.name}</a></h3>
          <SaveButton item={{ id: educationId(place), title: place.name, href: place.url, category: "Education" }} />
          {!school && place.ivyLeague && <a className={styles.ivy} href="https://ivyleague.com/sports/2017/8/13/HISTORY_0813173057.aspx"
            target="_blank" rel="noopener noreferrer">Ivy League</a>}
        </div>
        <p>{school ? `Grades ${place.grades}` : <>
          <strong>Known for </strong>
          <a href={place.programUrl} target="_blank" rel="noopener noreferrer">{place.knownFor}</a>
        </>}</p>
      </div>
      <div className={styles.place}>
        <b>{place.city}</b>
        <a href={directions(place)} target="_blank" rel="noopener noreferrer"
          aria-label={`Directions to ${place.name}, ${place.address}, ${place.city}`}>
          <Icon name="pin" size={16} />{place.address}
        </a>
      </div>
      <div className={styles.sector}>
        {place.sector}
        {!school && <span>{place.kind}</span>}
      </div>
      <a className={styles.outbound} href={place.url} target="_blank" rel="noopener noreferrer"
        aria-label={`${school ? "State profile for" : "Visit"} ${place.name}`}>
        {school ? "State profile" : "Website"} <Icon name="arrow" size={18} />
      </a>
    </li>
  );
}

export default function EducationDirectory() {
  const [k12, setK12] = useState(false);
  const [filters, setFilters] = useState(empty);
  const [map, setMap] = useState(false);
  const [order, setOrder] = useState<typeof collegeOrder[number]["value"]>("rank");
  const [page, setPage] = useState(0);
  const directory = useRef<HTMLElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const locations = k12 ? schools : order === "rank" ? rankedColleges : colleges;
  const cities = useMemo(() => options("All cities & towns", [...new Set(locations.map(p => p.city))].sort()), [locations]);
  const sectors = options("All sectors", k12 ? ["Public", "Charter", "Private"] : ["Public", "Private"]);
  const results = useMemo(() => filterLocations(locations, filters), [locations, filters]);
  const start = page * pageSize;
  const end = Math.min(start + pageSize, results.length);
  const active = Object.values(filters).some(Boolean);
  function update(changes: Partial<typeof empty>) {
    setFilters({ ...filters, ...changes });
    setPage(0);
  }
  function clearFilters() {
    update(empty);
    search.current?.focus();
  }
  function chooseDirectory(next: boolean) {
    if (next === k12) return;
    setK12(next);
    const nextPlaces = next ? schools : colleges;
    update({ ...empty, city: nextPlaces.some(place => place.city === filters.city) ? filters.city : "" });
  }
  function turnPage(next: number) {
    setPage(next);
    directory.current?.scrollIntoView?.({ block: "start" });
    directory.current?.focus({ preventScroll: true });
  }
  return (
    <section className={styles.directory} aria-label="Education directory" ref={directory} tabIndex={-1}>
      <h2 className="sr-only">{k12 ? "K–12 school directory" : "College and university directory"}</h2>
      <div className={styles.controls}>
        <div role="group" aria-label="Education level" className={styles.tabs}>
          <button aria-pressed={!k12} onClick={() => chooseDirectory(false)}>
            Colleges &amp; universities <span>{number(colleges.length)}</span>
          </button>
          <button aria-pressed={k12} onClick={() => chooseDirectory(true)}>
            K–12 schools <span>{number(schools.length)}</span>
          </button>
        </div>
        <div className={styles.views} role="group" aria-label="Directory view">
          <button aria-pressed={!map} aria-label="List view" onClick={() => setMap(false)}><Icon name="list" /> <span>List</span></button>
          <button aria-pressed={map} aria-label="Map view" onClick={() => setMap(true)}><Icon name="map" /> <span>Map</span></button>
        </div>
      </div>
      <div className={styles.filters}>
        <label className={styles.search}>
          <Icon name="search" size={21} />
          <span aria-hidden="true">{k12 ? "Search schools" : "Search colleges"}</span>
          <input ref={search} type="search" aria-label={k12 ? "Search schools" : "Search colleges and universities"}
            placeholder={k12 ? "Search by school, city or neighborhood" : "Search by name, city or subject"}
            value={filters.query} onChange={e => update({ query: e.target.value })} />
        </label>
        <FilterSelect appearance="paper" label="City or town" value={filters.city} options={cities}
          active={!!filters.city} onChange={city => update({ city })} />
        <FilterSelect appearance="paper" label={k12 ? "Grade" : "Institution type"} value={filters.level}
          options={k12 ? gradeOptions : types} active={!!filters.level} onChange={level => update({ level })} />
        <FilterSelect appearance="paper" label="Sector" value={filters.sector} options={sectors}
          active={!!filters.sector} onChange={sector => update({ sector })} />
      </div>
      <div className={styles.info}>
        <p role="status">
          {results.length > pageSize && !map ? `${number(start + 1)}–${number(end)} of ` : ""}
          {number(results.length)} {k12 ? (results.length === 1 ? "school location" : "school locations") :
            (results.length === 1 ? "campus" : "campuses")}
        </p>
        {active && <button className={styles.clear} onClick={clearFilters}>Clear filters <Icon name="close" size={16} /></button>}
        {!k12 && <div className={styles.order}>
          <button className={styles.ivyFilter} aria-pressed={filters.ivy} onClick={() => update({ ivy: !filters.ivy })}>
            {filters.ivy && <Icon name="close" size={15} />}Ivy League
          </button>
          {!map && <FilterSelect appearance="paper" label="Sort colleges" value={order} options={collegeOrder} sortIcon
            onChange={value => { setOrder(value); setPage(0); }} />}
        </div>}
      </div>
      {!k12 && <p className={styles.rankingSource}>
        <a href="https://edurank.org/geo/massachusetts/" target="_blank" rel="noopener noreferrer">EduRank 2026</a>
        {" "}ranks Massachusetts colleges by research, public visibility and alumni impact.{" "}
        <a href="https://edurank.org/methodology/" target="_blank" rel="noopener noreferrer">How it works</a>
      </p>}
      {k12 && <p className={styles.note}>Check enrollment with the school or district. A nearby address doesn’t guarantee a place.</p>}
      {!results.length ? (
        <div className={styles.empty}>
          <h2>No matches found</h2>
          <p>Try another name or widen your search.</p>
          <button onClick={clearFilters}>Show all {k12 ? "schools" : "campuses"} <Icon name="right" /></button>
        </div>
      ) : map ? <EducationMap locations={results} /> : (
        <>
          <ol className={styles.entries} start={start + 1}>
            {results.slice(start, end).map((place, index) => (
              <LocationRow key={place.name + place.address} place={place} position={start + index + 1} />
            ))}
          </ol>
          {results.length > pageSize && (
            <nav className={styles.pages} aria-label="Directory pages">
              <button disabled={!page} onClick={() => turnPage(page - 1)}><Icon name="left" /> Previous</button>
              <span>Page {page + 1} of {Math.ceil(results.length / pageSize)}</span>
              <button disabled={end === results.length} onClick={() => turnPage(page + 1)}>Next <Icon name="right" /></button>
            </nav>
          )}
        </>
      )}
    </section>
  );
}

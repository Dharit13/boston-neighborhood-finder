"use client";

import Image from "next/image";
import Link from "next/link";
import SaveButton from "@/components/saved/SaveButton";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/gallery/Artwork";
import { libraryPasses, museums } from "@/lib/museumGuide";
import { tours } from "@/lib/bostonTours";
import { openings, teaPartyDay } from "@/lib/guideOpenings";
import { formatDay } from "@/lib/sceneDates";
import Bookshop from "./Bookshop";
import { useGuideHash } from "./useGuideHash";
import photos from "./photos.json";
import s from "./Guide.module.css";

const sections = [
  ["new", "What’s new"], ["museums", "Museums"], ["passes", "Free tickets & passes"], ["tours", "Tours"],
] as const;
const slides = [
  ["gardner", "Isabella Stewart Gardner Museum", "Fenway", "gardner", "50% 56%"],
  ["duck", "Boston Duck Tours", "Charles River", "tours", "61% 55%"],
  ["library", "Boston Public Library", "Copley Square", "passes", "50% 68%"],
  ["ica", "Institute of Contemporary Art", "Seaport", "ica", "50% 50%"],
  ["aquarium", "New England Aquarium", "Central Wharf", "aquarium", "50% 62%"],
] as const;

function Cover() {
  const [index, setIndex] = useState(0);
  const [, name, neighborhood, destination] = slides[index];
  return (
    <header className={s.hero}>
      <div className={s.heroInner}>
        <div className={s.title}>
          <h1>Boston<br /> City Guide</h1>
          <p>Find a dinner spot, a night out or a free day at the museum.</p>
          <Link className={s.whereLink} href="/where-to-go">Where to go <Icon name="right" size={19} /></Link>
        </div>
        <figure className={s.postcard}>
          <div className={s.photo}>
            {slides.map(([key, , , , position], i) => (
              <Image key={key} src={`/images/guide/${photos[key].file}`} alt={photos[key].alt}
                aria-hidden={i !== index} fill sizes="(max-width: 700px) 86vw, (max-width: 1640px) 41vw, 660px"
                preload={i === 0} style={{ objectPosition: position, opacity: i === index ? 1 : 0 }} />
            ))}
          </div>
          <figcaption className={s.caption}>
            <a href={`#${destination}`} aria-live="polite"><span>{neighborhood}</span>{name} <Icon name="arrow" size={17} /></a>
            <div className={s.arrows}>
              <button aria-label="Previous photo" onClick={() => setIndex((index + slides.length - 1) % slides.length)}><Icon name="left" size={22} /></button>
              <button aria-label="Next photo" onClick={() => setIndex((index + 1) % slides.length)}><Icon name="right" size={22} /></button>
            </div>
          </figcaption>
        </figure>
      </div>
    </header>
  );
}

function External({ url, children }: { url: string; children: ReactNode }) {
  return <a className={s.action} href={url} target="_blank" rel="noreferrer">{children} <Icon name="arrow" size={16} /></a>;
}

function addressMap(address: string) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address + ", Boston, MA");
}

function Openings({ today, children }: { today: string; children?: ReactNode }) {
  const published = openings.filter(item => item.date <= today).sort((a, b) => b.date.localeCompare(a.date));
  const feature = published.find(item => item.featured) ?? published[0];
  if (!feature) return children;
  const archived = Date.parse(today) - Date.parse(published[0].date) >= 90 * 86_400_000;
  return (
    <>
      {archived && children}
      <section className={s.openings} aria-label={archived ? "Past openings" : "New openings"}>
        <article className={s.feature}>
          <div>
            <p className={s.kicker}>{feature.place} · Opened {formatDay(feature.date)}, {feature.date.slice(0, 4)}</p>
            <h2>{feature.title}{feature.subtitle && <><br /><em>{feature.subtitle}</em></>}</h2>
            <p>{feature.detail}</p>
            <div className={s.actions}><External url={feature.url}>Read the story</External><External url={addressMap(feature.address)}>{feature.address}</External></div>
          </div>
          {feature.featured && <Bookshop />}
        </article>
        <div className={s.recent}>
          <h2>{archived ? "Past openings" : "More openings"}</h2>
          {published.filter(item => item !== feature).map(item => (
            <article key={item.url}>
              <p className={s.kicker}>{formatDay(item.date)}, {item.date.slice(0, 4)} · {item.place}</p>
              <h3><a href={item.url} target="_blank" rel="noreferrer">{item.title} <Icon name="arrow" /></a></h3>
              <p>{item.detail}</p>
              <External url={addressMap(item.address)}>{item.address}</External>
            </article>
          ))}
        </div>
      </section>
      {!archived && children}
    </>
  );
}

function Outings() {
  return (
    <section className={s.outings} aria-label="Self-guided outings">
      <h2>Make a <em>day of it.</em></h2>
      <div>
        <article>
          <p className={s.kicker}><Icon name="urban" /> Downtown to the North End</p>
          <h3>Books, pastries &amp; the red bricks</h3>
          <p>Start at 33 Union Street for a book and a croissant. Cross the Greenway, follow Hanover Street to the <a href="#north-end">North End Historical Museum</a> and finish at Old North Church. Leave this walk for Tuesday through Sunday if you want to go inside the museum.</p>
          <div className={s.actions}>
            <External url="https://www.google.com/maps/dir/?api=1&origin=33+Union+St+Boston+MA&waypoints=3+Prince+St+Boston+MA&destination=Old+North+Church+Boston+MA&travelmode=walking">Walking directions</External>
            <Link className={s.action} href="/scene#local-picks">Cannoli stops <Icon name="right" size={16} /></Link>
          </div>
        </article>
        <article>
          <p className={s.kicker}><Icon name="map" /> Aquarium to the Seaport</p>
          <h3>A harbor view for $2.40</h3>
          <p>Start with an early weekday <a href="#aquarium">Aquarium visit</a>. Take the morning F10 Harbor Loop from Central Wharf to Commonwealth Pier, then walk along the water to the <a href="#ica">ICA</a>. Check the last morning boat before booking. The ferry takes a midday break and runs the other way in the afternoon.</p>
          <div className={s.actions}>
            <External url="https://www.mbta.com/schedules/Boat-F10/timetable">Ferry schedule</External>
            <External url="https://www.mass.gov/news/governor-healey-celebrates-new-mbta-harbor-loop-ferry-service">Stops &amp; fares</External>
          </div>
        </article>
      </div>
    </section>
  );
}

function FreeDay({ today }: { today: string }) {
  if (today > teaPartyDay.date || today < "2026-12-01") return null;
  return (
    <a className={s.freeDay} href={teaPartyDay.url} target="_blank" rel="noreferrer">
      <Icon name="ticket" size={23} /><span><strong>Free on Dec 16</strong> · Boston Tea Party Ships &amp; Museum. Pick up tickets in person at 306 Congress St from 10 AM. Last tour at 4 PM.</span><Icon name="arrow" />
    </a>
  );
}

function MuseumGuide({ passes, selected }: { passes: boolean; selected?: string }) {
  const [filter, setFilter] = useState(passes ? "BPL passes" : "All offers");
  const sorted = [...museums].sort((a,b) => Number(b.id === selected) - Number(a.id === selected));
  const venues = sorted.map(museum => ({
    ...museum,
    offers: museum.offers.filter(offer =>
      filter === "Free only" ? offer.kind === "Free" :
      filter === "BPL passes" ? offer.bpl : filter === "No library card" ? !offer.bpl : true
    ),
  })).filter(museum => museum.offers.length > 0);
  return (
    <>
      {passes ? (
        <section className={s.instructions}>
          <div>
            <p className={s.kicker}>Boston Public Library</p>
            <h2>Borrow a <em>pass.</em></h2>
            <External url={libraryPasses.url}>Check available dates</External>
          </div>
          <ol>{libraryPasses.steps.map(step => <li key={step}>{step}</li>)}</ol>
        </section>
      ) : (
        <div className={s.intro}>
          <h2>Museums <em>&amp; more</em></h2>
          <p>What to see and how to get in for less. <a href="#passes">How do BPL passes work?</a></p>
        </div>
      )}
      <div className={s.filters} role="group" aria-label="Admission type">
        {["All offers", "Free only", "BPL passes", "No library card"].map(option => (
          <button key={option} aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{venues.length} {venues.length === 1 ? "venue" : "venues"} · {filter}</p>
      <section aria-label="Museum admission">
        {venues.map(museum => (
          <article key={museum.id} className={s.museum}>
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className={s.kicker}>{museum.area}</p>
                <SaveButton item={{ id: "museum:" + museum.id, title: museum.name, href: "/guide#" + museum.id, category: "Things to do" }} />
              </div>
              <h3><a href={museum.url} target="_blank" rel="noreferrer">{museum.name} <Icon name="arrow" /></a></h3>
              <p>{museum.highlight}</p>
            </div>
            <div>{museum.offers.map(offer => (
              <a className={s.offer} key={offer.url} href={offer.url} target="_blank" rel="noreferrer">
                <span data-free={offer.kind === "Free"}>{offer.kind}</span>
                <div><strong>{offer.label} <Icon name="arrow" size={16} /></strong><p>{offer.detail}</p></div>
              </a>
            ))}</div>
          </article>
        ))}
      </section>
      <p className={s.note}>Checked December 15, 2026. Follow each offer for eligibility and current availability. <External url="https://www.bpl.org/museum-passes/">BPL pass rules</External></p>
    </>
  );
}

function TourGuide({ selected }: { selected?: string }) {
  const [verdict, setVerdict] = useState("All tours");
  const matches = tours.filter(tour => verdict === "All tours" || tour.verdict === verdict)
    .sort((a, b) => Number(b.id === selected) - Number(a.id === selected));
  return (
    <section>
      <div className={s.intro}><h2>Worth <em>the ride?</em></h2><p>Our take on nine ways to see Boston, from the Charles to the Freedom Trail.</p></div>
      <div className={s.filters} role="group" aria-label="Tour recommendations">
        {["All tours", "Worth it", "Depends", "Skip it"].map(option => (
          <button key={option} aria-pressed={verdict === option} onClick={() => setVerdict(option)}>{option}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{matches.length} {matches.length === 1 ? "tour" : "tours"} · {verdict}</p>
      {matches.map((tour, i) => (
        <details className={s.tour} key={verdict + tour.id} open={i === 0}>
          <summary>
            <span data-verdict={tour.verdict}>{tour.verdict}</span>
            <h3>{tour.name}</h3>
            <small>{tour.duration}</small>
            <Icon name="down" size={22} />
          </summary>
          <div className={s.tourBody}>
            {tour.id === "duck-tours" && <div className={s.duck}><Image src="/images/guide/duck.webp" fill alt={photos.duck.alt} sizes="(max-width: 700px) 90vw, 30vw" /></div>}
            <div>
              <p className={s.kicker}>{tour.area} · {tour.price}</p>
              <p><strong>Go for it. </strong>{tour.worthIt}</p>
              <p><strong>Skip it if </strong>{tour.skipIf.charAt(0).toLowerCase() + tour.skipIf.slice(1)}</p>
              {tour.season && <p className={s.season}>{tour.season}</p>}
              <div className={s.actions}>
                <External url={tour.url}>Plan your visit</External>
                <SaveButton item={{ id: "tour:" + tour.id, title: tour.name, href: "/guide#tour-" + tour.id, category: "Things to do" }} />
                {tour.alternative && <External url={tour.alternative.url}>{tour.alternative.label}</External>}
              </div>
            </div>
          </div>
        </details>
      ))}
      <p className={s.note}>Prices and schedules checked December 15, 2026. Confirm your date and final fare with the operator before booking.</p>
    </section>
  );
}

export default function CityGuide({ today, explore, children }: { today: string; explore: string; children?: ReactNode }) {
  const hash = useGuideHash();
  const museum = museums.find(m => m.id === hash);
  const tour = tours.find(t => "tour-" + t.id === hash);
  const [section, label] = sections.find(([key]) => key === (museum ? "museums" : tour ? "tours" : hash)) ?? sections[0];
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // The fragment above the sticky tabs determines scroll position. Put the
    // keyboard at the destination instead of the invisible fragment marker.
    if (museum || tour || hash === section) content.current?.focus({ preventScroll: true });
  }, [hash, museum, tour, section]);
  return (
    <>
      <Cover />
      <div aria-hidden="true" className={s.anchors}>
        {[...sections.map(([key]) => key), ...museums.map(m => m.id), ...tours.map(t => "tour-" + t.id)].map(key => <span key={key} id={key} />)}
      </div>
      <nav className={s.sections} aria-label="City guide sections">
        <div>
          {sections.map(([key, label]) => (
            <a href={`#${key}`} aria-current={section === key ? "location" : undefined} key={key}>{label}</a>
          ))}
          <Link href="/scene#local-picks">Local picks <Icon name="arrow" /></Link>
        </div>
      </nav>
      <div className={s.content} ref={content} role="region" aria-label={museum?.name ?? label} tabIndex={-1}>
        {section !== "tours" && <FreeDay today={today} />}
        {section === "new" ? <Openings today={today}>{children}</Openings> :
          section === "tours" ? <TourGuide key={hash} selected={tour?.id} /> :
          <MuseumGuide key={hash} passes={section === "passes"} selected={museum?.id} />}
        {(section === "new" || section === "tours") && <Outings />}
      </div>
      <footer className={s.footer}>
        <div>
          <h2>More of <em>Boston</em></h2>
          <div className={s.more}>
            {[[explore, "Neighborhoods"], ["/data", "City Data"], ["/care", "Hospitals & urgent care"], ["/education", "Schools & colleges"], ["/resources", "City resources"], ["/food-halls", "Food halls & courts"], ["/champions", "Champions"], ["/scene", "The Scene"]].map(([url, label]) => (
              <Link href={url} key={url}>{label} <Icon name="right" /></Link>
            ))}
          </div>
          <details><summary>Photography credits</summary>
            <p>Photos via Wikimedia Commons, resized and cropped for display.</p>
            {slides.map(([key, name]) => <p key={key}><a href={photos[key].source}>{name}</a> by {photos[key].author} · <a href={photos[key].licenseUrl}>{photos[key].license}</a></p>)}
          </details>
        </div>
      </footer>
    </>
  );
}

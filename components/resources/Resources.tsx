"use client";

import { toggleItem, useSavedIds } from "@/components/saved/collection";

import { useRef, useState } from "react";
import Image from "next/image";
import { foodHalls, hallPhoto } from "@/lib/foodHalls";
import { Icon } from "@/components/gallery/Artwork";
import { farmersMarkets, greenwaySchedule, publishers, resources, topics, type Topic } from "@/lib/bostonResources";
import type { NewsItem } from "@/lib/types";
import styles from "./Resources.module.css";

const features = [
  {
    label: "Food halls", title: "Food halls & courts", url: "/food-halls",
    detail: `What to order at ${foodHalls.length} spots, from High Street Place to Allston’s Novo Marketplace.`,
    image: hallPhoto.src, alt: hallPhoto.alt,
  },
  {
    label: "Food trucks", title: "Food truck schedule", url: greenwaySchedule,
    detail: "Weekly stops and hours along the Rose Kennedy Greenway.",
    image: "/images/resources/food-truck-boston.jpg", alt: "A brightly lit food truck serving customers in Boston at night",
  },
  {
    label: "Farmers markets", title: "Farmers markets", url: farmersMarkets,
    detail: "Find a neighborhood market and check its seasonal hours.",
    image: "/images/resources/copley-square-market.jpg", alt: "Market tents and produce stands in Copley Square",
  },
];

export function FoodGuide() {
  const [index, setIndex] = useState(0);
  const feature = features[index];
  return (
    <section className={styles.feature} aria-label="Food around Boston">
      {features.map((item, i) => (
        <Image key={item.image} src={item.image} alt={item.alt}
          fill sizes="(max-width: 800px) 94vw, (max-width: 1620px) 53vw, 840px"
          aria-hidden={i !== index} data-current={i === index} preload={i === 0} />
      ))}
      <div className={styles.switch} role="group" aria-label="Food guides">
        {features.map((item, i) => (
          <button key={item.label} aria-pressed={i === index} onClick={() => setIndex(i)}>{item.label}</button>
        ))}
      </div>
      <a href={feature.url} target={feature.url.startsWith("/") ? undefined : "_blank"} rel="noopener noreferrer" aria-label={feature.title}>
        <div aria-live="polite">
          <h2>{feature.title}</h2>
          <p>{feature.detail}</p>
        </div>
        <span><Icon name={feature.url.startsWith("/") ? "right" : "arrow"} size={31} /></span>
      </a>
    </section>
  );
}

const localDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York", month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
});

type Publisher = keyof typeof publishers;
export function LocalNews({ stories }: { stories: Record<Publisher, NewsItem[]> }) {
  const [source, setSource] = useState<Publisher>(stories.WBUR.length ? "WBUR" : "City Hall");
  return (
    <section className={styles.news} aria-labelledby="local-news">
      <div className={styles.sectionHeading}>
        <h2 id="local-news">Local news</h2>
        <div role="group" aria-label="News source" className={styles.switch}>
          {(Object.keys(publishers) as Publisher[]).map(publisher => (
            <button key={publisher} aria-pressed={source === publisher} onClick={() => setSource(publisher)}>
              {publisher}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.stories} aria-live="polite">
        {stories[source].length ? stories[source].map(story => (
          <a key={story.url} href={story.url} target="_blank" rel="noopener noreferrer">
            <div>
              <time dateTime={story.publishedAt}>{localDate.format(new Date(story.publishedAt))}</time>
              <h3>{story.title}</h3>
            </div>
            <Icon name="arrow" size={21} />
          </a>
        )) : <p>Recent headlines are unavailable. Visit {source === "WBUR" ? "WBUR" : "Boston.gov"} for updates.</p>}
      </div>
      <a className={styles.moreNews} href={publishers[source]} target="_blank" rel="noopener noreferrer">
        {source === "WBUR" ? "More from WBUR" : "All city announcements"} <Icon name="arrow" size={17} />
      </a>
    </section>
  );
}


export function ResourceDirectory() {
  const [topic, setTopic] = useState<Topic | "Saved">("City services");
  const [query, setQuery] = useState("");
  const saved = useSavedIds("resource");
  const searchBox = useRef<HTMLInputElement>(null);
  const savedButton = useRef<HTMLButtonElement>(null);
  const cityButton = useRef<HTMLButtonElement>(null);
  function toggleSaved(url: string, button: HTMLButtonElement) {
    if (topic === "Saved" && !search) {
      const row = button.closest("li");
      const neighbor = row?.nextElementSibling ?? row?.previousElementSibling;
      (neighbor?.querySelector("button") ?? savedButton.current)?.focus();
    }
    toggleItem({ id: "resource:" + url });
  }
  function selectTopic(value: typeof topic) {
    setTopic(value);
    setQuery("");
  }
  const search = query.trim().toLowerCase();
  const visible = resources.filter(item => {
    if (!search) return topic === "Saved" ? saved.includes(item.url) : item.topic === topic;
    const terms = [item.title, item.topic, item.detail, item.keywords, item.url.startsWith("/") ? "" : new URL(item.url).hostname].join(" ").toLowerCase();
    return search.split(/\s+/).every(word => terms.includes(word));
  });

  return (
    <section className={styles.directory} aria-labelledby="directory">
      <div className={styles.sectionHeading}>
        <h2 id="directory">Resource directory</h2>
        <label className={styles.search}>
          <Icon name="search" size={21} />
          <input ref={searchBox} type="search" id="resource-search" value={query} aria-label="Search all resources" placeholder="Search all resources"
            onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <div className={styles.topics} role="group" aria-label="Browse resources">
        {topics.map(label => (
          <button key={label} ref={label === "City services" ? cityButton : undefined} aria-pressed={!search && topic === label} onClick={() => selectTopic(label)}>
            {label}
          </button>
        ))}
        <button ref={savedButton} aria-pressed={!search && topic === "Saved"} onClick={() => selectTopic("Saved")}>
          <Icon name="bookmark" size={17} filled={!!saved.length} /> Saved{saved.length ? " " + saved.length : ""}
        </button>
      </div>
      {search && <div className={styles.searchStatus}>
        <span role="status">{visible.length} {visible.length === 1 ? "result" : "results"} across all topics</span>
        <button onClick={() => { setQuery(""); searchBox.current?.focus(); }}>Clear search <Icon name="close" size={17} /></button>
      </div>}
      {visible.length ? (
        <ul className={styles.rows}>
          {visible.map(item => {
            const isSaved = saved.includes(item.url);
            return (
              <li key={item.url}>
                <a href={item.url} target={item.url.startsWith("/") ? undefined : "_blank"} rel="noopener noreferrer">
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                  <Icon name="arrow" size={22} />
                </a>
                <button aria-label={`${isSaved ? "Remove" : "Save"} ${item.title}`} aria-pressed={isSaved}
                  onClick={event => toggleSaved(item.url, event.currentTarget)}>
                  <Icon name="bookmark" size={20} filled={isSaved} />
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className={styles.empty}>
          <h3>{search ? "No resources found" : "No saved links yet"}</h3>
          <p>{search ? "Try a shorter search like “parking” or “MBTA”." : "Use the bookmark beside a resource to keep it here on this device."}</p>
          <button onClick={() => { selectTopic("City services"); cityButton.current?.focus(); }}>Browse city services <Icon name="right" /></button>
        </div>
      )}
    </section>
  );
}

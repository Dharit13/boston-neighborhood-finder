"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/gallery/Artwork";
import { program, stories } from "./archiveStories";
import styles from "./Archive.module.css";

export default function ArchiveFeature() {
  const [index, setIndex] = useState(() => stories.findIndex(story => story.year === 1914));
  const story = stories[index];

  function move(step: number) {
    setIndex(i => (i + step + stories.length) % stories.length);
  }

  function showRecords() {
    const records = document.getElementById("honors-" + story.sport);
    if (records instanceof HTMLDetailsElement) {
      records.open = true;
      records.querySelector("summary")?.focus({ preventScroll: true });
      records.scrollIntoView?.({ block: "start" });
    }
  }

  return (
    <div className={styles.feature}>
      <div className={styles.masthead}>
        <h2 id="archive-heading">More <em>local</em> champions</h2>
        <div className={styles.arrows}>
          <button onClick={() => move(-1)} aria-label="Previous archive story"><Icon name="left" size={24} /></button>
          <button onClick={() => move(1)} aria-label="Next archive story"><Icon name="right" size={24} /></button>
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <article key={story.year} className={styles.spread} aria-labelledby="story-heading">
          <figure className={styles.figure}>
            <div className={styles.photo}>
              <Image src={`/images/champions/archive/${story.image}`} alt={story.caption} fill unoptimized />
              {story.year === 1914 && (
                <a href={program.file} className={styles.program} target="_blank" rel="noopener noreferrer"
                  aria-label="View the original 1914 World Series program">
                  <Image src="/images/champions/archive/1914-program.png" alt={program.caption} width={600} height={708} unoptimized />
                </a>
              )}
            </div>
            <figcaption>{story.caption}</figcaption>
          </figure>
          <div className={styles.story}>
            <div className={styles.headline}>
              <time dateTime={String(story.year)}>{story.year}</time>
              <h3 id="story-heading">{story.heading}</h3>
            </div>
            <p>{story.text}</p>
            <div className={styles.actions}>
              <button onClick={showRecords}>{story.sport} records <Icon name="south" size={17} /></button>
              <a href={story.source} target="_blank" rel="noopener noreferrer">{story.sourceName} <Icon name="arrow" size={16} /></a>
            </div>
          </div>
        </article>
      </div>
      <div className={styles.timeline} role="group" aria-label="Championship stories">
        {stories.map(({ year, team }, i) => (
          <button key={year} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}
            aria-label={`${year} ${team}`}>
            <strong>{year}</strong><span>{team}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/gallery/Artwork";
import { teams, titleCount } from "@/lib/championships";
import styles from "./Champions.module.css";

export default function Champions() {
  const [index, setIndex] = useState(0);
  const [selection, setSelection] = useState(0);
  const team = teams[index];
  const [year, opponent, result, note] = team.titles[selection];
  const football = team.id === "patriots";
  const record = team.id === "red-sox" ? team.source + year : team.source;

  function chooseTeam(next: number) {
    if (next === index) return;
    setIndex((next + teams.length) % teams.length);
    setSelection(0);
  }

  return (
    <>
      <section className={styles.cover} aria-labelledby="champions-heading">
        <h1 id="champions-heading">City of Champions</h1>
        <div className={styles.contents}>
          <p>Four teams, {titleCount} championships since 1903</p>
          <div className={styles.jumps}>
            <a href="#local-teams">Cheer for local teams <Icon name="south" size={17} /></a>
            <a href="#more-champions">Title archive <Icon name="south" size={17} /></a>
          </div>
        </div>
        <div className={styles.teams} role="group" aria-label="Choose a team">
          {teams.map((item, i) => (
            <button key={item.id} className={styles.team} type="button" data-team={item.id}
              aria-pressed={i === index} aria-controls="team-record" onClick={() => chooseTeam(i)}
              aria-label={`${item.name}, ${item.titles.length} championships`}>
              <span className={styles.photo}>
                <Image src={`/images/champions/${item.id}.jpg`} alt={item.photo.alt}
                  fill unoptimized loading="eager" fetchPriority={i === 0 ? "high" : "auto"} />
              </span>
              <span className={styles.club}>
                <span>{item.shortName}</span>
                <span className={styles.total}>{item.titles.length}<small> titles</small></span>
              </span>
            </button>
          ))}
        </div>
        <div className={styles.caption}>
          <div aria-live="polite"><strong>{team.photo.caption}</strong> <span> / {team.photo.credit}</span></div>
          <div className={styles.controls}>
            <button type="button" aria-label="Previous team" onClick={() => chooseTeam(index - 1)}><Icon name="left" size={21} /></button>
            <button type="button" aria-label="Next team" onClick={() => chooseTeam(index + 1)}><Icon name="right" size={21} /></button>
          </div>
        </div>
      </section>
      <section className={styles.record} id="team-record" data-team={team.id} aria-label={team.name + " titles"}>
        <div className={styles.seasons}>
          <h2>{team.name}</h2>
          <p>{football ? "Select an NFL season for the Super Bowl result." : "Select a year for the " + team.final + " result."}</p>
          <div className={styles.years} role="group" aria-label={football ? "Championship seasons" : "Championship years"}>
            {team.titles.map(([season], i) => (
              <button key={season} type="button" aria-pressed={i === selection} onClick={() => setSelection(i)}>{season}</button>
            ))}
          </div>
        </div>
        <div className={styles.result} aria-live="polite" aria-atomic="true">
          <h3>{year + " " + (football ? "NFL season" : team.final)}</h3>
          <div className={styles.score} key={team.id + year}><strong>{result}</strong><span>vs. {opponent}</span></div>
          {note && <p>{note}</p>}
          <div className={styles.links}>
            <Link href={team.href}><Icon name="pin" size={17} />{team.home}<Icon name="arrow" size={15} /></Link>
            <a href={record} target="_blank" rel="noopener noreferrer">{team.league} records <Icon name="arrow" size={15} /></a>
          </div>
        </div>
      </section>
    </>
  );
}

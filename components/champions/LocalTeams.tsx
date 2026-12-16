"use client";

import { toggleItem, useSavedIds } from "@/components/saved/collection";

import Image from "next/image";
import { useRef, useState } from "react";
import { Icon } from "@/components/gallery/Artwork";
import { useRemovalFocus } from "@/components/guide/useRemovalFocus";
import { localTeams } from "@/lib/localTeams";
import Sport from "./Sport";
import styles from "./LocalTeams.module.css";

const filters = ["Women’s teams", "All teams", "My teams"] as const;

function Pennant({ raised }: { raised: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 21V3m0 0 16 5.5L5 14Z" fill={raised ? "currentColor" : "none"} />
    </svg>
  );
}

export default function LocalTeams() {
  const [filter, setFilter] = useState<typeof filters[number]>("Women’s teams");
  const cheering = useSavedIds("team");
  const [notice, setNotice] = useState("");
  const clubs = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const allTeams = useRef<HTMLButtonElement>(null);
  const rememberRemoval = useRemovalFocus(clubs, cheering);

  function switchFilter(next: typeof filters[number]) {
    // When the filters are stuck to the header, show the start of the new list.
    if (clubs.current && tabs.current && clubs.current.getBoundingClientRect().top < tabs.current.getBoundingClientRect().top) {
      clubs.current.scrollIntoView({ block: "start" });
    }
    setFilter(next);
  }


  function cheer(id: string, name: string, index: number) {
    const remove = cheering.includes(id);
    if (filter === "My teams" && remove) rememberRemoval(index);
    const persisted = toggleItem({ id: "team:" + id });
    setNotice(!persisted ? "Your team selections are available for this visit only." :
      remove ? `${name} removed from My teams.` : `You’re cheering for ${name}!`);
  }

  const visible = localTeams.filter(team => {
    if (filter === "Women’s teams") return team.women;
    if (filter === "My teams") return cheering.includes(team.id);
    return true;
  });

  return (
    <section id="local-teams" className={styles.directory} aria-labelledby="local-heading">
      <div className={styles.feature}>
        <div className={styles.intro}>
          <h2 id="local-heading"><span>Cheer for</span> <span>local teams</span></h2>
          <p>Find a game or raise a flag to save your favorites in this browser.</p>
        </div>
        <figure className={styles.frame}>
          <div className={styles.picture}>
            <Image src="/images/champions/fleet.jpg" alt="The Boston Fleet huddle together on the ice." fill unoptimized />
          </div>
          <figcaption>Boston Fleet · PWHL</figcaption>
        </figure>
      </div>
      <div ref={clubs} className={styles.clubs}>
        <div ref={tabs} role="group" aria-label="Show local teams" className={styles.filters}>
          {filters.map(label => (
            <button type="button" key={label} ref={label === "All teams" ? allTeams : undefined}
              aria-pressed={filter === label} onClick={() => switchFilter(label)}>
              {label}{label === "My teams" && cheering.length > 0 && <span>{cheering.length}</span>}
            </button>
          ))}
        </div>
        <span role="status" className="sr-only">{notice}</span>
        {visible.length === 0 ? (
          <div className={styles.empty}>
            <h3>Who are you cheering for?</h3>
            <p>Raise a team’s flag to keep its games handy here.</p>
            <button type="button" data-empty-action onClick={() => { switchFilter("All teams"); allTeams.current?.focus(); }}>
              Browse all teams <Icon name="right" />
            </button>
          </div>
        ) : (
          <ul>
            {visible.map((team, index) => {
              const raised = cheering.includes(team.id);
              return (
                <li key={team.id} className={styles.row}>
                  <span className={styles.sport}><Sport name={team.sport} /></span>
                  <div className={styles.club}>
                    <div className={styles.meta}>{team.women && "Women’s "}{team.sport} · {team.league}</div>
                    <h3>{team.name}</h3>
                    <p>{team.home}</p>
                  </div>
                  <a href={team.schedule} target="_blank" rel="noopener noreferrer"
                    aria-label={`${team.name} ${team.linkLabel?.toLowerCase() ?? "schedule"}`}>
                    {team.linkLabel ?? "Schedule"} <Icon name="arrow" size={16} />
                  </a>
                  <button type="button" data-save-action className={styles.cheer} aria-pressed={raised}
                    aria-label={`Cheer for ${team.name}`}
                    title={raised ? `Remove ${team.name} from My teams` : `Cheer for ${team.name}`}
                    onClick={() => cheer(team.id, team.name, index)}>
                    <Pennant raised={raised} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

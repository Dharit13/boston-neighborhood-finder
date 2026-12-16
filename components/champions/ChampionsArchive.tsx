import { Icon } from "@/components/gallery/Artwork";
import { teams } from "@/lib/championships";
import { otherChampions } from "@/lib/otherChampions";
import ArchiveFeature from "./ArchiveFeature";
import { program, stories } from "./archiveStories";
import Sport from "./Sport";
import styles from "./Archive.module.css";

const categories = {
  championship: "League & national championships",
  cup: "Cups & other honors",
  historic: "Baseball before the World Series",
};
const bySport = [...new Set(otherChampions.map(item => item.sport))].sort().map(sport => {
  const records = otherChampions.filter(item => item.sport === sport);
  const years = [...new Set(records.flatMap(item => item.years))].sort((a, b) => a - b);
  return { sport, records, years };
});
const allYears = bySport.flatMap(group => group.years);
const first = Math.min(...allYears);
const last = Math.max(...allYears);
const axisYears = [1900, 1950, 2000];
const position = (year: number) => (year - first) / (last - first) * 100 + "%";
const licenses = {
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
};

function RecordBook() {
  return (
    <section className={styles.book} aria-labelledby="sport-heading">
      <header className={styles.bookHeader}>
        <h3 id="sport-heading">Honors by sport</h3>
        <p>Each red mark is a winning year. Open a sport for teams, competitions and sources.</p>
      </header>
      <div className={styles.scale} aria-hidden="true">
        <div className={styles.axis}>
          {[first, ...axisYears, last].map(year => <span key={year} style={{ left: position(year) }}>{year}</span>)}
        </div>
      </div>
      {bySport.map(({ sport, records, years }) => (
        <details key={sport} id={`honors-${sport}`} className={styles.discipline}>
          <summary>
            <span className={styles.sportName}>
              <Sport name={sport === "Softball" ? "Baseball" : sport} />{sport}
            </span>
            <span className={styles.plot} aria-hidden="true">
              {axisYears.map(year => <i key={year} style={{ left: position(year) }} />)}
              {years.map(year => <b key={year} style={{ left: position(year) }} />)}
            </span>
            <span className={styles.range}>
              {years[0]}{years.length > 1 && "–" + years.at(-1)}
            </span>
            <span className={styles.cross} aria-hidden="true" />
          </summary>
          <div className={styles.entries}>
            {Object.entries(categories).map(([category, heading]) => {
              const group = records.filter(item => item.category === category);
              return group.length > 0 && (
                <div key={category}>
                  <h4>{heading}</h4>
                  <ul>
                    {group.map(entry => (
                      <li key={entry.team + entry.competition}>
                        <a href={entry.source} target="_blank" rel="noopener noreferrer"
                          aria-label={`${entry.team} · ${entry.competition} source`}>
                          <span className={styles.name}>{entry.team}</span>
                          <span className={styles.competition}>{entry.competition}</span>
                          <strong>{entry.years.join(", ")}</strong>
                          <Icon name="arrow" size={18} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </details>
      ))}
    </section>
  );
}

export default function ChampionsArchive() {
  return (
    <section id="more-champions" className={styles.archive} aria-labelledby="archive-heading">
      <ArchiveFeature />
      <RecordBook />
      <footer className={styles.footer}>
        <details className={styles.credits}>
          <summary>Photo credits</summary>
          <p>Photos via Wikimedia Commons. Images are cropped to fit and may appear in black and white.</p>
          <p>
            <a href="https://commons.wikimedia.org/wiki/File:Boston_Fleet_(54248895241).jpg">Boston Fleet huddle</a>
            {" · Jenn G · "}<a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>
          </p>
          {teams.map(({ photo, id }) => (
            <p key={id}>
              <a href={"https://commons.wikimedia.org/wiki/File:" + photo.file}>{photo.caption}</a>
              {" · "}{photo.credit}{" · "}
              {photo.license === "Public domain" ? photo.license :
                <a href={`https://creativecommons.org/licenses/by/${photo.license}/`}>CC BY {photo.license}</a>}
            </p>
          ))}
          {stories.map(story => (
            <p key={story.file}>
              <a href={"https://commons.wikimedia.org/wiki/File:" + story.file}>{story.team}, {story.year}</a>
              {" · "}{story.credit}{" · "}
              {story.license === "Public domain" ? story.license :
                <a href={licenses[story.license]}>{story.license}</a>}
            </p>
          ))}
          <p><a href={program.file}>1914 World Series program</a> · Harry M. Stevens · Public domain</p>
        </details>
        <a href="#program">Back to top ↑</a>
      </footer>
    </section>
  );
}

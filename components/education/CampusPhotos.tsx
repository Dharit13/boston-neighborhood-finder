"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/gallery/Artwork";
import styles from "./Education.module.css";

const photos = [
  { file: "boston-college-gasson-hall", school: "Boston College", location: "Chestnut Hill", alt: "Gasson Hall framed by trees in autumn" },
  { file: "mit-killian-court", school: "MIT", location: "Cambridge", alt: "The Great Dome across the lawn of Killian Court" },
  { file: "harvard-widener-library", school: "Harvard University", location: "Cambridge", alt: "The steps and columns of Widener Library in Harvard Yard" },
];

function BookSeal() {
  return (
    <svg className={styles.seal} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <path id="seal-upper" d="M 16,60 a 44,44 0 0,1 88,0" />
        <path id="seal-lower" d="M 9,60 a 51,51 0 0,0 102,0" />
      </defs>
      <circle cx="60" cy="60" r="59" fill="currentColor" />
      <g stroke="#172c44">
        <circle cx="60" cy="60" r="55" strokeWidth="1.2" />
        <circle cx="60" cy="60" r="37" />
        <circle cx="60" cy="60" r="34" strokeWidth=".6" />
        <path d="M60 49q-9-7-20-5v26q11-2 20 5 9-7 20-5V44q-11-2-20 5v26M36 49v25q10-1 21 4h6q11-5 21-4V49" strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M45 51q5 0 10 3m-10 3q5 0 10 3m-10 3q5 0 10 3m20-15q-5 0-10 3m10 3q-5 0-10 3m10 3q-5 0-10 3" strokeWidth="1.4" />
      </g>
      <g fill="#172c44">
        <text textAnchor="middle"><textPath href="#seal-upper" startOffset="50%">GREATER BOSTON</textPath></text>
        <text textAnchor="middle"><textPath href="#seal-lower" startOffset="50%">MASSACHUSETTS</textPath></text>
        <path d="m13 55 1.6 3.4 3.6.5-2.6 2.6.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.6 3.6-.5zM107 55l1.6 3.4 3.6.5-2.6 2.6.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.6 3.6-.5z" />
      </g>
    </svg>
  );
}

export default function CampusPhotos() {
  const [current, setCurrent] = useState(0);
  const photo = photos[current];
  const step = (amount: number) => setCurrent(index => (index + amount + photos.length) % photos.length);
  return (
    <div className={styles.photos}>
      <figure className={styles.print} aria-label="Campus photographs">
        <div className={styles.picture}>
          {photos.map((item, i) => (
            <Image key={item.file} src={`/images/education/${item.file}.jpg`} alt={item.alt}
              fill sizes="(max-width: 700px) 88vw, (max-width: 1600px) 42vw, 690px"
              aria-hidden={i !== current} data-current={i === current} preload={i === 0} />
          ))}
        </div>
        <figcaption>
          <span aria-live="polite" aria-atomic="true">{photo.school}<small>{photo.location}</small></span>
          <button onClick={() => step(-1)} aria-label="Previous campus photo"><Icon name="left" size={21} /></button>
          <button onClick={() => step(1)} aria-label="Next campus photo"><Icon name="right" size={21} /></button>
        </figcaption>
      </figure>
      <BookSeal />
    </div>
  );
}

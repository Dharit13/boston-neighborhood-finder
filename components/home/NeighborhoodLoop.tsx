import { Fragment } from "react";
import Link from "next/link";
import { Icon } from "@/components/gallery/Artwork";
import PhotoTrail from "./PhotoTrail";
import s from "./Home.module.css";
import styles from "./NeighborhoodLoop.module.css";

const sides = [
  [
    ["North End", "north-end"], ["Fenway", "fenway-kenmore"], ["Harvard Square", "cambridge-harvard"],
    ["East Boston", "east-boston"], ["Jamaica Plain", "jamaica-plain"], ["Seaport", "seaport"],
  ],
  [
    ["Beacon Hill", "beacon-hill"], ["Allston", "allston"], ["Davis Square", "somerville-davis"],
    ["Back Bay", "back-bay"], ["South End", "south-end"], ["Charlestown", "charlestown"],
  ],
];

export default function NeighborhoodLoop({ explore, images }: { explore: string; images: string[] }) {
  return (
    <div className={s.end}>
      <PhotoTrail images={images} />
      <svg className={styles.band} viewBox="0 0 1100 458" role="group" aria-label="Neighborhood guides">
        <defs>
          <path id="loop" d="M550 229 C745 13 848 19 934 67 C1110 166 1049 423 863 416 C604 407 465 28 231 41 C34 52 -2 322 166 391 C312 454 439 352 550 229Z" />
        </defs>
        <use href="#loop" fill="none" stroke="#ff663b" strokeWidth="68" />
        {/* Center each run on its half of the path, clearing the button at both crossings. */}
        {sides.map((side, i) => (
          <text key={i} dy="12" textLength="1000" lengthAdjust="spacingAndGlyphs" textAnchor="middle">
            <textPath href="#loop" startOffset={i === 0 ? "25%" : "75%"}>
              {side.map(([label, id], j) => (
                <Fragment key={id}>
                  {j > 0 && <tspan aria-hidden="true"> ✦ </tspan>}
                  <Link href={"/neighborhood/" + id} prefetch={false} role="link" aria-label={label}>{label}</Link>
                </Fragment>
              ))}
            </textPath>
          </text>
        ))}
      </svg>
      <Link href={explore}><Icon name="arrow" size={28}/>Explore all<br/>44 areas</Link>
    </div>
  );
}

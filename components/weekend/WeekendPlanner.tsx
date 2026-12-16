"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/gallery/Artwork";
import FilterSelect from "@/components/gallery/FilterSelect";
import SaveButton from "@/components/saved/SaveButton";
import { formatDay } from "@/lib/sceneDates";
import {
  createWeekend, subwayFare, weekendHref, weekendLabel, type WeekendDay, type WeekendRoute,
} from "@/lib/weekend";
import s from "./Weekend.module.css";

const money = (amount: number) => "$" + amount.toFixed(Number.isInteger(amount) ? 0 : 2);
const dayNames = ["Saturday", "Sunday"];
const budgets = [{ value: "low", label: "Under $30" }, { value: "regular", label: "Up to $60" }] as const;
const paces = [{ value: "easy", label: "3 stops" }, { value: "full", label: "4 stops" }] as const;

function Schedule({ day, index }: { day: WeekendDay; index: number }) {
  const label = dayNames[index];
  return (
    <article className={s.day} id={label.toLowerCase()}>
      <header>
        <div className={s.dayMeta}>
          <time dateTime={day.date}>{label} · {formatDay(day.date)}</time>
          <span>About {money(day.cost)}</span>
        </div>
        <h2>{day.area}</h2>
        <p><span className={s.transit} aria-hidden="true">T</span>{day.line} to {day.station}</p>
      </header>
      <ol className={s.schedule}>
        {day.stops.map(stop => (
          <li key={stop.name}>
            <p className={s.walk}><strong>{stop.time}</strong> · ~{stop.walk} min walk</p>
            <div className={s.stopTitle}>
              <h3>{stop.name}</h3><span>{stop.price ? money(stop.price) : "Free"}</span>
            </div>
            <p>{stop.note}</p>
            <div className={s.links}>
              <a href={stop.url} target="_blank" rel="noopener noreferrer">{stop.action} <span aria-hidden="true">↗</span></a>
              <a href={"https://www.google.com/maps/search/?" + new URLSearchParams({ api: "1", query: stop.address })}
                target="_blank" rel="noopener noreferrer">
                <Icon name="pin" size={16}/>{stop.address.replace(/, MA$/, "")}
              </a>
            </div>
          </li>
        ))}
      </ol>
      <footer>
        <p>{day.exit}</p>
        <a href={day.walk} target="_blank" rel="noopener noreferrer">
          <Icon name="map" size={19}/> Map {label}’s walk <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </article>
  );
}

function CopyPlan({ href }: { href: string }) {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");
  async function copy() {
    try {
      await navigator.clipboard.writeText(new URL(href, window.location.origin).href);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }
  return (
    <>
      <button type="button" className={s.copy} onClick={copy} aria-live="polite">
        {status === "copied" ? "Link copied" : "Copy plan link"}
      </button>
      {status === "manual" && <input aria-label="Copy this plan URL" readOnly onFocus={event => event.target.select()}
        value={new URL(href, window.location.origin).href} />}
    </>
  );
}

export default function WeekendPlanner({ routes, dates, today }: { routes: WeekendRoute[]; dates: string[]; today: string }) {
  const query = useSearchParams();
  const plan = createWeekend(routes, query, dates[0]);
  const { days, options, total } = plan;
  const range = weekendLabel(plan.date);
  const datesToShow = dates.includes(plan.date) ? dates : [plan.date, ...dates];
  const item = {
    id: plan.id, title: days[0].area + " & " + days[1].area,
    detail: [range, days[0].stops.length + " stops a day", money(total) + " per person"].join(" · "),
    href: plan.href, category: "Weekend plan", image: days[0].photo.src,
  };

  function change(next: Partial<typeof options>) {
    // Selecting the other day’s theme swaps the two walks rather than duplicating stops.
    const selected = { ...options, ...next };
    if (next.sat === options.sun) selected.sun = options.sat;
    if (next.sun === options.sat) selected.sat = options.sun;
    window.history.replaceState(null, "", weekendHref(selected));
  }

  return (
    <main className={s.page}>
      <section className={s.hero} aria-labelledby="weekend-title">
        <header>
          <h1 id="weekend-title">Plan my<br/> weekend</h1>
          <p>Pick two walks, set a budget and take the T. Each day starts at a station.</p>
          <FilterSelect label="Choose a weekend" appearance="paper" value={plan.date}
            options={datesToShow.map(date => ({ value: date, label: weekendLabel(date) }))}
            onChange={date => change({ date })} />
        </header>
        <div className={s.photos}>
          {days.map((day, index) => (
            <a key={day.id} href={"#" + dayNames[index].toLowerCase()} className={s.postcard}>
              <div><Image src={day.photo.src} alt={day.photo.alt} fill sizes="(max-width: 720px) 48vw, 25vw" /></div>
              <span><b>{dayNames[index].slice(0, 3)}</b> {day.area}</span>
            </a>
          ))}
        </div>
      </section>
      <div className={s.controls} role="group" aria-label="Customize your weekend">
        {(["sat", "sun"] as const).map((key, index) => (
          <div key={key}>
            <span>{dayNames[index]}</span>
            <FilterSelect label={dayNames[index] + " interest"} value={options[key]} appearance="paper"
              options={routes.map(route => ({ value: route.id, label: route.theme }))}
              onChange={id => change({ [key]: id })} />
          </div>
        ))}
        <div>
          <span>Daily budget</span>
          <FilterSelect label="Daily budget per person" value={options.budget} appearance="paper" options={budgets}
            onChange={budget => change({ budget })} />
        </div>
        <div>
          <span>Daily pace</span>
          <FilterSelect label="Daily pace" value={options.pace} appearance="paper" options={paces}
            onChange={pace => change({ pace })} />
        </div>
      </div>
      <div className={s.summary}>
        <div role="status" aria-atomic="true">
          <span className={s.srOnly}>{range}. {item.title}. {days[0].stops.length} stops each day. </span>
          <strong>{money(total)}</strong> per person for both days
        </div>
        <div className={s.actions}>
          <SaveButton className={s.save} item={item}/>
          <CopyPlan href={plan.href} key={plan.id} />
          <Link href="/my-boston">My Boston <Icon name="right" size={17}/></Link>
        </div>
      </div>
      <p className={s.note}>
        {days[1].date < today && <strong>This plan is for an earlier weekend. Pick a new date above. </strong>}
        Estimates include food, admission and two <a href="https://www.mbta.com/fares/subway-fares">{money(subwayFare)} T rides</a> a day.
        Shopping is extra. Check hours and showtimes before leaving, especially on holidays.
      </p>
      <div className={s.days}>
        {days.map((day, index) => <Schedule key={day.id} day={day} index={index} />)}
      </div>
      <footer className={s.footer}>
        <nav aria-label="Before your weekend">
          <Link href="/today">Weather &amp; T alerts</Link>
          <Link href="/guide#passes">Museum passes</Link>
          <a href="https://www.mbta.com/trip-planner">MBTA trip planner ↗</a>
        </nav>
        <details>
          <summary>Costs &amp; photo credits</summary>
          <p>Prices are estimates for one adult in US dollars. Food allowances and walking times are approximate. The first walk starts at the station. Check <a href="https://brattlefilm.org/about/policies/">Brattle</a> and <a href="https://coolidge.org/plan-your-visit/ticket-prices">Coolidge</a> for screening prices. Photos are cropped for display.</p>
          {days.map(({ id, area, photo }) => <p key={id}>
            <a href={photo.source}>{area}</a> by {photo.author} · <a href={photo.licenseUrl}>{photo.license}</a>
          </p>)}
        </details>
      </footer>
    </main>
  );
}

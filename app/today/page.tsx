import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { Suspense } from "react";
import { Icon } from "@/components/gallery/Artwork";
import SaveButton from "@/components/saved/SaveButton";
import Charles from "@/components/today/Charles";
import Refresh from "@/components/today/Refresh";
import s from "@/components/today/Today.module.css";
import { getBikes, getGas, getService, getWeather, gasRegion, localHeadlines, todaySources } from "@/lib/today";
import { cityEvents } from "@/lib/cityEvents";
import { cityHallSources, getCityHallEvents } from "@/lib/cityHallEvents";
import { bostonDate, formatDay, upcoming } from "@/lib/sceneDates";
import { getResourceNews } from "@/lib/resourceNews";
import { publishers } from "@/lib/bostonResources";

export const metadata: Metadata = {
  title: "Boston Today — Weather, gas prices, transit, events & news",
  description: "Check Logan weather, regular gas prices, available bikes, MBTA disruptions and local headlines, then find something to do in Greater Boston.",
};

const clock = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit", timeZoneName: "short" });

function Time({ iso }: { iso: string }) {
  const date = new Date(iso);
  const day = bostonDate(date);
  return <time dateTime={iso}>{day !== bostonDate() && formatDay(day) + " · "}{clock.format(date)}</time>;
}

function Missing({ href, label }: { href: string; label: string }) {
  return <><p className={s.unavailable}>Update unavailable</p><a href={href}>{label} <Icon name="arrow" /></a></>;
}

async function Weather() {
  const reading = await getWeather();
  if (!reading) return <Missing href={todaySources.weather} label="Boston forecast" />;
  return <>
    <p className={s.value}>{reading.temperatureF}°<span>F</span></p>
    <p>{[reading.conditions, reading.windMph === null ? "" : reading.windMph ? `Wind ${reading.windMph} mph` : "Calm winds"].filter(Boolean).join(" · ")}</p>
    <a href={todaySources.observations}>NWS at Logan · <Time iso={reading.weatherTime} /> <Icon name="arrow" size={16} /></a>
  </>;
}

async function Fuel() {
  const reading = await getGas();
  if (!reading) return <Missing href={todaySources.gas} label="AAA fuel prices" />;
  const change = reading.weekAgo === null ? null : Math.round((reading.gasPrice - reading.weekAgo) * 100);
  return <>
    <p className={s.value}>${reading.gasPrice.toFixed(2)}<span>/gal</span></p>
    <p>{change === null ? "Average price per gallon" : change === 0 ? "Flat since last week" :
      `${Math.abs(change)}¢ ${change < 0 ? "less" : "more"} than last week`}</p>
    <a href={todaySources.gas}>AAA · {gasRegion} · <time dateTime={reading.gasDate}>{formatDay(reading.gasDate)}</time> <Icon name="arrow" size={16} /></a>
  </>;
}

async function Bikes() {
  const reading = await getBikes();
  if (!reading) return <Missing href={todaySources.bikes} label="Bike station map" />;
  return <>
    <p className={s.value}>{reading.bikes.toLocaleString("en-US")}</p>
    <p>Across {reading.stations} open stations</p>
    <a href={todaySources.bikes}>Station map · <Time iso={reading.updated} /> <Icon name="arrow" size={16} /></a>
  </>;
}

async function Service() {
  const alerts = await getService();
  if (!alerts) return <p className={s.notice}>Service alerts couldn’t load. Check the MBTA before you leave.</p>;
  if (!alerts.length) return <p className={s.notice}>No major subway or Silver Line disruptions reported.</p>;
  return <ul className={s.alerts}>
    {alerts.map(alert => <li key={alert.id}>
      <details>
        <summary>
          <span className={s.lines}>{alert.routes.map(line => <span data-line={line} key={line}>
            {line === "mattapan" ? "Mattapan" : line[0].toUpperCase() + line.slice(1) + " Line"}
          </span>)}<Icon name="down" size={21} /></span>
          {alert.routes.length === 1 ? alert.header.replace(new RegExp("^" + alert.routes[0] + " Line:\\s*", "i"), "") : alert.header}
        </summary>
        {alert.description !== alert.header && <p>{alert.description}</p>}
        <a href={todaySources.service}>View MBTA alerts <Icon name="arrow" size={16} /></a>
      </details>
    </li>)}
  </ul>;
}

async function Events({ today }: { today: string }) {
  const city = await getCityHallEvents(today);
  const picks = upcoming(cityEvents, today).map(event => ({
    id: "scene:" + event.id, title: event.title, href: event.url, day: event.next,
    when: event.when, detail: event.venue + " · " + event.price,
  }));
  const exhibitions = city.filter(event => event.endDate);
  const listings = city.filter(event => !event.endDate);
  // Leave space for individual events even during multi-month exhibitions.
  const civic = [...listings, ...exhibitions.slice(0, 1)].map(event => ({
    id: "where:" + [event.name, event.date, event.url, event.time].join("|"),
    title: event.name, href: event.url, day: event.date < today ? today : event.date,
    when: event.time, until: event.endDate, detail: event.venue,
  }));
  const events = [...picks, ...civic]
    .sort((a, b) => a.day.localeCompare(b.day)).slice(0, 5);
  if (!events.length) return <p className={s.notice}>Check <a href={cityHallSources.events}>Boston’s calendar</a> for the next listings.</p>;
  return <ul className={s.events}>
    {events.map(event => {
      const day = "until" in event && event.until && event.day === today
        ? "Through " + formatDay(event.until) : event.day === today ? "Today" : formatDay(event.day);
      return <li key={event.id}>
        <a href={event.href}>
          <span className={s.when}>{[day, event.when].filter(Boolean).join(" · ")}</span>
          <h3>{event.title} <Icon name="arrow" size={19} /></h3>
          <span>{event.detail}</span>
        </a>
        <SaveButton item={{ id: event.id, title: event.title, category: "Events", href: event.href,
          detail: [formatDay(event.day), event.when, event.detail].filter(Boolean).join(" · ") }} />
      </li>;
    })}
  </ul>;
}

async function Headlines() {
  const stories = localHeadlines(await getResourceNews());
  if (!stories.length) return <p className={s.notice}>Headlines couldn’t load. Read <a href={publishers.WBUR}>WBUR</a> or <a href={publishers["City Hall"]}>City Hall news</a>.</p>;
  return <ul className={s.news}>
    {stories.map(story => <li key={story.url}>
      <a href={story.url}>
        <span>{story.source} · {formatDay(bostonDate(new Date(story.publishedAt)))} · <Time iso={story.publishedAt}/></span>
        <h3>{story.title} <Icon name="arrow" size={20} /></h3>
      </a>
    </li>)}
  </ul>;
}

function Loading() {
  return <p role="status" className={s.loading}>Checking for updates…</p>;
}

export default async function TodayPage() {
  await connection();
  const today = bostonDate();
  return <main className={s.page}>
    <header className={s.sky}>
      <div className={s.wrap}>
        <div className={s.dateline}>
          <time dateTime={today}>{formatDay(today, true)}</time>
          <Refresh />
        </div>
        <div className={s.title}><h1>Boston Today</h1><Charles /></div>
        <div className={s.metrics}>
          <section><h2><a href={todaySources.weather} title="Boston forecast">Weather <Icon name="arrow" size={18} /></a></h2><Suspense fallback={<Loading />}><Weather /></Suspense></section>
          <section><h2>Regular gas</h2><Suspense fallback={<Loading />}><Fuel /></Suspense></section>
          <section><h2>Bikes available</h2><Suspense fallback={<Loading />}><Bikes /></Suspense></section>
        </div>
      </div>
    </header>
    <div className={s.wrap}>
      <div className={s.columns}>
        <section id="service">
          <div className={s.heading}><h2>On the T</h2><a href={todaySources.service}>All alerts <Icon name="arrow" /></a></div>
          <p className={s.caption}>Active subway and Silver Line disruptions</p>
          <Suspense fallback={<Loading />}><Service /></Suspense>
        </section>
        <section id="events">
          <div className={s.heading}><h2>What’s on</h2><Link href="/scene">The Scene <Icon name="right" /></Link></div>
          <p className={s.caption}>Today and coming up around Boston</p>
          <Suspense fallback={<Loading />}><Events today={today} /></Suspense>
        </section>
      </div>
      <section id="headlines">
        <div className={s.heading}><h2>Local headlines</h2><Link href="/resources">Resources <Icon name="right" /></Link></div>
        <Suspense fallback={<Loading />}><Headlines /></Suspense>
      </section>
      <footer className={s.footer}>
        <details>
          <summary>Sources and update times</summary>
          <p>All times are local to Boston. We check <a href={todaySources.observations}>Logan observations</a> every 10 minutes and <a href={todaySources.gas}>AAA’s Boston metro average</a> hourly. AAA publishes a daily price for regular gasoline on the Massachusetts side of the metro area.</p>
          <p><a href={todaySources.stations}>Regional bike availability</a> and <a href={todaySources.service}>MBTA alerts</a> refresh every two minutes. Station totals cover the whole bike-share network. Alerts include up to 10 current service changes, with the most severe first. See the MBTA for accessibility, bus and rail updates.</p>
          <p><Link href="/scene">The Scene</Link> and <a href={cityHallSources.events}>Boston.gov</a> supply events. Check venue hours and ticket availability before leaving. Headlines from <a href={publishers.WBUR}>WBUR</a> and <a href={publishers["City Hall"]}>City Hall</a> refresh every 15 minutes.</p>
        </details>
        <Link href="/weekend">Plan my weekend <Icon name="right" /></Link>
      </footer>
    </div>
  </main>;
}

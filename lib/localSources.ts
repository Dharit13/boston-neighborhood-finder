import { load, type CheerioAPI } from "cheerio/slim";
import { bostonDate } from "./sceneDates";

const bazaarCalendar = "0049eb620d70e2b7325f7ee3f5fa2ef446ee798ebb6206bd18c8f82109c1f02b%40group.calendar.google.com";
const marketFeed = "https://calendar.google.com/calendar/ical/" + bazaarCalendar + "/public/basic.ics";

export const sourceUrls = {
  legacy: "https://www.boston.gov/departments/small-business/legacy-business-program",
  films: "https://coolidge.org/programs/after-midnite",
  trail: "https://www.thefreedomtrail.org/trail-sites",
  markets: "https://calendar.google.com/calendar/embed?src=" + bazaarCalendar + "&ctz=America%2FNew_York",
  brattle: "https://brattlefilm.org/",
};

export type LocalSources = {
  legacy: { name: string; neighborhood: string; year: number }[];
  films: { name: string; url: string; date: string }[];
  trail: { name: string; url: string }[];
  markets: { name: string; date: string; time: string; location: string }[];
  brattle: { name: string; date: string; time: string; url: string }[];
};

const clean = (value: string) => value.replace(/\u200b/g, "").replace(/\s+/g, " ").trim();

const paths = { films: "/films/", trail: "/trail-sites/", brattle: "/movies/" };

function detailLink(source: keyof typeof paths, href?: string) {
  if (!href || typeof href !== "string") return;
  const base = new URL(sourceUrls[source]);
  try {
    const url = new URL(href, base);
    if (url.origin === base.origin && !url.username && !url.password && url.pathname.startsWith(paths[source])) {
      return url.href;
    }
  } catch { /* Ignore malformed links without losing the other listings. */ }
}

function legacyWinners($: CheerioAPI) {
  const winners: LocalSources["legacy"] = [];
  $(".dr").each((_, drawer) => {
    const match = clean($(drawer).find(".dr-t").text()).match(/^(20\d\d) Winners$/i);
    if (!match) return;
    // The city also lists selection criteria inside the annual drawers.
    $(drawer).find(".dr-c h5 + ul, .dr-c address + ul").each((_, list) => {
      const neighborhood = clean($(list).prev().text()).toLowerCase().replace(/\b[a-z]/g, c => c.toUpperCase());
      if (!neighborhood) return;
      $(list).children("li").each((_, row) => {
        const name = clean($(row).text());
        if (name) winners.push({ name, neighborhood, year: Number(match[1]) });
      });
    });
  });
  return winners;
}

// Coolidge publishes a weekday and M/D without a year. Check both to avoid
// rolling a stale screening into next year's listings or normalizing Feb 30.
function screeningDate(value: string, weekday: string, today: string) {
  if (!/^\d{1,2}\/\d{1,2}$/.test(value)) return;
  const [month, day] = value.split("/").map(Number);
  const [year, currentMonth] = today.split("-").map(Number);
  const date = new Date(Date.UTC(year + Number(month < currentMonth), month - 1, day));
  if (date.getUTCMonth() + 1 !== month || date.getUTCDate() !== day) return;
  if (date.toUTCString().slice(0, 3) !== weekday) return;
  const iso = date.toISOString().slice(0, 10);
  if (iso >= today) return iso;
}

function screenings($: CheerioAPI, today: string) {
  const films: LocalSources["films"] = [];
  $(".film-card__title").each((_, card) => {
    const link = $(card).find("h2 a").first();
    const name = clean(link.text());
    const url = detailLink("films", link.attr("href"));
    if (!name || !url) return;
    // Only use dates the venue actually prints, including the ends of a run.
    for (const label of $(card).find(".datepicker__date").toArray()) {
      const date = screeningDate(clean($(label).text()), clean($(label).siblings(".datepicker__day").text()), today);
      if (date) {
        films.push({ name, url, date });
        break;
      }
    }
  });
  return films.sort((a, b) => a.date.localeCompare(b.date));
}

function trailSites($: CheerioAPI) {
  const trail: LocalSources["trail"] = [];
  $("h2 a.listing-header").each((_, link) => {
    const name = clean($(link).text());
    const url = detailLink("trail", $(link).attr("href"));
    if (name && url) trail.push({ name, url });
  });
  return trail;
}

const clock = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" });

function bostonStart(iso: string, today: string) {
  const start = new Date(iso);
  if (!Number.isFinite(start.getTime())) return;
  const date = bostonDate(start);
  if (date >= today) return { date, time: clock.format(start).replace(":00 ", " ") };
}

function markets(calendar: string, today: string) {
  const listings: LocalSources["markets"] = [];
  // Unfold iCalendar continuation lines. Only standalone UTC events have an
  // unambiguous date without expanding recurrence rules or local time zones.
  const unfolded = calendar.replace(/\r?\n[ \t]/g, "");
  for (const [, event] of unfolded.matchAll(/^BEGIN:VEVENT\r?\n([\s\S]*?)^END:VEVENT/gm)) {
    if (!/^STATUS:CONFIRMED$/m.test(event) || /^(RRULE|RDATE|RECURRENCE-ID)[:;]/m.test(event)) continue;
    const start = event.match(/^DTSTART:(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/m);
    if (!start) continue;
    const [, year, month, day, hour, minute, second] = start;
    const when = bostonStart(year + "-" + month + "-" + day + "T" + hour + ":" + minute + ":" + second + "Z", today);
    if (!when) continue;
    const field = (value = "") => clean(value.replace(/\\([,;\\])/g, "$1"));
    const name = field(event.match(/^SUMMARY:(.+)$/m)?.[1]);
    const location = field(event.match(/^LOCATION:(.+)$/m)?.[1]);
    if (name && location) listings.push({ name, location, ...when });
  }
  return listings.sort((a, b) => a.date.localeCompare(b.date));
}

type BrattleNode = {
  "@type": string; "@id": string; name: string; url: string;
  eventStatus: string; startDate: string; workPresented?: { "@id": string };
};

function brattleShows($: CheerioAPI, today: string) {
  const nodes: BrattleNode[] = [];
  $('script[type="application/ld+json"]').each((_, script) => {
    try {
      const graph = JSON.parse($(script).text())?.["@graph"];
      if (Array.isArray(graph)) nodes.push(...graph.filter(node => node && typeof node === "object"));
    } catch { /* A separate metadata block may still contain the schedule. */ }
  });
  const movies = new Map(nodes.filter(n => n["@type"] === "Movie" && n["@id"]).map(n => [n["@id"], n]));
  const shows: LocalSources["brattle"] = [];
  for (const event of nodes) {
    if (event["@type"] !== "ScreeningEvent" || event.eventStatus !== "https://schema.org/EventScheduled") continue;
    const film = movies.get(event.workPresented?.["@id"] ?? "");
    const url = detailLink("brattle", film?.url);
    if (!url || typeof film?.name !== "string" || !clean(film.name)) continue;
    const when = bostonStart(event.startDate, today);
    if (when) shows.push({ name: clean(film.name), url, ...when });
  }
  return shows;
}

async function read<T>(url: string, parse: (body: string) => T[]): Promise<T[]> {
  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 }, signal: AbortSignal.timeout(3500), redirect: "error",
    });
    if (!response.ok) return [];
    return parse(await response.text());
  } catch {
    return [];
  }
}

function readPage<T>(url: string, parse: ($: CheerioAPI) => T[]) {
  return read(url, body => {
    const $ = load(body);
    $('script:not([type="application/ld+json"]), style, template, [hidden]').remove();
    return parse($);
  });
}

export async function getLocalSources(today: string): Promise<LocalSources> {
  const [legacy, films, trail, marketsFeed, brattle] = await Promise.all([
    readPage(sourceUrls.legacy, legacyWinners),
    readPage(sourceUrls.films, $ => screenings($, today)),
    readPage(sourceUrls.trail, trailSites),
    read(marketFeed, text => markets(text, today)),
    readPage(sourceUrls.brattle, $ => brattleShows($, today)),
  ]);
  return { legacy, films, trail, markets: marketsFeed, brattle };
}

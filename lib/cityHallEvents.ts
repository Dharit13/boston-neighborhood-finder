import { load, type CheerioAPI } from "cheerio/slim";

export type CityHallEvent = {
  name: string;
  date: string;
  time?: string;
  venue: string;
  url: string;
  endDate?: string;
};

const city = "https://www.boston.gov";
export const cityHallSources = {
  events: city + "/events",
  downtown: city + "/events?field_multiple_neighborhoods_target_id%5B%5D=221",
  plaza: city + "/departments/arts-and-culture/city-hall-plaza-events-and-programs",
  galleries: city + "/departments/arts-and-culture/city-hall-galleries",
};

const clean = (text: string) => text.replace(/&#0*39;/g, "’").replace(/\s+/g, " ").trim();

// Boston.gov prints local calendar dates, not UTC timestamps.
function calendarDate(value: string) {
  const parts = value.match(/^([A-Za-z]{3,9})\.? (\d{1,2}),? (20\d{2})$/);
  if (!parts) return;
  const month = "jan feb mar apr may jun jul aug sep oct nov dec".split(" ").indexOf(parts[1].slice(0, 3).toLowerCase());
  if (month < 0) return;
  const date = new Date(Date.UTC(Number(parts[3]), month, Number(parts[2])));
  if (date.getUTCMonth() === month) return date.toISOString().slice(0, 10);
}

function cityLink(href?: string) {
  if (!href) return;
  try {
    const url = new URL(href, city);
    if (url.origin === city && !url.username && !url.password &&
      /^\/(node\/\d+\/?$|calendar\/[^/]|departments\/arts-and-culture\/[^/])/.test(url.pathname)) return url.href;
  } catch { /* Skip a malformed link without dropping other listings. */ }
}

function calendar($: CheerioAPI, today: string) {
  const events: CityHallEvent[] = [];
  $("article.calendar-listing-wrapper").each((_, item) => {
    const listing = $(item);
    const date = calendarDate(clean(listing.closest(".views-row").prevAll(".listing-group-title").first().text()));
    const name = clean(listing.find(".teaser .title").text());
    const url = cityLink(listing.find(".event-details a.button").last().attr("href"));
    if (!date || date < today || !name || !url || /\bcancell?ed\b/i.test(name)) return;
    // Keep the venue check scoped to the street block. Every page has City Hall in its footer.
    const street = clean(listing.find('[itemprop="streetAddress"]').text());
    if (!/\b(?:(?:Boston )?City Hall (?:Plaza|Square|Sq\b)|Boston City Hall\b|(?:One|1) City Hall\b|Civic Pavilion\b)/i.test(street)) return;
    const venue = /Civic Pavilion/i.test(street) ? "Civic Pavilion" :
      /City Hall Plaza/i.test(street) ? "City Hall Plaza" : "Boston City Hall";
    const time = clean(listing.find(".time-range").text())
      .replace(/(\d)\s*(am|pm)\b/gi, (_, digit, period) => digit + " " + period.toUpperCase())
      .replace(/\s*-\s*/g, "–");
    events.push({ name, date, time: time || undefined, venue, url });
  });
  return events;
}

function exhibitions($: CheerioAPI, today: string) {
  const shows: CityHallEvent[] = [];
  $(".paragraphs-item-grid-of-cards").each((_, section) => {
    const heading = clean($(section).find(".sh-title").first().text());
    const range = heading.match(/^Exhib(?:its|itions)\s*\|\s*(.+?)\s*[-–—]\s*(.+)$/i);
    if (!range) return;
    const date = calendarDate(range[1]);
    const endDate = calendarDate(range[2]);
    if (!date || !endDate || endDate < today || endDate < date) return;
    $(section).find("a.cd").each((_, card) => {
      const name = clean($(card).find(".cd-st").text());
      const venue = clean($(card).find(".cd-t").text());
      const url = cityLink($(card).attr("href"));
      if (!name || !venue || !url) return;
      // A single exhibition may span multiple galleries. Link to the full floor listing.
      const prior = shows.find(show => show.date === date && show.endDate === endDate && show.name === name);
      if (prior) {
        prior.venue = "City Hall Galleries";
        prior.url = cityHallSources.galleries;
      } else {
        shows.push({ name, date, endDate, venue, url });
      }
    });
  });
  return shows;
}

async function read(url: string, parse: (page: CheerioAPI, today: string) => CityHallEvent[], today: string) {
  try {
    const response = await fetch(url, {
      next: { revalidate: 1800 }, signal: AbortSignal.timeout(3500), redirect: "error",
    });
    if (!response.ok) return [];
    return parse(load(await response.text()), today);
  } catch {
    return [];
  }
}

export async function getCityHallEvents(today: string): Promise<CityHallEvent[]> {
  // Downtown typically looks further ahead. The general calendar also covers untagged events.
  const [general, downtown, shows] = await Promise.all([
    read(cityHallSources.events, calendar, today),
    read(cityHallSources.downtown, calendar, today),
    read(cityHallSources.galleries, exhibitions, today),
  ]);
  const events = new Map([...general, ...downtown].map(item => [[item.url, item.date, item.time].join("|"), item]));
  return [...events.values()].sort((a, b) => a.date.localeCompare(b.date)).concat(shows);
}

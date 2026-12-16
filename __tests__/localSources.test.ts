/** @jest-environment node */
import { getLocalSources, sourceUrls } from "@/lib/localSources";

const calendarId = new URL(sourceUrls.markets).searchParams.get("src")!;
const feed = "https://calendar.google.com/calendar/ical/" + encodeURIComponent(calendarId) + "/public/basic.ics";

afterEach(() => jest.restoreAllMocks());

function serve(pages: Record<string, string>) {
  return jest.spyOn(globalThis, "fetch").mockImplementation(async url => new Response(pages[String(url)] ?? ""));
}

it("keeps only businesses grouped under neighborhoods in annual awards drawers", async () => {
  serve({
    [sourceUrls.legacy]: `
      <div class="dr"><label><div class="dr-t">2026 Winners</div></label>
        <div class="dr-c">
          <ul><li>Years in operation</li></ul>
          <h5>ROSlINDALE&nbsp;</h5><ul><li>Pie &amp; Coffee</li><li><span>Flower Co.</span></li></ul>
          <h5>&nbsp;</h5><ul><li>No heading</li></ul>
        </div>
      </div>
      <div class="dr"><div class="dr-t">2024 Winners</div><div class="dr-c">
        <address><strong>&#8203;EAST BOSTON</strong></address><ul><li>Bakery</li></ul>
      </div></div>
      <div class="dr"><div class="dr-t">Benefits</div><div class="dr-c">
        <h5>Benefits</h5><ul><li>Grant</li></ul>
      </div></div>`,
  });
  const { legacy } = await getLocalSources("2026-12-15");
  expect(legacy).toEqual([
    { name: "Pie & Coffee", neighborhood: "Roslindale", year: 2026 },
    { name: "Flower Co.", neighborhood: "Roslindale", year: 2026 },
    { name: "Bakery", neighborhood: "East Boston", year: 2024 },
  ]);
});

it("shows the next printed date for each Coolidge film and checks year rollover, weekday and valid dates", async () => {
  const label = (day: string, date: string) =>
    `<div><span class="datepicker__day">${day}</span><span class="datepicker__date">${date}</span></div>`;
  const card = (href: string, dates: string) =>
    `<div class="film-card__title"><h2><a href="${href}">Midnight Movie</a></h2>${dates}</div>`;
  serve({
    [sourceUrls.films]: [
      card("/films/january", label("Fri", "1/8")),
      card("/films/today", label("Fri", "12/18")),
      card("/films/past", label("Thu", "12/17")),
      card("/films/stale", label("Wed", "11/18")),
      card("/films/invalid", label("Tue", "2/30")),
      card("/films/wrong-day", label("Wed", "12/19")),
      card("/films/range", label("Thu", "12/17") + label("", "–") + label("Sat", "12/19")),
      card("//another.example/films/bad", label("Fri", "12/18")),
    ].join(""),
  });
  const { films } = await getLocalSources("2026-12-18");
  expect(films).toEqual([
    { name: "Midnight Movie", url: "https://coolidge.org/films/today", date: "2026-12-18" },
    { name: "Midnight Movie", url: "https://coolidge.org/films/range", date: "2026-12-19" },
    { name: "Midnight Movie", url: "https://coolidge.org/films/january", date: "2027-01-08" },
  ]);
});

it("unfolds the Brighton Bazaar calendar and keeps only confirmed standalone events on Boston dates", async () => {
  const market = (start: string, status = "CONFIRMED", extra = "") => [
    "BEGIN:VEVENT", "DTSTART:" + start, "STATUS:" + status, extra,
    "SUMMARY:Evening Mar", " ket", "LOCATION:525 Western Ave\\, Brighton\\, MA", "END:VEVENT",
  ].join("\r\n");
  serve({
    [feed]: [
      market("20261218T220000Z"),
      market("20260711T023000Z"),
      market("20260710T030000Z"),
      market("20260712T170000Z", "CANCELLED"),
      market("20260714T220000Z", "CONFIRMED", "RRULE:FREQ=DAILY"),
    ].join("\r\n"),
  });
  const { markets } = await getLocalSources("2026-07-10");
  expect(markets).toEqual([
    { name: "Evening Market", date: "2026-07-10", time: "10:30 PM", location: "525 Western Ave, Brighton, MA" },
    { name: "Evening Market", date: "2026-12-18", time: "5 PM", location: "525 Western Ave, Brighton, MA" },
  ]);
});

it("resolves the Brattle movie page for scheduled screenings, ignoring stale, cancelled and offsite entries", async () => {
  const screening = (id: string, startDate: string, status = "EventScheduled") => ({
    "@type": "ScreeningEvent", workPresented: { "@id": id }, startDate,
    eventStatus: "https://schema.org/" + status, url: "https://brattlefilm.org/purchase/123/",
  });
  const graph = [
    { "@type": "Movie", "@id": "a", name: "A Movie", url: "/movies/a/" },
    { "@type": "Movie", "@id": "b", name: "Other", url: "https://another.example/movies/b/" },
    screening("a", "2026-12-15T18:00:00-05:00"),
    screening("a", "2026-12-16T02:15:00Z"),
    screening("a", "2026-12-15T00:15:00Z"),
    screening("a", "2026-12-15T19:00:00-05:00", "EventCancelled"),
    screening("a", "no date"),
    screening("b", "2026-12-15T18:00:00-05:00"),
  ];
  serve({
    [sourceUrls.brattle]: `<script type="application/ld+json">broken</script>
      <script type="application/ld+json">${JSON.stringify({ "@graph": graph })}</script>`,
  });
  const { brattle } = await getLocalSources("2026-12-15");
  expect(brattle).toEqual([
    { name: "A Movie", date: "2026-12-15", time: "6 PM", url: "https://brattlefilm.org/movies/a/" },
    { name: "A Movie", date: "2026-12-15", time: "9:15 PM", url: "https://brattlefilm.org/movies/a/" },
  ]);
});

it("retains official trail order and links if the other sources fail", async () => {
  const fetcher = jest.spyOn(globalThis, "fetch").mockImplementation(async url => {
    if (url === sourceUrls.legacy) throw new Error("Timed out");
    if (url === sourceUrls.films) return new Response("Unavailable", { status: 503 });
    return new Response(`
      <h2><a class="listing-header" href="/trail-sites/common"><span>Boston Common</span></a></h2>
      <h2><a class="listing-header" href="https://wrong.example/trail-sites/ad">Ad</a></h2>
      <h2><a class="listing-header" href="javascript:alert(1)">Bad link</a></h2>
      <h2><a class="listing-header" href="/trail-sites/hill">Bunker Hill</a></h2>`);
  });
  expect(await getLocalSources("2026-12-15")).toEqual({
    legacy: [], films: [], markets: [], brattle: [],
    trail: [
      { name: "Boston Common", url: "https://www.thefreedomtrail.org/trail-sites/common" },
      { name: "Bunker Hill", url: "https://www.thefreedomtrail.org/trail-sites/hill" },
    ],
  });
  for (const url of [sourceUrls.legacy, sourceUrls.films, sourceUrls.trail, feed, sourceUrls.brattle]) {
    expect(fetcher).toHaveBeenCalledWith(url, expect.objectContaining({ next: { revalidate: 3600 }, signal: expect.any(AbortSignal) }));
  }
});

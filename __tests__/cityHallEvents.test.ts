/** @jest-environment node */
import { cityHallSources, getCityHallEvents } from "@/lib/cityHallEvents";

afterEach(() => jest.restoreAllMocks());

function serve(pages: Record<string, string>) {
  jest.spyOn(globalThis, "fetch").mockImplementation(async url => {
    const html = pages[String(url)];
    if (!html) throw new Error("Offline");
    return new Response(html);
  });
}

const day = (date: string) => `<h2 class="listing-group-title">${date}</h2>`;
const listing = (title: string, location: string, href = "/node/21") => `
  <div class="views-row"><div><span><article class="calendar-listing-wrapper">
    <div class="teaser"><span class="time-range">5:00pm-7:00pm</span><div class="title">${title}</div></div>
    <div class="event-details">
      <div class="addr-a street-block" itemprop="streetAddress">${location}</div>
      <div class="description">Contact Boston City Hall</div>
      <a class="button" href="${href}">Event details</a>
    </div>
  </article></span></div></div>`;

it("combines calendars by local date, keeps later occurrences and filters out unrelated listings", async () => {
  const plaza = listing("Music &amp; Lights", "City Hall Plaza");
  serve({
    [cityHallSources.events]: day("Dec. 14, 2026") + listing("Expired", "1 City Hall Square") +
      day("December 15, 2026") + plaza + listing("Other venue", "Boston Common") +
      listing("City Hall to Go", "55 South St") + listing("Cancelled: Concert", "City Hall Plaza") +
      listing("External link", "1 City Hall Square", "//other.example/node/9") +
      day("February 30, 2027") + listing("Bad date", "City Hall Plaza"),
    [cityHallSources.downtown]: day("December 15, 2026") + plaza +
      day("December 17, 2026") + listing("Reception", "1 City Hall Square", "/calendar/reception") +
      day("January 2, 2027") + plaza + listing("Open house", "Civic Pavilion<br/>1 City Hall Square", "/node/22"),
  });
  const events = await getCityHallEvents("2026-12-15");
  expect(events.map(({ name, date, venue }) => [name, date, venue])).toEqual([
    ["Music & Lights", "2026-12-15", "City Hall Plaza"],
    ["Reception", "2026-12-17", "Boston City Hall"],
    ["Music & Lights", "2027-01-02", "City Hall Plaza"],
    ["Open house", "2027-01-02", "Civic Pavilion"],
  ]);
  expect(events[0]).toMatchObject({ time: "5:00 PM–7:00 PM", url: "https://www.boston.gov/node/21" });
});

it("uses the published gallery dates and merges one exhibition spanning several floors", async () => {
  const show = (title: string, floor: string) => `
    <a class="cd" href="/departments/arts-and-culture/gallery-${floor}">
      <div class="cd-t"><p>Gallery ${floor}</p></div><div class="cd-st"><p>${title}</p></div>
    </a>`;
  const section = (dates: string, cards: string) =>
    `<div class="paragraphs-item-grid-of-cards"><h2 class="sh-title">Exhibits | ${dates}</h2>${cards}</div>`;
  serve({
    [cityHallSources.galleries]: section("Dec. 7, 2026 - Feb. 26, 2027",
      show("New artists", "2") + show("City life", "3") + show("New artists", "5")) +
      section("Feb 1, 2026 – Mar 4, 2026", show("Expired", "2")) +
      section("Dates to come", show("No confirmed dates", "8")),
  });
  const shows = await getCityHallEvents("2027-02-26");
  expect(shows).toHaveLength(2);
  expect(shows[0]).toEqual({
    name: "New artists", date: "2026-12-07", endDate: "2027-02-26",
    venue: "City Hall Galleries", url: cityHallSources.galleries,
  });
  expect(shows[1]).toMatchObject({ name: "City life", venue: "Gallery 3" });
  expect(await getCityHallEvents("2027-02-27")).toEqual([]);
});

it("leaves the guide usable during network and source failures", async () => {
  serve({});
  expect(await getCityHallEvents("2026-12-15")).toEqual([]);
});

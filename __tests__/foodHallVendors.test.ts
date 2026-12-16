/** @jest-environment node */
import { getFoodHallVendors } from "@/lib/foodHallVendors";

afterEach(() => jest.restoreAllMocks());

const hub = "https://www.hubhallboston.com/eat";
const highStreet = "https://www.highstreetplace.com/wp-json/wp/v2/food-and-beverage?per_page=40&orderby=title&order=asc&_fields=title,link";

function serve(pages: Record<string, string>) {
  return jest.spyOn(globalThis, "fetch").mockImplementation(async url => new Response(pages[String(url)] ?? ""));
}

it("reads the official food directories without navigation, unrelated shops or future openings", async () => {
  const fetcher = serve({
    [highStreet]: JSON.stringify([
      { title: { rendered: "Pie &#038; Co." }, link: "https://www.highstreetplace.com/food-and-beverage/pie/" },
      { title: { rendered: "Events" }, link: "https://www.highstreetplace.com/events/" },
      { title: {}, link: "https://www.highstreetplace.com/food-and-beverage/test/" },
    ]),
    "https://novomarketplace.com/food--drinks": `
      <div class="c-column"><h2>SPACE #2</h2><h1>Bento</h1></div>
      <div class="c-column"><h2>SPACE #3 - OPENING SOON</h2><h1>Tacos</h1></div>
      <div class="c-column"><h1>Welcome</h1></div>`,
    [hub]: '<div class="grid-item"><h3>Café</h3></div><h3>Book a table</h3>',
    "https://www.lineupandeat.com/location/the-lineup/": `
      <section class="hours-row"><img class="hours-row__logo" alt="Breakfast">
      <img class="hours-row__logo-second" alt="Lunch"><img alt="Directions"></section>`,
    "https://bostonpublicmarket.org/vendor/eat/": `
      <a class="et_pb_button" href="https://bostonpublicmarket.org/vendors/pasta/">Pasta</a>
      <a class="et_pb_button" href="https://bostonpublicmarket.org/visit/">Visit</a>`,
    "https://faneuilhallmarketplace.com/dining/quincy-market-colonnade": `
      <a href="/go/ice"><span class="fst-location">Quincy Market Food Colonnade</span><span class="fst-name">Ice</span></a>
      <a href="/go/tea"><span class="fst-location">South Market</span><span class="fst-name">Tea</span></a>`,
    "https://www.timeout.com/time-out-market-boston/eat-and-drink": `
      <article><a href="/boston/restaurants/rice"><h3>Rice</h3></a>
      <a href="/time-out-market-boston/restaurants/beans"><h3>Beans</h3></a>
      <a href="/boston/news/"><h3>Latest news</h3></a></article>`,
  });
  expect(await getFoodHallVendors()).toEqual({
    "high-street-place": ["Pie & Co."],
    "novo-marketplace": ["Bento"],
    "hub-hall": ["Café"],
    "the-lineup": ["Breakfast", "Lunch"],
    "boston-public-market": ["Pasta"],
    "quincy-market": ["Ice"],
    "time-out-market": ["Rice", "Beans"],
  });
  for (const [, options] of fetcher.mock.calls) {
    expect(options).toMatchObject({ next: { revalidate: 21600 }, signal: expect.any(AbortSignal), redirect: "error" });
  }
});

it("keeps the first spelling, removes hidden text and malformed labels, and limits each preview", async () => {
  serve({
    [hub]: '<div class="grid-item">' + [
      "<h3>Joe’s&nbsp;  Caf&#233;&#8203;<script>noise</script><span hidden>other</span></h3>",
      "<h3>JOE'S Cafe\u0301</h3><h3 hidden>Elsewhere</h3><h3>Coming soon</h3>",
      "<h3>https://example.org</h3><h3>&lt;em&gt;</h3><h3>" + "x".repeat(81) + "</h3>",
      ...Array.from({ length: 42 }, (_, i) => "<h3>Kitchen " + i + "</h3>"),
    ].join("") + "</div>",
  });
  const data = await getFoodHallVendors();
  expect(data["hub-hall"]).toEqual(["Joe’s Café", ...Array.from({ length: 39 }, (_, i) => "Kitchen " + i)]);
  expect(data["quincy-market"]).toEqual([]);
});

it("isolates network failures, HTTP errors and unrecognizable pages from working sources", async () => {
  jest.spyOn(globalThis, "fetch").mockImplementation(async url => {
    if (String(url) === highStreet) throw new DOMException("timeout", "TimeoutError");
    if (String(url) === hub) return new Response('<div class="grid-item"><h3>Soup</h3></div>');
    if (String(url).includes("novomarketplace")) return new Response("<h1>Maintenance</h1>");
    return new Response('<section class="hours-row"><img class="hours-row__logo" alt="Error"></section>', { status: 503 });
  });
  const data = await getFoodHallVendors();
  expect(data["hub-hall"]).toEqual(["Soup"]);
  expect(data["high-street-place"]).toEqual([]);
  expect(data["the-lineup"]).toEqual([]);
  expect(data["novo-marketplace"]).toEqual([]);
});

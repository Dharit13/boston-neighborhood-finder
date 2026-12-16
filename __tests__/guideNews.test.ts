/** @jest-environment node */
import { getGuideNews } from "@/lib/guideNews";

const now = Date.parse("2026-12-15T17:00:00Z");
const day = 86_400_000;
const restaurant = "https://www.boston.com/";
const library = "https://www.bpl.org/";
const channel = (...items: string[]) => `<rss><channel>${items.join("")}</channel></rss>`;
const story = (url: string, age: number) => `<item>
  <title><![CDATA[What's new]]></title><link>${url}</link><source>Other site</source>
  <pubDate>${new Date(now - age).toUTCString()}</pubDate>
</item>`;

beforeEach(() => { jest.spyOn(Date, "now").mockReturnValue(now); });
afterEach(() => jest.restoreAllMocks());

it("mixes at most two current stories from each publisher in reverse publication order", async () => {
  const fetcher = jest.spyOn(globalThis, "fetch").mockImplementation(async url => {
    const base = String(url).startsWith(restaurant) ? restaurant : library;
    const delay = base === restaurant ? 0 : day;
    return new Response(channel(story(base + "oldest", delay + 5 * day),
      story(base + "second", delay + 2 * day), story(base + "newest", delay)));
  });
  const news = await getGuideNews();
  expect(news.map(item => item.url)).toEqual([
    restaurant + "newest", library + "newest", restaurant + "second", library + "second",
  ]);
  expect(news[0]).toEqual({
    title: "What's new", url: restaurant + "newest", publishedAt: new Date(now).toISOString(), source: "Boston.com",
  });
  expect(news[1].source).toBe("Boston Public Library");
  for (const feed of [restaurant + "tag/restaurant-openings/feed/", library + "news/feed/"]) {
    expect(fetcher).toHaveBeenCalledWith(feed, expect.objectContaining({
      signal: expect.any(AbortSignal), next: { revalidate: 3600 }, redirect: "error",
    }));
  }
});

it("rejects off-site links and dates in the future or 90 days old even when the other feed times out", async () => {
  jest.spyOn(globalThis, "fetch").mockImplementation(async url => {
    if (String(url).startsWith(restaurant)) throw new Error("Timed out");
    return new Response(channel(
      story(library + "expired", 90 * day), story(library + "future", -1000),
      story("https://www.bpl.org.example.org/story", day), story("javascript:alert(1)", day),
      story(library + "recent", 90 * day - 1000),
    ));
  });
  expect((await getGuideNews()).map(item => item.url)).toEqual([library + "recent"]);
});

it("returns an empty list for unusable responses", async () => {
  jest.spyOn(globalThis, "fetch")
    .mockResolvedValueOnce(new Response("No service", { status: 503 }))
    .mockResolvedValueOnce(new Response("<html>Not an RSS feed</html>"));
  expect(await getGuideNews()).toEqual([]);
});

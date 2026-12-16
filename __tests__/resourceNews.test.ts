/** @jest-environment node */
import { getResourceNews } from "@/lib/resourceNews";

afterEach(() => jest.restoreAllMocks());

it("ignores article HTML, stale entries and off-site links and tolerates a failed second feed", async () => {
  const item = (url: string, date: Date) => `
    <item>
      <title>New city program</title>
      <link>${url}</link>
      <description>${"&lt;b&gt;".repeat(1000)}</description>
      <pubDate>${date.toUTCString()}</pubDate>
    </item>`;
  const xml = `<rss><channel>
    ${item("https://www.boston.gov/news/today", new Date())}
    ${item("https://example.com/news", new Date())}
    ${item("https://www.boston.gov/news/old", new Date(0))}
  </channel></rss>`;
  jest.spyOn(global, "fetch").mockImplementation(async input => {
    if (String(input).includes("wbur.org")) throw new Error("Feed unavailable");
    return new Response(xml);
  });
  const stories = await getResourceNews();
  expect(stories.WBUR).toEqual([]);
  expect(stories["City Hall"]).toHaveLength(1);
  expect(stories["City Hall"][0].url).toBe("https://www.boston.gov/news/today");
});

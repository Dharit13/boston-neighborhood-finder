import { parseRss } from "./news";
import type { NewsItem } from "./types";

const feeds = [
  { source: "Boston.com", url: "https://www.boston.com/tag/restaurant-openings/feed/" },
  { source: "Boston Public Library", url: "https://www.bpl.org/news/feed/" },
];

async function headlines({ source, url }: typeof feeds[number], now: number): Promise<NewsItem[]> {
  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 }, signal: AbortSignal.timeout(3500), redirect: "error",
    });
    if (!response.ok) return [];
    const prefix = new URL(url).origin + "/";
    const cutoff = now - 90 * 86_400_000;
    return parseRss(await response.text())
      .filter(item => {
        const date = Date.parse(item.publishedAt);
        return date > cutoff && date <= now && item.url.startsWith(prefix);
      })
      .slice(0, 2)
      .map(item => ({ ...item, source }));
  } catch {
    // Each feed can fail independently without hiding the other publisher.
    return [];
  }
}

export async function getGuideNews(): Promise<NewsItem[]> {
  const now = Date.now();
  const stories = await Promise.all(feeds.map(feed => headlines(feed, now)));
  return stories.flat().sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

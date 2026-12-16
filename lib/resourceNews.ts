import { publishers } from "./bostonResources";
import { parseRss } from "./news";
import type { NewsItem } from "./types";

const feeds = {
  WBUR: "https://rss.wbur.org/news/rss",
  "City Hall": "https://www.boston.gov/rss/news",
};

async function headlines(source: keyof typeof feeds): Promise<NewsItem[]> {
  try {
    const response = await fetch(feeds[source], {
      next: { revalidate: 900 }, signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) return [];
    const cutoff = Date.now() - 14 * 86400_000;
    return parseRss(await response.text())
      .filter(item => item.url.startsWith(publishers[source] + "/") && Date.parse(item.publishedAt) > cutoff)
      .slice(0, 3);
  } catch {
    // The directory and publisher links stay usable if a feed times out.
    return [];
  }
}

export async function getResourceNews() {
  const [wbur, city] = await Promise.all([headlines("WBUR"), headlines("City Hall")]);
  return { WBUR: wbur, "City Hall": city };
}

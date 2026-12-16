import { load, type CheerioAPI } from "cheerio/slim";

type Directory = { url: string } & (
  { names: ($: CheerioAPI) => string[] } | { jsonNames: (data: unknown) => string[] }
);

function documentFor(html: string) {
  const $ = load(html);
  $("script, style, template, noscript, [hidden]").remove();
  return $;
}

const directories: Record<string, Directory> = {
  "high-street-place": {
    // The official WordPress feed includes stalls behind the site's Load More button.
    url: "https://www.highstreetplace.com/wp-json/wp/v2/food-and-beverage?per_page=40&orderby=title&order=asc&_fields=title,link",
    jsonNames(data) {
      if (!Array.isArray(data)) return [];
      return data.filter(item => typeof item?.title?.rendered === "string" &&
        typeof item.link === "string" && item.link.startsWith("https://www.highstreetplace.com/food-and-beverage/"))
        .map(item => documentFor(item.title.rendered).text());
    },
  },
  "novo-marketplace": {
    url: "https://novomarketplace.com/food--drinks",
    names: $ => $(".c-column h1").toArray().filter(el => {
      // Unopened kiosks append an announcement to their space number.
      const space = $(el).closest(".c-column").find("h2").first().text().trim();
      return /^SPACE\s*#\s*\d+$/i.test(space);
    }).map(el => $(el).text()),
  },
  "hub-hall": {
    url: "https://www.hubhallboston.com/eat",
    names: $ => $(".grid-item h3").toArray().map(el => $(el).text()),
  },
  "the-lineup": {
    url: "https://www.lineupandeat.com/location/the-lineup/",
    names: $ => $(".hours-row img.hours-row__logo[alt], .hours-row img.hours-row__logo-second[alt]").toArray().map(el => $(el).attr("alt") ?? ""),
  },
  "boston-public-market": {
    url: "https://bostonpublicmarket.org/vendor/eat/",
    names: $ => $('a.et_pb_button[href^="https://bostonpublicmarket.org/vendors/"]')
      .toArray().map(el => $(el).text()),
  },
  "quincy-market": {
    url: "https://faneuilhallmarketplace.com/dining/quincy-market-colonnade",
    names: $ => $('a[href^="/go/"]').toArray().filter(el =>
      $(el).find(".fst-location").text().trim() === "Quincy Market Food Colonnade"
    ).map(el => $(el).find(".fst-name").text()),
  },
  "time-out-market": {
    url: "https://www.timeout.com/time-out-market-boston/eat-and-drink",
    names: $ => $('article a[href^="/time-out-market-boston/restaurants/"] h3, article a[href^="/boston/restaurants/"] h3')
      .toArray().map(el => $(el).text()),
  },
};

async function readDirectory(directory: Directory) {
  try {
    const response = await fetch(directory.url, {
      next: { revalidate: 21600 }, signal: AbortSignal.timeout(3500), redirect: "error",
    });
    if (!response.ok) return [];
    const names = "jsonNames" in directory
      ? directory.jsonNames(await response.json())
      : directory.names(documentFor(await response.text()));
    const unique = new Map<string, string>();
    for (const raw of names) {
      const name = raw.normalize("NFC").replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, "")
        .replace(/\s+/g, " ").trim();
      if (name.length > 80 || !/\p{L}/u.test(name) || /[<>]|https?:\/\/|(?:coming|opening) soon|permanently closed/i.test(name)) continue;
      const key = name.toLowerCase().replace(/’/g, "'");
      if (!unique.has(key)) unique.set(key, name);
      if (unique.size === 40) break;
    }
    return [...unique.values()];
  } catch {
    return [];
  }
}

export async function getFoodHallVendors(): Promise<Record<string, string[]>> {
  const listings = await Promise.all(Object.entries(directories).map(async ([id, directory]) =>
    [id, await readDirectory(directory)] as const
  ));
  return Object.fromEntries(listings);
}

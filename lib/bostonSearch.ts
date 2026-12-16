export type BostonItem = {
  id: string;
  title: string;
  href: string;
  category: string;
  detail?: string;
  image?: string;
  keywords?: string;
  past?: boolean;
};

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

export function matchItems(items: BostonItem[], query: string) {
  const phrase = normalize(query);
  if (!phrase) return items;
  const words = phrase.split(" ").filter(word => !["in", "near", "the", "at"].includes(word));
  if (!words.length) return [];
  const matches: { item: BostonItem; score: number }[] = [];
  for (const item of items) {
    const name = normalize(item.title);
    const summary = normalize([name, item.category, item.detail].join(" "));
    const text = summary + " " + normalize(item.keywords ?? "");
    if (!words.every(word => text.includes(word))) continue;
    const score = name === phrase ? 100 : name.startsWith(phrase) ? 60 : name.includes(phrase) ? 40 :
      words.filter(word => name.includes(word)).length * 3 +
      words.filter(word => summary.includes(word)).length + Number(text.includes(phrase));
    matches.push({ item, score });
  }
  return matches.sort((a, b) => b.score - a.score).map(match => match.item);
}

export function educationId(place: { name: string; city: string; address: string }) {
  return "education:" + [place.name, place.city, place.address].join("|");
}
export function careId(site: { name: string; address: string }) {
  return "care:" + site.name + "|" + site.address;
}

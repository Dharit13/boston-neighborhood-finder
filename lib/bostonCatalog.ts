import "server-only";

import { galleryCards } from "./galleryData";
import { MBTA_LINE_NAME } from "./mbtaLines";
import { MBTA_STOPS } from "./mbtaStops";
import { resources } from "./bostonResources";
import { colleges } from "./colleges";
import schools from "@/public/data/boston-schools.json";
import { sites, serviceLabel } from "./careDirectory";
import { localTeams } from "./localTeams";
import { topics } from "./cityTopics";
import { ogCategories } from "./bostonOGs";
import { cityEvents } from "./cityEvents";
import { thriftShops } from "./cityThrift";
import { localGuides, scenePhoto } from "./sceneGuides";
import { whereCategories } from "./whereCategories";
import { wherePlaces } from "./wherePlaces";
import { foodHalls } from "./foodHalls";
import { museums } from "./museumGuide";
import { tours } from "./bostonTours";
import { openings } from "./guideOpenings";
import { movingTasks } from "./moving";
import { guideGroups } from "./guideLinks";
import { bostonDate, formatDay, nextOccurrence } from "./sceneDates";
import { type BostonItem, educationId, careId } from "./bostonSearch";

const guideTerms: Record<string, string> = {
  "/today": "temperature forecast regular gasoline fuel gas price traffic service disruptions subway transit MBTA headlines local news",
  "/moving": "relocation checklist lease apartment utilities parking",
  "/weekend": "itinerary plan activities saturday sunday budget personalized day trips",
  "/education": "schools university colleges ranking ivy league K-12",
  "/scene": "free markets shows music thrift shops vintage events",
  "/guide": "aquarium duck boats museums new openings free library passes",
};
const guides = guideGroups.flatMap(group => [...group.links]).filter(link => !["/search", "/my-boston"].includes(link.href));
const covers: Record<string, string> = {
  "/today": "boston/charles-river.jpg", "/guide": "guide/gardner.webp", "/moving": "neighborhoods/beacon-hill.jpg",
  "/data": "boston/zakim-bridge.jpg", "/weekend": "neighborhoods/north-end.jpg", "/resources": "where/city-hall.webp",
  "/scene": "where/concerts.webp", "/food-halls": "resources/food-hall-boston.jpg", "/where-to-go": "where/coffee.webp",
};
const foodStops = new Set(ogCategories.filter(group => group.group === "Food & drink").flatMap(group => group.stops.map(stop => stop.id)));
const stops = [...new Map([...thriftShops, ...localGuides.flatMap(guide => guide.stops)].map(stop => [stop.id, stop])).values()];
const join = (...values: unknown[]) => values.filter(Boolean).join(" · ");

export function bostonCatalog(today = bostonDate()): BostonItem[] {
  const items: BostonItem[] = guides.filter(link => link.href !== "/care").map(link => ({
    id: "guide:" + link.href.slice(1), title: link.label, category: "Guides",
    href: link.href, detail: link.title, keywords: guideTerms[link.href],
    image: covers[link.href] ? "/images/" + covers[link.href] : undefined,
  }));
  items.push(
    { id: "guide:matchmaker", title: "Find my neighborhood", category: "Guides", href: "/matchmaker", detail: "Matchmaker · Budget, commute and lifestyle" },
    { id: "guide:passes", title: "Free tickets & library passes", category: "Guides", href: "/guide#passes", detail: "Boston Public Library · BPL museum discounts" },
    ...galleryCards.map(n => ({
      id: "area:" + n.id, title: n.name, category: "Neighborhoods", href: "/neighborhood/" + n.id,
      detail: join(n.stops[0]?.name, n.lines.map(line => MBTA_LINE_NAME[line]).join(", ") || n.persona),
      image: "/images/neighborhoods/" + n.id + ".jpg",
      keywords: [n.intro, n.persona, ...n.stops.map(stop => stop.name + " station"), ...n.busRoutes].join(" "),
    })),
    ...wherePlaces.map(place => {
      const kind = whereCategories.find(c => c.id === place.category)!;
      return {
        id: "where:" + place.id, title: place.name, href: "/where-to-go#place-" + place.id,
        category: kind.group === "Food & drink" ? kind.group : "Things to do",
        detail: join(place.area, place.bestFor),
        keywords: [kind.label, place.address, place.tip, ...(place.also ?? []), place.category === "coffee" ? "cafe espresso" : "",
          place.category === "restaurants" ? "dining" : "", place.category === "steakhouses" ? "steak house" : ""].join(" "),
      };
    }),
    ...foodHalls.map(hall => ({
      id: "resource:/food-halls#" + hall.id, title: hall.name, href: "/food-halls#" + hall.id,
      category: "Food & drink", detail: join("Food hall", hall.area, hall.city),
      keywords: [hall.tip, "food court", hall.address, hall.stop && MBTA_STOPS[hall.stop]?.name, ...hall.orders.flat()].join(" "),
    })),
    ...cityEvents.map(event => {
      const date = nextOccurrence(event, today);
      return {
        id: "scene:" + event.id, title: event.title, category: "Events", past: !date,
        href: date ? "/scene#pick-" + event.id : event.url,
        detail: join(date ? formatDay(date) : "Past event", event.venue, event.price),
        keywords: join(event.category, event.when, event.note, event.free && "free"),
      };
    }),
    ...stops.map(stop => ({
      id: "scene:" + stop.id, title: stop.name, href: "/scene#pick-" + stop.id,
      category: foodStops.has(stop.id) ? "Food & drink" : "Things to do",
      detail: join(stop.kind, stop.specialty), keywords: join(stop.address, stop.note),
      image: "photo" in stop ? scenePhoto(stop.photo) : undefined,
    })),
    ...localGuides.map(guide => ({
      id: "walk:" + guide.id, title: guide.label, category: "Guides", href: "/scene#" + guide.id,
      detail: guide.title, image: scenePhoto(guide.photo), keywords: guide.intro,
    })),
    ...museums.map(m => ({
      id: "museum:" + m.id, title: m.name, category: "Things to do", href: "/guide#" + m.id,
      detail: join(m.area, m.highlight), keywords: [m.id, "museums tickets", ...m.offers.map(o => o.kind + " " + o.label)].join(" "),
    })),
    ...tours.map(t => ({
      id: "tour:" + t.id, title: t.name, category: "Things to do", href: "/guide#tour-" + t.id,
      detail: join(t.area, t.duration, t.price), keywords: "tour " + t.worthIt,
    })),
    ...openings.map(o => ({
      id: "opening:" + o.url, title: [o.title, o.subtitle].filter(Boolean).join(" "), category: "Things to do",
      href: o.url, detail: join(o.place, o.address), keywords: "what’s new openings " + o.detail,
    })),
    ...colleges.map(c => ({
      id: educationId(c), title: c.name, href: c.url, category: "Education", detail: join(c.city, c.knownFor),
      keywords: [c.kind, c.kind === "University" ? "universities" : "colleges", c.focus, c.address, c.sector,
        c.ivyLeague ? "Ivy League" : "", ...(c.aliases ?? [])].join(" "),
    })),
    ...schools.map(c => ({
      id: educationId(c), title: c.name, href: c.url, category: "Education",
      detail: join(c.city, c.sector + " school", "Grades " + c.grades), keywords: c.address + " K-12",
    })),
    ...sites.map(site => ({
      id: careId(site), title: site.name, href: site.url, category: "Care",
      detail: join(serviceLabel[site.kind], site.address), keywords: join(site.area, site.kind, site.audience, site.aliases?.join(" ")),
    })),
    ...resources.filter(r => !r.url.startsWith("/food-halls#")).map(r => ({
      id: "resource:" + r.url, title: r.title, href: r.url, category: "Services", detail: r.detail, keywords: join(r.topic, r.keywords),
    })),
    ...localTeams.map(t => ({
      id: "team:" + t.id, title: t.name, href: t.schedule, category: "Teams", detail: join(t.sport, t.league, t.home),
      keywords: "sports schedule tickets " + (t.women ? "women" : ""),
    })),
    ...topics.map(t => ({
      id: "data:" + t.id, title: t.title, href: "/data#" + t.id, category: "City Data",
      detail: "Annual trends · " + t.metric, keywords: join(t.id, t.note),
    })),
    ...movingTasks.map(t => ({
      id: "moving:" + t.id, title: t.title, href: "/moving#" + t.id, category: "Moving",
      detail: join(t.phase, t.source), keywords: t.detail,
    })),
  );
  return items;
}

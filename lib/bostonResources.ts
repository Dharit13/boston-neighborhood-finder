import { foodHalls, hallArea } from "./foodHalls";
import { whereCategories } from "./whereCategories";

export const cityHome = "https://www.boston.gov/";
export const serviceRequests = "https://311.boston.gov/";
export const greenwaySchedule = "https://www.rosekennedygreenway.org/food";
export const farmersMarkets = "https://www.boston.gov/departments/food-access/boston-farmers-markets";

export const publishers = {
  WBUR: "https://www.wbur.org/news",
  "City Hall": "https://www.boston.gov/news",
};

export const topics = ["City services", "Getting around", "Food & markets", "Where to go", "Community", "News"] as const;
export type Topic = typeof topics[number];
export type Resource = {
  title: string;
  url: string;
  detail: string;
  topic: Topic;
  keywords?: string;
};

export const resources: Resource[] = [
  {
    title: "Hospitals & urgent care", topic: "City services", url: "/care",
    detail: "Find emergency departments and walk-in clinics by neighborhood, ZIP code or name.",
    keywords: "hospital health healthcare pediatric children medical ER emergency room",
  },
  {
    title: "Trash & recycling", topic: "City services",
    url: "https://www.boston.gov/trash-and-recycling/find-your-pickup-day",
    detail: "Look up collection days by street address.", keywords: "garbage pickup waste calendar compost",
  },
  {
    title: "Street cleaning", topic: "City services",
    url: "https://notify.boston.gov/street-alerts",
    detail: "Check street sweeping dates and sign up for reminders.", keywords: "parking tickets tow",
  },
  {
    title: "Resident parking permits", topic: "City services",
    url: "https://www.boston.gov/departments/parking-clerk/how-get-resident-parking-permit",
    detail: "Apply for a neighborhood parking sticker or renew one.",
  },
  {
    title: "Boston 311", topic: "City services", url: serviceRequests,
    detail: "Report a non-emergency issue or check an existing case.", keywords: "potholes missed trash graffiti streetlight complaint",
  },
  {
    title: "Bills, permits & records", topic: "City services",
    url: "https://www.boston.gov/city-boston-services-applications-and-permits",
    detail: "Pay a bill, request a certificate or find a city application.", keywords: "tickets taxes marriage birth moving permit",
  },
  {
    title: "Boston.gov", topic: "City services", url: cityHome,
    detail: "Find city departments, contacts and service updates.", keywords: "government city hall mayor",
  },
  {
    title: "MBTA trip planner", topic: "Getting around", url: "https://www.mbta.com/trip-planner",
    detail: "Plan a subway, bus, ferry or Commuter Rail trip.", keywords: "train T transit directions",
  },
  {
    title: "MBTA service alerts", topic: "Getting around", url: "https://www.mbta.com/alerts",
    detail: "Check delays, detours and station closures before you leave.", keywords: "subway bus train commuter rail T transit",
  },
  {
    title: "Logan Airport", topic: "Getting around", url: "https://www.massport.com/logan-airport/getting-to-logan/public-transportation",
    detail: "Find Silver Line, Blue Line and terminal shuttle connections.", keywords: "massport flights BOS MBTA",
  },
  {
    title: "Bluebikes", topic: "Getting around", url: "https://bluebikes.com/how-it-works/get-the-app",
    detail: "Get the bike share app to find bikes and open docks.", keywords: "bicycle rental cycling blue bikes",
  },
  {
    title: "Snow emergency parking", topic: "Getting around",
    url: "https://www.boston.gov/departments/311/snow-emergency-parking",
    detail: "Find restricted streets and alternate parking during a snow emergency.", keywords: "winter storm ban garage",
  },
  {
    title: "Food truck schedule", topic: "Food & markets", url: greenwaySchedule,
    detail: "See the Rose Kennedy Greenway’s weekly lineup by day and stop.", keywords: "lunch Dewey Square Rowes Wharf",
  },
  {
    title: "Farmers markets", topic: "Food & markets", url: farmersMarkets,
    detail: "Browse Boston market locations and seasonal opening hours.", keywords: "produce vegetables groceries farm stands",
  },
  {
    title: "Boston food trucks", topic: "Food & markets",
    url: "https://www.boston.gov/departments/small-business-development/food-trucks",
    detail: "Check the citywide season and find vendor information.", keywords: "permits street food",
  },
  {
    title: "Project Bread", topic: "Food & markets", url: "https://projectbread.org/get-help",
    detail: "Find food assistance, community meals and SNAP support.", keywords: "pantries pantry groceries benefits EBT",
  },
  ...foodHalls.map(hall => ({
    title: hall.name, topic: "Food & markets" as const, url: "/food-halls#" + hall.id,
    detail: [hallArea(hall), hall.orders[0][0], hall.orders[0][1]].join(" · "),
    keywords: ["food halls food courts", hall.city, hall.address, ...hall.orders.flat()].join(" "),
  })),
  ...whereCategories.map(item => ({
    title: item.label, topic: "Where to go" as const, url: "/where-to-go#" + item.id,
    detail: item.detail, keywords: item.keywords,
  })),
  {
    title: "Housing help", topic: "Community", url: "https://www.boston.gov/help-housing",
    detail: "Find rental assistance, tenant services and housing support.", keywords: "renters apartments eviction landlords",
  },
  {
    title: "AlertBoston", topic: "Community",
    url: "https://www.boston.gov/departments/emergency-management/city-boston-alerts-and-notifications",
    detail: "Sign up for emergency notices from the City of Boston.", keywords: "snow weather storm notifications text",
  },
  {
    title: "Boston Public Library", topic: "Community", url: "https://www.bpl.org/locations/",
    detail: "Look up branch hours, addresses and contact details.", keywords: "BPL books study",
  },
  {
    title: "City events calendar", topic: "Community", url: "https://www.boston.gov/events",
    detail: "Browse public meetings, workshops and neighborhood events.", keywords: "things to do free",
  },
  {
    title: "Parks & playgrounds", topic: "Community",
    url: "https://www.boston.gov/departments/parks-and-recreation/playgrounds-and-parks-boston",
    detail: "Find outdoor spaces by neighborhood.", keywords: "recreation sports kids",
  },
  {
    title: "WBUR News", topic: "News", url: publishers.WBUR,
    detail: "Read regional reporting or listen to Boston public radio.",
  },
  {
    title: "City Hall announcements", topic: "News", url: publishers["City Hall"],
    detail: "Read official updates from Boston city departments.", keywords: "boston.gov press release mayor",
  },
  {
    title: "GBH News", topic: "News", url: "https://www.wgbh.org/news",
    detail: "Follow local politics, education and culture.", keywords: "public radio WGBH",
  },
  {
    title: "Boston.com", topic: "News", url: "https://www.boston.com/tag/local-news/",
    detail: "Catch up on breaking news and stories from around Boston.",
  },
];

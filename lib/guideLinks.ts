const guide = { href: "/guide", label: "City Guide", icon: "compass", title: "Museums, tours, openings and free passes" } as const;
const data = { href: "/data", label: "City Data", icon: "chart", title: "Boston public data and research" } as const;
const today = { href: "/today", label: "Boston Today", icon: "newspaper", title: "Weather, gas prices, MBTA alerts and news" } as const;
const moving = { href: "/moving", label: "Moving to Boston", icon: "list", title: "Your checklist from lease to move-in" } as const;
export const shortcuts = [
  { href: "/search", label: "Search Boston", icon: "search", title: "Search all guides" },
  { href: "/my-boston", label: "My Boston", icon: "bookmark", title: "Saved places, teams and plans" },
] as const;
const services = [
  { href: "/resources", label: "Resources", icon: "newspaper", title: "City services, food trucks and news" },
  { href: "/care", label: "Find care", icon: "care", title: "Hospitals and urgent care" },
  { href: "/education", label: "Education", icon: "graduation", title: "Schools, colleges and universities" },
] as const;
const transit = { href: "https://www.mbta.com/schedules/subway", label: "MBTA.com", icon: "transit", title: "Subway maps and schedules" } as const;
const outings = [
  { href: "/weekend", label: "Plan my weekend", icon: "map", title: "Build a two-day itinerary" },
  { href: "/where-to-go", label: "Where to go", icon: "pin", title: "Dining, shopping, views and nightlife" },
  { href: "/food-halls", label: "Food halls & courts", icon: "list", title: "Vendors, menus and directions" },
  { href: "/champions", label: "Champions", icon: "trophy", title: "City of Champions" },
  { href: "/scene", label: "The Scene", icon: "ticket", title: "Events, local picks and vintage shops" },
] as const;

// The gallery has dedicated neighborhood controls and a separate set of transit links.
export const guideGroups = [
  { label: "Boston", links: [...shortcuts, today, guide, data, moving] },
  { label: "Local services", links: services },
  { label: "Things to do", links: outings },
] as const;

export function mainNavigation(explore: string) {
  return [
    today, guide,
    { label: "Neighborhoods", links: [
      { href: explore, label: "Explore", icon: "urban", title: "Browse all 44 neighborhoods" },
      { href: "/matchmaker", label: "Matchmaker", icon: "sliders", title: "Match your budget and commute" },
      { href: "/results", label: "Shortlist & Map", icon: "map", title: "Compare your recommendations" },
      moving,
    ] },
    { label: "Local services", links: [...services, data, transit] },
    { label: "Things to do", links: outings },
  ] as const;
}

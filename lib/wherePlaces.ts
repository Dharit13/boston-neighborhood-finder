import type { WhereCategory } from "./whereCategories";
import { whereFood } from "./whereFood";
import { whereNights } from "./whereNights";

export type WherePlace = {
  id: string;
  category: Exclude<WhereCategory, "city-hall">;
  also?: WherePlace["category"][];
  name: string;
  area: string;
  address?: string;
  bestFor: string;
  tip: string;
  url: string;
  source?: string;
  action?: string;
};

// Use a named entrance or landmark for large parks and shopping streets.
// For a changing start line, the club's own announcement replaces a map pin.
const views: WherePlace[] = [
  {
    id: "reflecting-pool", category: "views", name: "Christian Science Plaza Reflecting Pool",
    area: "Back Bay", address: "Christian Science Plaza Reflecting Pool, Boston, MA",
    bestFor: "Architecture at dusk",
    tip: "Start at the Huntington Avenue end and look back toward the dome. Go on a calm evening for the mirror image. In winter the pool may be empty, but you can still walk the colonnade.",
    url: "https://tour.christianscience.com/map/", action: "Plaza map",
    source: "https://www.sasaki.com/projects/christian-science-plaza/",
  },
  {
    id: "fan-pier", category: "views", name: "Fan Pier Park", area: "Seaport",
    address: "Fan Pier Park, Boston, MA", bestFor: "Downtown after dark",
    tip: "Follow the Harborwalk around the bend at Fan Pier. Come just before sunset and stay until the office lights reflect across the water.",
    url: "https://www.bostonharborwalk.org/5-spots-with-great-views-on-the-boston-harborwalk/", action: "Harborwalk guide",
  },
  {
    id: "piers-park-eastie", category: "views", name: "Piers Park", area: "East Boston",
    address: "95 Marginal St, East Boston, MA", bestFor: "The skyline across the harbor",
    tip: "Walk the 600-foot pier out to the pavilions. From this side of the harbor you can fit downtown and the passing boats in one shot.",
    url: "https://piersparksailing.org/about-us/piers-park", action: "Park guide",
  },
  {
    id: "view-boston", category: "views", name: "View Boston", area: "Back Bay",
    address: "800 Boylston St, Boston, MA", bestFor: "An indoor panorama",
    tip: "Check the cloud cover before buying a ticket for the Prudential Tower. General admission includes both the indoor and outdoor observation decks.",
    url: "https://viewboston.com/buy-tickets/", action: "Tickets",
  },
  {
    id: "peters-hill", category: "views", name: "Peters Hill", area: "Roslindale",
    address: "Peters Hill Gate, Arnold Arboretum, Boston, MA", bestFor: "Skyline above the trees",
    tip: "Enter the Arnold Arboretum at Peters Hill Gate on Flora Way, formerly Bussey Street. The uphill walk ends with a view of downtown over the tree canopy.",
    url: "https://arboretum.harvard.edu/venue/peters-hill/", action: "Trail directions",
  },
  {
    id: "bunker-hill", category: "views", name: "Bunker Hill Monument", area: "Charlestown",
    address: "43 Monument Square, Charlestown, MA", bestFor: "A free tower climb",
    tip: "Check with the lodge before taking on the 294 steps. The staircase is narrow, and the National Park Service may close it in bad weather.",
    url: "https://www.nps.gov/thingstodo/visit-bunker-hill.htm", action: "Climbing hours",
  },
  {
    id: "public-garden", category: "views", name: "Boston Public Garden", area: "Back Bay",
    address: "Boston Public Garden, Boston, MA", bestFor: "A slow walk by the lagoon",
    tip: "Cross the footbridge for a look down the lagoon. Loop back along the flower beds to see the Victorian garden from the water’s edge.",
    url: "https://www.boston.gov/parks/public-garden", action: "Garden guide",
  },
];

const runs: WherePlace[] = [
  {
    id: "pioneers-run-crew", category: "run-clubs", name: "PIONEERS Run Crew", area: "Boston",
    bestFor: "A first mile",
    tip: "Wednesdays at 6:30 PM. Pick one, three or five miles at your own pace. Check the crew’s latest meetup announcement before heading out.",
    url: "https://www.pioneersrc.com/pages/events", source: "https://www.pioneersrc.com/pages/events-list/weekly-crew-run-every-wednesday", action: "Crew updates",
  },
  {
    id: "frontrunners", category: "run-clubs", name: "Frontrunners Boston", area: "Public Garden",
    address: "Boston Public Garden Flagpole, Boston, MA", bestFor: "LGBTQ+ runners and allies",
    tip: "Meet by the tall flagpole on Saturdays at 10 AM. Choose a Charles River loop of 3.6, 5.2 or 7.2 miles. Arlington is the closest T stop.",
    url: "https://www.frontrunnersboston.org/", action: "Routes & meetups",
  },
  {
    id: "notch-run-club", category: "run-clubs", name: "Notch Run Club", area: "Brighton",
    address: "525 Western Ave, Brighton, MA", bestFor: "Walking or running",
    tip: "Meet at the Brighton taproom on Thursdays at 7 PM or Saturdays at 12:15 PM. Walkers are welcome and the social runs need no registration.",
    url: "https://notchrunclub.com/", action: "Social runs",
  },
  {
    id: "boston-road-runners", category: "run-clubs", name: "Boston Road Runners", area: "Back Bay",
    address: "760 Boylston St, Boston, MA", bestFor: "A weekday pace group",
    tip: "Tuesday’s 4.75-mile run leaves DICK’S House of Sport at 6:30 PM. The Saturday long run starts at a different address, Pavement Coffeehouse at 1096 Boylston Street.",
    url: "https://www.bostonroadrunners.org/boston-run-club/", action: "Distances & signup",
  },
  {
    id: "heartbreak", category: "run-clubs", name: "Heartbreak Hill Running Company", area: "South End",
    address: "652 Tremont St, Boston, MA", bestFor: "Coached speed work",
    tip: "Look for Thursday’s Signature Speed session at 6:30 PM. The four to six miles include warmup, drills and a cooldown. Select the Boston store when you RSVP.",
    url: "https://heartbreak.run/pages/boston", action: "Sessions & RSVP",
  },
  {
    id: "trackhouse", category: "run-clubs", name: "Tracksmith Trackhouse", area: "Back Bay",
    address: "285 Newbury St, Boston, MA", bestFor: "Special runs and relays",
    tip: "Check the Trackhouse calendar for group runs and one-off events. There are lockers upstairs for your gear. Confirm the starting line on the event page.",
    url: "https://www.tracksmith.com/pages/trackhouse", action: "Run calendar",
  },
];

const shopping: WherePlace[] = [
  {
    id: "newbury", category: "shopping", name: "Newbury Street", area: "Back Bay",
    address: "Newbury St & Arlington St, Boston, MA", bestFor: "A full afternoon of browsing",
    tip: "Start at the Public Garden end for designer storefronts, then walk toward Mass Ave for smaller shops, cafés and the shelves at Trident Booksellers.",
    url: "https://www.bu.edu/articles/2026/getting-to-know-your-neighborhood-newbury-street/", action: "Street guide",
  },
  {
    id: "sowa-studios", category: "shopping", name: "SoWa Art + Design District", area: "South End",
    address: "450 Harrison Ave, Boston, MA", bestFor: "Buying from artists",
    tip: "On the first Friday of the month, studios, shops and galleries at 450 and 460 Harrison open from 5 to 9 PM. Admission is free.",
    url: "https://www.sowaboston.com/first-fridays/", action: "First Fridays",
  },
  {
    id: "pru", category: "shopping", name: "Prudential Center", area: "Back Bay",
    address: "800 Boylston St, Boston, MA", bestFor: "Shopping on a rainy day",
    tip: "Use the indoor shopping arcade when the weather turns. Pick up Italian pantry staples at Eataly, then cross the covered bridge into Copley Place.",
    url: "https://www.prudentialcenter.com/shop/directory/", action: "Shop directory",
  },
  {
    id: "assembly", category: "shopping", name: "Assembly Row", area: "Somerville",
    address: "355 Artisan Way, Somerville, MA", bestFor: "Outlet shopping by T",
    tip: "Take the Orange Line to Assembly for outlet stores, sportswear and kitchen gear. The shops are outdoors, a short walk from the Mystic River.",
    url: "https://assemblyrow.com/explore/", action: "Store directory",
  },
  {
    id: "harvard-shops", category: "shopping", name: "Harvard Square", area: "Cambridge",
    address: "Harvard Square, Cambridge, MA", bestFor: "Books and gifts",
    tip: "Head to Harvard Book Store on Mass Ave and take the stairs down to the used books. Save time for the independent shops around Brattle Street.",
    url: "https://harvardsquare.com/places/category/shopping-retail/", action: "Browse stores",
    source: "https://www.harvard.com/shelves/used-books",
  },
];

export const wherePlaces: WherePlace[] = [...views, ...shopping, ...runs, ...whereFood, ...whereNights];

import gallery from "@/components/gallery/photos.json";
import guide from "@/components/guide/photos.json";
import { foodHalls } from "./foodHalls";
import { museums } from "./museumGuide";
import { localGuides, scenePhoto } from "./sceneGuides";
import { wherePlaces } from "./wherePlaces";
import type { WeekendRoute } from "./weekend";

// Resolve shared places here on the server. Only the six walks go to the browser.
const places = [
  ...localGuides.flatMap(item => item.stops), ...wherePlaces, ...foodHalls,
];

function place(id: string) {
  const item = places.find(entry => entry.id === id);
  if (!item?.address) throw new Error("Missing weekend location: " + id);
  return { name: item.name, address: item.address, url: item.url };
}

function scene(id: string) {
  const entry = localGuides.find(item => item.id === id)!;
  const licenseUrl = entry.credit.licenseUrl ?? (entry.credit.license === "CC0"
    ? "https://creativecommons.org/publicdomain/zero/1.0/" : "https://creativecommons.org/licenses/by-sa/4.0/");
  return { src: scenePhoto(entry.photo), alt: entry.alt, ...entry.credit, licenseUrl };
}

const fens = "https://www.emeraldnecklace.org/parks/back-bay-fens";
const harbor = "https://www.bostonharborwalk.org/";
const revere = "https://www.paulreverehouse.org/hours-prices/";
const gardner = museums.find(item => item.id === "gardner")!;
const ica = museums.find(item => item.id === "ica")!;

// Walks are estimates from the station or the preceding stop. Meal amounts are
// spending allowances. Standard admission comes from the linked operators.
export const weekendRoutes: WeekendRoute[] = [
  {
    id: "north-end", area: "North End", theme: "Pizza & pastry",
    line: "Green or Orange Line", station: "Haymarket", exit: "Return to Haymarket for the Green or Orange Line.",
    photo: scene("local-picks"),
    stops: [
      {
        ...place("modern-pastry"), time: "10:30 AM", walk: 6, price: 6, action: "Bakery",
        note: "Order a ricotta cannoli and eat it while the shell still cracks. Bring a little cash.",
      },
      {
        ...place("trail-revere"), budget: "regular", time: "11 AM", walk: 4, price: 6,
        url: revere, action: "Admission",
        note: "Step inside the timber house on North Square. A single ticket is below the $10 card minimum, so bring cash.",
      },
      {
        ...place("trail-revere"), name: "North Square", budget: "low", time: "11 AM", walk: 4, price: 0, action: "Trail guide",
        note: "Study the timber front of Paul Revere’s house from the cobblestones, then follow the brick trail toward the Prado.",
      },
      {
        ...place("regina-original"), time: "12 PM", walk: 9, price: 18, action: "Menu & hours",
        note: "Join the line for a brick-oven cheese pie at the original Thacher Street shop. The allowance assumes a shared pizza.",
      },
      {
        name: "Christopher Columbus Park", address: "110 Atlantic Ave, Boston", time: "1:45 PM", walk: 14, price: 0,
        url: harbor, action: "Harborwalk map",
        note: "Head back through the North End to the long trellis, then follow the water toward Long Wharf for ferry views.",
      },
    ],
  },
  {
    id: "seaport", area: "Seaport", theme: "Harbor views",
    line: "Silver Line SL1, SL2 or SL3", station: "Courthouse", exit: "Walk to South Station for the Red or Silver Line.",
    photo: { src: "/images/neighborhoods/seaport.jpg", alt: "Boston’s Seaport along the water", ...gallery.seaport },
    stops: [
      {
        name: ica.name, address: "25 Harbor Shore Dr, Boston", time: "10:30 AM", walk: 9,
        budget: "regular", price: 20, url: "https://my.icaboston.org/events", action: "Book tickets",
        note: "Start with the fourth-floor galleries. Save a few minutes for the long glass corridor facing the harbor.",
      },
      {
        name: "ICA waterfront steps", address: "25 Harbor Shore Dr, Boston", time: "10:30 AM", walk: 9,
        budget: "low", price: 0, url: ica.url, action: "Visitor guide",
        note: "Stay outside the galleries. Walk beneath the museum’s cantilever and look across the harbor to East Boston.",
      },
      {
        ...place("fan-pier"), time: "12 PM", walk: 9, price: 0, action: "Harborwalk guide",
        note: "Follow the water around Fan Pier. Frame the Custom House Tower between the boats and the curve of the railing.",
      },
      {
        name: "Flour Bakery + Cafe", address: "12 Farnsworth St, Boston", time: "12:45 PM", walk: 11, price: 19,
        url: "https://www.flourbakery.com/", action: "Menu & ordering",
        note: "Choose the Fort Point location for a sandwich on Farnsworth Street. Take a pastry to the channel if you have room.",
      },
      {
        name: "Congress Street Bridge", address: "306 Congress St, Boston", time: "2 PM", walk: 5, price: 0,
        url: "https://www.bostonteapartyship.com/", action: "Ship history",
        note: "Cross toward downtown for a look at the Tea Party ships from the bridge. Boarding the ships costs extra.",
      },
    ],
  },
  {
    id: "harvard", area: "Harvard Square", theme: "Art & books",
    line: "Red Line", station: "Harvard", exit: "Walk back to Harvard station on the Red Line.",
    photo: scene("harvard-square"), directWalk: 14,
    stops: [
      {
        ...place("harvard-art-museums"), time: "10:30 AM", walk: 10, price: 0, action: "Museum guide",
        note: "Start under the glass roof in the courtyard. Admission is free, so spend the morning in whichever gallery catches your eye.",
      },
      {
        ...place("harvard-book-store"), time: "12 PM", walk: 6, price: 0, action: "Used books",
        note: "Head downstairs to the secondhand shelves. The staff picks upstairs are worth a look on your way out.",
      },
      {
        name: "Pinocchio’s Pizza", address: "74 Winthrop St, Cambridge", time: "1:15 PM", walk: 7, price: 14,
        url: "https://harvardsquare.com/places/pinocchios-pizza/", action: "Hours & location",
        note: "Ask for a corner slice of Sicilian pizza. The late lunch leaves time for the Sunday opening.",
      },
      {
        ...place("brattle-theatre"), time: "2:30 PM", walk: 5, price: 13.50, budget: "regular", action: "Book a film",
        note: "Look for a matinee before 5 PM in this single-screen cinema. Shift the start to suit the day’s program.",
      },
      {
        name: "John F. Kennedy Park", address: "John F. Kennedy Memorial Park, Cambridge", budget: "low",
        time: "2:30 PM", walk: 6, price: 0, url: "https://www.mass.gov/locations/charles-river-reservation", action: "River map",
        note: "Take JFK Street toward the river and find a bench overlooking the Charles near the bridge.",
      },
    ],
  },
  {
    id: "brookline", area: "Coolidge Corner", theme: "Books & vintage",
    line: "Green Line C", station: "Coolidge Corner", exit: "Take the C branch back from Coolidge Corner.",
    photo: scene("coolidge-corner"), directWalk: 7,
    stops: [
      {
        ...place("zaftigs"), time: "10:30 AM", walk: 5, price: 23, action: "Deli menu",
        note: "Go for a late breakfast on Harvard Street. Try the potato pancakes and allow for a weekend line.",
      },
      {
        ...place("second-street"), time: "12 PM", walk: 3, price: 0, action: "Store hours",
        note: "Browse the secondhand streetwear, sneakers and bags. Purchases are separate from the day’s estimate.",
      },
      {
        ...place("booksmith-cellar"), time: "1 PM", walk: 4, price: 0, action: "Book cellar",
        note: "Go down a floor for used paperbacks and graphic novels. Leave time for the new releases upstairs.",
      },
      {
        ...place("coolidge-theatre"), time: "2 PM", walk: 3, price: 17, budget: "regular",
        url: "https://coolidge.org/", action: "Book a film",
        note: "Check the day’s showtimes and book a regular feature under the neon marquee. Some matinees cost less.",
      },
      {
        name: "Hall’s Pond Sanctuary", address: "Amory Playground, Brookline", time: "2 PM", walk: 17, price: 0, budget: "low",
        url: "https://www.brooklinema.gov/Facilities/Facility/Details/Nature-Sanctuaries-Hall39s-Pond-Sanctuar-5",
        action: "Sanctuary map", note: "Walk east toward Amory Street for the boardwalk and a quiet lap around the pond before dusk.",
      },
    ],
  },
  {
    id: "fenway", area: "Fenway", theme: "Gardens & cafés",
    line: "Green Line E", station: "Museum of Fine Arts", exit: "Use Fenway station on the Green Line D for the ride back.",
    photo: { src: "/images/guide/gardner.webp", ...guide.gardner },
    stops: [
      {
        name: gardner.name, address: "25 Evans Way, Boston", time: "10:30 AM", walk: 7, price: 25, budget: "regular",
        url: "https://tnew.gardnermuseum.org/events", action: "Book tickets", note: gardner.highlight,
      },
      {
        name: "Back Bay Fens", address: "Shattuck Visitor Center, Boston", time: "10:30 AM", walk: 9, price: 0, budget: "low",
        url: fens, action: "Park map", note: "Start at the old pump house on the Fenway. Follow the water toward the footbridges and look for herons among the reeds.",
      },
      {
        ...place("phinista-fenway"), time: "12:15 PM", walk: 14, price: 18, action: "Café menu",
        note: "Take a break on Peterborough Street for a bánh mì and Vietnamese coffee with salted cream.",
      },
      {
        name: "Fenway Victory Gardens", address: "Fenway Victory Gardens, Boston", time: "1:30 PM", walk: 8, price: 0, url: fens, action: "Garden guide",
        note: "Stick to the public paths between garden plots. In the colder months, follow the edge of the river instead.",
      },
      {
        ...place("fomu-fenway"), time: "2:30 PM", walk: 13, price: 7, action: "Flavors & hours",
        note: "Finish on Brookline Avenue with a scoop of coconut milk ice cream. Check the rotating flavors before picking one.",
      },
    ],
  },
  {
    id: "downtown", area: "Downtown", theme: "Freedom Trail",
    line: "Red or Green Line", station: "Park Street", exit: "Head to Haymarket on the Green or Orange Line.",
    photo: scene("freedom-trail"), directWalk: 16,
    stops: [
      {
        ...place("trail-common"), time: "10:30 AM", walk: 3, price: 0, action: "Trail map",
        note: "Find the brick path by the visitor center, then follow it past the gold dome and down Tremont Street.",
      },
      {
        name: "Granary Burying Ground", address: "95 Tremont St, Boston", time: "11:15 AM", walk: 9, price: 0,
        url: "https://www.thefreedomtrail.org/trail-sites/granary-burying-ground", action: "Site guide",
        note: "Look for the family names of Paul Revere and Samuel Adams. Keep following the bricks past King’s Chapel.",
      },
      {
        ...place("trail-old-state"), time: "12 PM", walk: 10, price: 18, budget: "regular",
        url: "https://revolutionaryspaces.org/visit/museum-admission/", action: "Book tickets",
        note: "Visit the galleries inside the Old State House. The ticket also covers the Old South Meeting House nearby.",
      },
      {
        ...place("trail-old-state"), time: "12 PM", walk: 10, price: 0, budget: "low", action: "Trail guide",
        note: "Stay in the plaza for the lion and unicorn on the façade. Look for the Boston Massacre marker underfoot.",
      },
      {
        ...place("boston-public-market"), time: "1:15 PM", walk: 10, price: 19, action: "Market vendors",
        note: "Finish with lunch above Haymarket. Try a pastrami sandwich or a sourdough bagel and a cup of cider.",
      },
    ],
  },
];

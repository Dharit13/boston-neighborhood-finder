import { bovasBakery, galleriaUmberto, modernPastry, modernPhoto, ogCategories } from "./bostonOGs";
import photos from "@/components/gallery/photos.json";
import { thriftShops, type ThriftShop } from "./cityThrift";

export type LocalPlace = Omit<ThriftShop, "kind"> & {
  kind: "North End" | "Coolidge Corner" | "Freedom Trail" | "Boston OGs"
    | "Jamaica Plain" | "East Boston" | "Harvard Square" | "Dorchester";
  photo: string;
};

export type LocalGuide = {
  group: "Neighborhood walks" | "Citywide guides" | "Food & drink" | "Arts & culture";
  id: string;
  label: string;
  title: string;
  intro: string;
  photo: string;
  alt: string;
  position: string;
  credit: { author: string; source: string; license: string; licenseUrl?: string };
  reading: { label: string; url: string };
  legacyArea?: string;
  stops: (LocalPlace | ThriftShop)[];
};

function shop(id: string) {
  const entry = thriftShops.find(item => item.id === id);
  if (!entry) throw new Error("Unknown shop in local guide: " + id);
  return entry;
}

export const localGuides: LocalGuide[] = [
  {
    id: "local-picks", label: "North End", group: "Neighborhood walks", title: "Take the cannoli.",
    legacyArea: "North End",
    intro: "Take Hanover Street over to Salem. Stop for an espresso, a square slice at lunch and a second cannoli for the walk home.",
    reading: { label: "WBUR inside the North End’s three cannoli kitchens", url: "https://www.wbur.org/news/2023/12/21/cannoli-italian-boston-north-end-mikes-pastry-bovas" },
    ...modernPhoto,
    stops: [
      modernPastry,
      {
        id: "caffe-vittoria", name: "Caffé Vittoria", kind: "North End", photo: "neighborhoods/north-end",
        address: "290–296 Hanover St, Boston", specialty: "Espresso since 1929",
        note: "Cross Hanover for an espresso at this 1929 café. Still have room for dessert? Make it an affogato.",
        url: "https://www.caffevittoria.com/",
      },
      galleriaUmberto,
      bovasBakery,
      shop("retrospect-vintage"),
    ],
  },
  {
    id: "coolidge-corner", label: "Coolidge Corner", group: "Neighborhood walks", title: "Meet at the marquee.",
    reading: { label: "BU Today’s Coolidge Corner guide", url: "https://www.bu.edu/articles/2026/getting-to-know-your-neighborhood-coolidge-corner/" },
    intro: "Ride the Green Line C to Coolidge Corner in Brookline. Spend the afternoon on Harvard Street and stay for a movie.",
    photo: "coolidge-corner", alt: "Coolidge Corner Theatre’s neon marquee at twilight", position: "50% 50%",
    credit: {
      author: "Sean Dudley", license: "CC0",
      source: "https://commons.wikimedia.org/wiki/File:Coolidge_Corner_Theater_Marquee_2023_02.jpg",
    },
    stops: [
      {
        id: "zaftigs", name: "Zaftigs Delicatessen", kind: "Coolidge Corner", photo: "neighborhoods/brookline",
        address: "335 Harvard St, Brookline", specialty: "Deli breakfast",
        note: "Split an order of potato pancakes. If breakfast is the whole point of the trip, get the banana-stuffed French toast.",
        url: "https://www.zaftigs.com/",
      },
      shop("second-street"),
      shop("booksmith-cellar"),
      {
        id: "coolidge-theatre", name: "Coolidge Corner Theatre", kind: "Coolidge Corner", photo: "coolidge-corner",
        address: "290 Harvard St, Brookline", specialty: "After Midnite",
        note: "Catch a movie under the neon sign. On Fridays and Saturdays, check the After Midnite lineup for cult films on the big screen.",
        url: "https://coolidge.org/programs/after-midnite",
      },
    ],
  },
  {
    id: "vintage-shops", label: "Vintage shops", group: "Citywide guides", title: "Start in Union Square.",
    reading: { label: "BU Today’s secondhand shopping guide", url: "https://www.bu.edu/articles/2026/thrift-stores-boston/" },
    intro: "Two Somerville shops are a short walk apart. Save the Cambridge racks for a second round in Harvard and Central squares.",
    photo: "vintage-rack", alt: "Colorful patterns on a rack of vintage clothes", position: "50% 50%",
    credit: {
      author: "MAKY.OREL", license: "CC0",
      source: "https://commons.wikimedia.org/wiki/File:Fabric_patterns_of_vintage_clothing_in_second-hand_shop.jpg",
    },
    stops: [shop("high-energy-vintage"), shop("blue-bandana-relics"), shop("attic-cambridge"), shop("great-eastern-trading")],
  },
  {
    id: "freedom-trail", label: "Freedom Trail", group: "Citywide guides", title: "Follow the red bricks.",
    intro: "The red path runs 2.5 miles from Boston Common to Charlestown. These four highlights leave time for a pastry break in the North End.",
    reading: { label: "Plan a visit with the Freedom Trail Foundation", url: "https://www.thefreedomtrail.org/visit" },
    photo: "freedom-trail", alt: "Bronze Freedom Trail marker set into the red brick path", position: "50% 50%",
    credit: {
      author: "Drork", license: "CC0",
      source: "https://commons.wikimedia.org/wiki/File:BostonFreedomTrail.JPG",
    },
    stops: [
      {
        id: "trail-common", kind: "Freedom Trail", name: "Boston Common", photo: "freedom-trail",
        specialty: "Start at Park Street", address: "139 Tremont St, Boston",
        note: "Step off the T at Park Street. Look for the red path by the visitor center and follow it toward the gold dome of the State House.",
        url: "https://www.thefreedomtrail.org/trail-sites/boston-common",
      },
      {
        id: "trail-old-state", kind: "Freedom Trail", name: "Old State House", photo: "freedom-trail",
        specialty: "Downtown", address: "206 Washington St, Boston",
        note: "Look up for the lion and unicorn on the east façade, then look down for the Boston Massacre marker in the plaza.",
        url: "https://www.thefreedomtrail.org/trail-sites/old-state-house",
      },
      {
        id: "trail-revere", kind: "Freedom Trail", name: "Paul Revere House", photo: "freedom-trail",
        specialty: "North Square", address: "19 North Square, Boston",
        note: "Find the dark wooden house in North Square. This is a good spot to break for a cannoli before walking on to Old North Church.",
        url: "https://www.thefreedomtrail.org/trail-sites/paul-revere-house",
      },
      {
        id: "trail-bunker", kind: "Freedom Trail", name: "Bunker Hill Monument", photo: "freedom-trail",
        specialty: "Charlestown", address: "43 Monument Square, Charlestown",
        note: "Finish on Breed’s Hill. Check with the National Park Service before counting on a climb to the top.",
        url: "https://www.thefreedomtrail.org/trail-sites/bunker-hill-monument",
      },
    ],
  },
  {
    ...ogCategories[0], id: "boston-ogs", label: "Boston OGs", group: "Citywide guides",
    stops: ogCategories.flatMap(category => category.stops),
  },
  {
    id: "jamaica-plain", label: "Jamaica Plain", group: "Neighborhood walks", title: "A scoop and a lap.",
    legacyArea: "Jamaica Plain",
    intro: "Start on South Street, follow Centre to J.P. Licks and head down Pond Street with your cone.",
    photo: "neighborhoods/jamaica-plain", alt: "Jamaica Pond in the Emerald Necklace", position: "50% 50%",
    credit: photos["jamaica-plain"],
    reading: {
      label: "BU Today’s guide to Jamaica Plain",
      url: "https://www.bu.edu/articles/2025/getting-to-know-your-neighborhood-jamaica-plain/",
    },
    stops: [
      {
        id: "papercuts", name: "Papercuts Bookshop", kind: "Jamaica Plain", photo: "neighborhoods/jamaica-plain",
        address: "60 South St, Jamaica Plain", specialty: "Independent bookseller",
        note: "Start at the new nonfiction table. Check the next author talk before you leave, since some readings take place nearby at Eliot Hall.",
        url: "https://papercutsjp.com/",
      },
      shop("forty-south-street"),
      {
        id: "jp-licks", name: "J.P. Licks", kind: "Jamaica Plain", photo: "neighborhoods/jamaica-plain",
        address: "659 Centre St, Jamaica Plain", specialty: "Ice cream on Centre Street",
        note: "Try a seasonal flavor in the neighborhood that gave the shop its name. Get a cup if you’re carrying a stack of books.",
        url: "https://jplicks.com/locations/f/boston-~amp~-brookline/30/",
      },
      {
        id: "jamaica-pond", name: "Jamaica Pond Boathouse", kind: "Jamaica Plain", photo: "neighborhoods/jamaica-plain",
        address: "507 Jamaicaway, Jamaica Plain", specialty: "1.5-mile loop",
        note: "Meet by the boathouse and take a lap around the pond. The shoreline path brings you right back to the bandstand.",
        url: "https://www.emeraldnecklace.org/parks/jamaica-pond",
      },
    ],
  },
  {
    id: "east-boston", label: "East Boston", group: "Neighborhood walks", title: "The view from Eastie.",
    legacyArea: "East Boston",
    intro: "Take the Blue Line to Maverick. Walk the waterfront from the courts at LoPresti to the working shipyard on Marginal Street.",
    photo: "neighborhoods/east-boston", alt: "Downtown Boston across the harbor from Piers Park", position: "50% 50%",
    credit: photos["east-boston"],
    reading: {
      label: "Boston Harbor Now’s pier walk",
      url: "https://www.bostonharbornow.org/boston-harborwalk-along-the-historic-piers-of-charlestown-and-east-boston/",
    },
    stops: [
      {
        id: "lopresti-park", name: "LoPresti Park", kind: "East Boston", photo: "neighborhoods/east-boston",
        address: "33 Sumner St, East Boston", specialty: "Waterfront basketball",
        note: "Bring a basketball. You can shoot around with the skyline behind you just a few blocks from Maverick.",
        url: "https://www.bostonharbornow.org/harborwalk-observations-mlk-schloar-blog/",
      },
      {
        id: "piers-park", name: "Piers Park", kind: "East Boston", photo: "neighborhoods/east-boston",
        address: "95 Marginal St, East Boston", specialty: "Harbor views",
        note: "Walk all 600 feet out to the pavilions. Look for the tribute to Donald McKay, who built clipper ships in East Boston.",
        url: "https://piersparksailing.org/about-us/piers-park",
      },
      {
        id: "ica-watershed", name: "ICA Watershed", kind: "East Boston", photo: "neighborhoods/east-boston",
        address: "256 Marginal St, East Boston", specialty: "Free summer exhibition",
        note: "In summer, walk into the shipyard for the ICA’s free exhibition. You only need a ticket if you’re taking the museum’s water shuttle.",
        url: "https://www.icaboston.org/ica-watershed/",
      },
      {
        id: "downeast-cider", name: "Downeast Cider House", kind: "East Boston", photo: "neighborhoods/east-boston",
        address: "256 Marginal St, Bldg 32, East Boston", specialty: "Cider flights · 21+",
        note: "The weekend taproom sits among the production tanks. Pick your flavors carefully, since the limit is one flight per person per day.",
        url: "https://downeastcider.com/pages/visit",
      },
    ],
  },
  {
    id: "harvard-square", label: "Harvard Square", group: "Neighborhood walks", title: "Two basements in the Square.",
    intro: "Spend the afternoon in the galleries, then head downstairs for secondhand books on Mass Ave and live music on Palmer Street.",
    photo: "neighborhoods/cambridge-harvard", alt: "Harvard Square on an autumn night in Cambridge", position: "50% 50%",
    credit: photos["cambridge-harvard"],
    reading: {
      label: "Harvard Square Business Association’s neighborhood guide",
      url: "https://harvardsquare.com/media_room/getting-to-know-your-neighborhood-harvard-square/",
    },
    stops: [
      {
        id: "harvard-art-museums", name: "Harvard Art Museums", kind: "Harvard Square", photo: "neighborhoods/cambridge-harvard",
        address: "32 Quincy St, Cambridge", specialty: "Free admission",
        note: "Pick a single gallery and linger. Admission is free for everyone Tuesday through Sunday, so you can come back for the rest.",
        url: "https://www.harvard.edu/campus/museums/",
      },
      {
        id: "harvard-book-store", name: "Harvard Book Store", kind: "Harvard Square", photo: "neighborhoods/cambridge-harvard",
        address: "1256 Massachusetts Ave, Cambridge", specialty: "Used book basement",
        note: "Head downstairs for the used shelves. Leave a little time for the foreign-language titles and the children’s books.",
        url: "https://www.harvard.com/shelves/used-books",
      },
      {
        id: "brattle-theatre", name: "The Brattle Theatre", kind: "Harvard Square", photo: "neighborhoods/cambridge-harvard",
        address: "40 Brattle St, Cambridge", specialty: "Repertory cinema",
        note: "Check the calendar for a revival or a double feature. The theater is one block from the Harvard Square T stop.",
        url: "https://brattlefilm.org/",
      },
      {
        id: "club-passim", name: "Club Passim", kind: "Harvard Square", photo: "neighborhoods/cambridge-harvard",
        address: "47 Palmer St, Cambridge", specialty: "Folk music & open mics",
        note: "Prefer a live show? Look for the basement entrance in the old carriage house. Check the calendar for occasional open mics.",
        url: "https://www.passim.org/live-music/",
      },
    ],
  },
  {
    id: "dorchester", label: "Dorchester", group: "Neighborhood walks", title: "Down Dot Ave to the beach.",
    legacyArea: "Dorchester",
    intro: "Get off the Red Line at Fields Corner. Walk north through Boston’s Little Saigon and save the bánh mì for the water at Savin Hill.",
    photo: "neighborhoods/dorchester-north", alt: "An American flag hanging from a metal frame in Dorchester", position: "50% 50%",
    credit: photos["dorchester-north"],
    reading: { label: "Boston Little Saigon’s events and oral histories", url: "https://www.bostonlittlesaigon.org/" },
    stops: [
      {
        id: "fields-corner-library", name: "Fields Corner Library", kind: "Dorchester", photo: "neighborhoods/dorchester-north",
        address: "1520 Dorchester Ave, Dorchester", specialty: "Outdoor reading terrace",
        note: "Look for the bilingual signs in English and Vietnamese. In good weather, take a book out to the second-floor reading terrace.",
        url: "https://www.bpl.org/locations/fields-corner/",
      },
      {
        id: "pho-le", name: "Phở Lê", kind: "Dorchester", photo: "neighborhoods/dorchester-north",
        address: "1356 Dorchester Ave, Dorchester", specialty: "Vietnamese beef noodle soup",
        note: "For a bowl with a bit of everything, order phở đặc biệt. The house beef soup includes brisket, tendon and tripe.",
        url: "https://pholedorchester.com/",
      },
      {
        id: "ba-le", name: "Ba Le", kind: "Dorchester", photo: "neighborhoods/dorchester-north",
        address: "1052 Dorchester Ave, Dorchester", specialty: "Bánh mì & Vietnamese coffee",
        note: "Grab a bánh mì for later. Order the iced drip coffee with condensed milk for the walk over to Savin Hill.",
        url: "https://www.boston.com/food/the-dish/2025/03/28/dorchester-food-guide-yes-chef-jody-adams/",
      },
      {
        id: "savin-hill-beach", name: "Savin Hill & Malibu Beach", kind: "Dorchester", photo: "neighborhoods/dorchester-north",
        address: "68 Denny St, Dorchester", specialty: "Malibu Beach boardwalk",
        note: "Take the sandwich out to the boardwalk at Malibu Beach. Leave time to walk back before the beach closes at sunset.",
        url: "https://www.mass.gov/locations/savin-hill-and-malibu-beach",
      },
    ],
  },
];

export function placeMap(place: LocalPlace | ThriftShop) {
  return "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(`${place.name}, ${place.address}, MA`);
}

export function scenePhoto(file: string) {
  return file.startsWith("neighborhoods/") ? `/images/${file}.jpg` : `/images/scene/local/${file}.jpg`;
}

export const searchable = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[’']/g, "");

export function walkingRoute(stops: LocalGuide["stops"]) {
  const addresses = stops.map(stop => stop.address + ", MA");
  return "https://www.google.com/maps/dir/?" + new URLSearchParams({
    api: "1", origin: addresses[0], destination: addresses[addresses.length - 1],
    waypoints: addresses.slice(1, -1).join("|"), travelmode: "walking",
  });
}

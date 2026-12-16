import type { LocalGuide, LocalPlace } from "./sceneGuides";

// These three stops are also on the North End walk. Keep a single bookmark per place.
export const modernPastry: LocalPlace = {
  id: "modern-pastry", name: "Modern Pastry", kind: "North End", photo: "modern-pastry",
  address: "257 Hanover St, Boston", specialty: "Cannoli to order",
  note: "Skip the line at Mike’s and head to Modern for a ricotta cannoli filled to order. Bring cash and eat it while the shell still cracks.",
  url: "https://modernpastry.com/",
};

export const galleriaUmberto: LocalPlace = {
  id: "galleria-umberto", name: "Galleria Umberto", kind: "North End", photo: "neighborhoods/north-end",
  address: "289 Hanover St, Boston", specialty: "Cash-only Sicilian pizza",
  note: "Bring cash for a square of Sicilian pizza across from Caffé Vittoria. Go early for lunch. Once the last tray goes, that’s it for the day.",
  url: "https://www.bu.edu/articles/2026/getting-to-know-your-neighborhood-the-north-end/",
};

export const bovasBakery: LocalPlace = {
  id: "bovas-bakery", name: "Bova’s Bakery", kind: "North End", photo: "neighborhoods/north-end",
  address: "134 Salem St, Boston", specialty: "Open 24/7",
  note: "Bova’s is open 24/7. Ask for the Florentine cannoli. The family rolls each warm almond brittle shell around a wooden peg before filling it with ricotta.",
  url: "https://bovabakeryboston.net/faqs/",
};

export const modernPhoto = {
  photo: "modern-pastry", alt: "Modern Pastry’s red sign and striped awning on Hanover Street", position: "50% 100%",
  credit: {
    author: "David Adam Kess", license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:North_End_of_Boston_Hanover_Street_%28Modern_Pastry%29_pic.2o3_%28Boston%2C_Massachusetts%29_Photography_by_David_Adam_Kess_-_USA_-_2019.jpg",
  },
};

// First stop is the storefront in the category photograph.
export const ogCategories: LocalGuide[] = [
  {
    id: "pizza", label: "Pizza", group: "Food & drink", title: "By the pie or the square?",
    intro: "Walk from Thacher Street to Hanover for two takes on North End pizza. For Santarpio’s, take the Blue Line to Maverick.",
    reading: { label: "Eater’s history of all three pizzerias", url: "https://boston.eater.com/2019/7/23/20679251/boston-pizza-galleria-umberto-pizzeria-regina-santarpios" },
    photo: "regina-pizzeria", alt: "The red Regina Pizzeria sign on the original North End storefront", position: "30% 15%",
    credit: {
      author: "Rhododendrites", license: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Regina_Pizzeria_%2810868%29.jpg",
    },
    stops: [
      {
        id: "regina-original", name: "Regina Pizzeria", kind: "Boston OGs", photo: "regina-pizzeria",
        specialty: "North End · Brick-oven pizza", address: "11½ Thacher St, Boston",
        note: "Start with a plain cheese pie at the original Regina. The brick oven on Thacher Street has been turning out pizzas since 1926.",
        url: "https://www.reginapizza.com/north_end.html",
      },
      {
        id: "santarpios", name: "Santarpio’s Pizza", kind: "Boston OGs", photo: "neighborhoods/east-boston",
        specialty: "East Boston · Pizza & barbecue", address: "111 Chelsea St, East Boston",
        note: "Order the grilled sausage with hot cherry peppers while you wait for your pie. On a sausage pizza, look for the meat under the cheese.",
        url: "https://www.santarpiospizza.com/",
      },
      galleriaUmberto,
    ],
  },
  {
    id: "seafood", label: "Seafood", group: "Food & drink", title: "Where to sit for oysters.",
    intro: "Take a stool on Union Street for a dozen on the half shell. For a lobster roll, follow the waterfront from Atlantic Avenue to the Seaport.",
    reading: { label: "How the Hook family got started", url: "https://jameshooklobster.com/about-us" },
    photo: "og-seafood", alt: "The gold-lettered Union Oyster House sign hanging above Union Street", position: "50% 43%",
    credit: {
      author: "Sayamindu Dasgupta", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Union_Oyster_House.jpg",
    },
    stops: [
      {
        id: "union-oyster", name: "Union Oyster House", kind: "Boston OGs", photo: "og-seafood",
        specialty: "Downtown · Raw bar", address: "41 Union St, Boston",
        note: "Ask for a seat at the curved oyster bar to watch the shuckers work. The counter dates back to 1826.",
        url: "https://unionoysterhouse.com/pages/history.html",
      },
      {
        id: "james-hook", name: "James Hook & Co.", kind: "Boston OGs", photo: "neighborhoods/financial-district",
        specialty: "Waterfront · Lobster rolls", address: "440 Atlantic Ave, Boston",
        note: "The Hook family started selling lobster in 1925. Order a roll with warm butter or go the New England route with mayo.",
        url: "https://jameshooklobster.com/dinein-menu",
      },
      {
        id: "yankee-lobster", name: "Yankee Lobster", kind: "Boston OGs", photo: "neighborhoods/seaport",
        specialty: "Seaport · Crab & lobster", address: "300 Northern Ave, Boston",
        note: "At the Zanti family’s seafood counter, the Crobster gets you half crab and half lobster in one roll.",
        url: "https://yankeelobstercompany.com/menu/",
      },
    ],
  },
  {
    id: "diners", label: "Diners", group: "Food & drink", title: "Breakfast at the counter.",
    intro: "Coming in late at South Station? Walk over to Kneeland Street. In the morning, try turkey hash in the South End or French toast on Beacon Hill.",
    reading: { label: "Inside Charlie’s 30-seat diner", url: "https://www.charliessandwichshoppe.com/" },
    photo: "og-diner", alt: "The coffee cup sign above the blue and silver South Street Diner", position: "50% 10%",
    credit: {
      author: "4300streetcar", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:South_Street_Diner_Boston_March_2025.jpg",
    },
    stops: [
      {
        id: "south-street-diner", name: "South Street Diner", kind: "Boston OGs", photo: "og-diner",
        specialty: "Leather District · All-day breakfast", address: "178 Kneeland St, Boston",
        note: "Built in 1947 to feed factory workers, the old Blue Diner still serves breakfast for dinner. Check winter hours before a late visit.",
        url: "https://southstreetdiner.com/",
      },
      {
        id: "charlies-sandwich", name: "Charlie’s Sandwich Shoppe", kind: "Boston OGs", photo: "neighborhoods/south-end",
        specialty: "South End · Turkey hash", address: "429 Columbus Ave, Boston",
        note: "Order two eggs with the house turkey hash. The photographs on the walls tell the story of this South End lunch counter, open since 1927.",
        url: "https://www.charliessandwichshoppe.com/menu",
      },
      {
        id: "paramount-beacon-hill", name: "The Paramount", kind: "Boston OGs", photo: "neighborhoods/beacon-hill",
        specialty: "Beacon Hill · French toast", address: "44 Charles St, Boston",
        note: "Try the caramel and banana French toast at the Charles Street original, then walk down the hill to the Public Garden.",
        url: "https://www.paramountboston.com/beacon-hill/",
      },
    ],
  },
  {
    id: "bakeries", label: "Bakeries", group: "Food & drink", title: "Two kinds of cannoli.",
    intro: "Compare Modern’s crisp shell with Bova’s almond Florentine a block away. Across town, the regulars at Mike’s start the day with coffee and a doughnut.",
    ...modernPhoto,
    reading: { label: "WBUR inside the North End’s cannoli kitchens", url: "https://www.wbur.org/news/2023/12/21/cannoli-italian-boston-north-end-mikes-pastry-bovas" },
    stops: [
      modernPastry, bovasBakery,
      {
        id: "mikes-donuts", name: "Mike’s Donuts", kind: "Boston OGs", photo: "neighborhoods/mission-hill",
        specialty: "Mission Hill · Doughnuts", address: "1524 Tremont St, Boston",
        note: "Go for an old-fashioned doughnut and coffee across from Mission Church. Neighbors have been meeting here for more than 50 years.",
        url: "https://missionhillgazette.com/2026/01/02/mikes-donuts-a-classic-donut-shop-offering-more-than-just-sweet-treats/",
      },
    ],
  },
  {
    id: "live-music", label: "Live music", group: "Arts & culture", title: "Behind the red door.",
    intro: "Wally’s pairs student musicians with working players on Mass Ave. For a touring band or a seated jazz show, head west toward Allston.",
    reading: { label: "The Paradise’s first shows in 1977", url: "https://www.mmone.org/paradise-rock-club/" },
    photo: "og-music", alt: "The hanging jazz club sign and red door of Wally’s Café on Mass Ave", position: "50% 30%",
    credit: {
      author: "DovC123", license: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Wally%27s_Cafe,_2023.jpg",
    },
    stops: [
      {
        id: "wallys-jazz", name: "Wally’s Café Jazz Club", kind: "Boston OGs", photo: "og-music",
        specialty: "South End · Jazz jams", address: "427 Massachusetts Ave, Boston",
        note: "Come early for the student jam session or stay for the night set. The family has been running Wally’s since 1947.",
        url: "https://wallyscafe.com/ritual/",
      },
      {
        id: "paradise-rock-club", name: "Paradise Rock Club", kind: "Boston OGs", photo: "neighborhoods/allston",
        specialty: "Comm Ave · Rock shows", address: "967 Commonwealth Ave, Boston",
        note: "Get to the Dise in time for the opener. If the floor is packed, check the view from the balcony.",
        url: "https://crossroadspresents.com/pages/paradise-rock-club",
      },
      {
        id: "scullers-jazz", name: "Scullers Jazz Club", kind: "Boston OGs", photo: "neighborhoods/allston",
        specialty: "Allston · Jazz concerts", address: "400 Soldiers Field Rd, Boston",
        note: "Go through the DoubleTree doors for the ground-floor jazz club. Scullers has booked artists here since 1989. Check for dinner-and-show tickets.",
        url: "https://scullersjazz.com/",
      },
    ],
  },
  {
    id: "books-records", label: "Books & records", group: "Arts & culture", title: "From book carts to vinyl.",
    intro: "Start on West Street downtown. Take the Green Line to Hynes for a book and breakfast, then walk up Comm Ave to the record bins in Kenmore Square.",
    reading: { label: "The story of Trident on Newbury Street", url: "https://tridentbookscafe.com/our-story-0" },
    photo: "og-books", alt: "Outdoor book carts beside Brattle Book Shop’s yellow awning", position: "50% 95%",
    credit: {
      author: "Sharon Mollerus", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Brattle_Book_Shop.jpg",
    },
    stops: [
      {
        id: "brattle-book-shop", name: "Brattle Book Shop", kind: "Boston OGs", photo: "og-books",
        specialty: "Downtown Crossing · Used books", address: "9 West St, Boston",
        note: "Browse the carts in the outdoor sale lot first. Inside, two floors of used books lead up to a third floor of rare editions.",
        url: "https://www.brattlebookshop.com/",
      },
      {
        id: "trident-books", name: "Trident Booksellers & Café", kind: "Boston OGs", photo: "neighborhoods/back-bay",
        specialty: "Back Bay · Books & coffee", address: "338 Newbury St, Boston",
        note: "The Flynn family put a café inside a bookstore here in 1984. Pick a paperback from the shelves and start it over breakfast.",
        url: "https://tridentbookscafe.com/about-us",
      },
      {
        id: "nuggets-records", name: "Nuggets", kind: "Boston OGs", photo: "neighborhoods/fenway-kenmore",
        specialty: "Kenmore Square · Vinyl records", address: "486 Commonwealth Ave, Boston",
        note: "Dig through the local music section, then check the old rock magazines and cassettes. Nuggets has been trading records since 1978.",
        url: "https://www.bu.edu/articles/2026/getting-to-know-your-neighborhood-kenmore-square/",
      },
    ],
  },
];

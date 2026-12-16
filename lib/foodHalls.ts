// Counter picks and visiting notes checked on December 15, 2026. An opening
// date belongs to the whole venue, not a recent tenant or a rebrand.
export type FoodHall = {
  id: string;
  name: string;
  area: string;
  city: "Boston" | "Cambridge" | "Somerville" | "Malden" | "Waltham";
  address: string;
  stop?: string;
  tip: string;
  orders: [string, string][];
  url: string;
  visit?: string;
  opened?: { date: string; source: string };
};

export const foodHalls: FoodHall[] = [
  {
    id: "high-street-place", name: "High Street Place", area: "Financial District", city: "Boston",
    address: "100 High St, Boston, MA", stop: "place-sstat",
    tip: "Meet under the big screen for a game. Get your food early, since the kitchens close an hour before the bars. The hall is closed on Sundays.",
    orders: [["Mike & Patty’s", "Breakfast sandwich"], ["Haley Jane’s", "Fried chicken sandwich"], ["Fuji at HSP", "Sushi"]],
    url: "https://www.highstreetplace.com/food-and-beverage/",
    visit: "https://www.highstreetplace.com/visit/",
    opened: { date: "2022-03", source: "https://boston.eater.com/22957976/high-street-place-boston-food-hall-eating-drinking-guide" },
  },
  {
    id: "novo-marketplace", name: "Novo Marketplace", area: "Allston", city: "Boston",
    address: "122 Brighton Ave, Allston, MA", stop: "place-harvd",
    tip: "Bring a friend and split the noodles so you have room for a stack of Japanese soufflé pancakes. Check each counter’s schedule before heading over.",
    orders: [["Noodle Lab", "Hand-pulled Uyghur noodles"], ["Fluffy Fluffy", "Soufflé pancakes"]],
    url: "https://novomarketplace.com/food--drinks", visit: "https://novomarketplace.com/contact",
    opened: { date: "2026-05", source: "https://www.axios.com/local/boston/2026/05/01/novo-marketplace-allston-asian-cuisine" },
  },
  {
    id: "eastern-edge", name: "Eastern Edge Food Hall", area: "Kendall Square", city: "Cambridge",
    address: "290 Main St, Cambridge, MA", stop: "place-knncl",
    tip: "Step off the Red Line and into the ground floor of MIT’s Building E39. Ma Minh makes the rolls to order, so start there and grab juice while you wait.",
    orders: [["Ma Minh", "Summer rolls and sugarcane juice"], ["Perilla’s", "Bulgogi bowl"]],
    url: "https://www.easternedgefoodhall.com/eat-and-drink", visit: "https://www.easternedgefoodhall.com/visit",
    opened: { date: "2026-02", source: "https://thetech.com/2026/02/26/eastern-edge-food-hall" },
  },
  {
    id: "the-alley", name: "The Alley", area: "Post Office Square", city: "Boston",
    address: "1 Post Office Square, Boston, MA", stop: "place-state",
    tip: "Use the Pearl Street entrance. One operator runs the café, restaurant and bar here. Come with a group for ping-pong or shuffleboard after dinner.",
    orders: [["The Morning Edition", "Coffee and breakfast"], ["The Main Edition", "Pizza for the table"]],
    url: "https://www.alleyboston.com/", visit: "https://www.alleyboston.com/the-alley-location-and-hours",
    opened: { date: "2026-06", source: "https://www.boston.com/food/restaurants/2026/07/02/best-restaurant-openings-july-2-2026/" },
  },
  {
    id: "hub-hall", name: "Hub Hall", area: "North Station", city: "Boston",
    address: "80 Causeway St, Boston, MA", stop: "place-north",
    tip: "Heading to TD Garden? Grab a slice before the crowd arrives. If you have a longer wait for a train, sit down for a bowl of ramen.",
    orders: [["Crisp", "Pizza"], ["Momosan", "Japanese ramen"]],
    url: "https://www.hubhallboston.com/eat", visit: "https://www.hubhallboston.com/",
  },
  {
    id: "the-lineup", name: "The Lineup", area: "Downtown Crossing", city: "Boston",
    address: "250 Devonshire St, Boston, MA", stop: "place-dwnxg",
    tip: "Look for The Connector inside Winthrop Center. Go on a weekday between 11 AM and 3 PM for the widest choice of lunch counters.",
    orders: [["Big Grin", "Smash burger"], ["Gatto Pazzo", "Neapolitan pizza"], ["IRIS Mezze", "Mediterranean pita"]],
    url: "https://www.lineupandeat.com/", visit: "https://www.lineupandeat.com/location/the-lineup/",
  },
  {
    id: "time-out-market", name: "Time Out Market Boston", area: "Fenway", city: "Boston",
    address: "401 Park Dr, Boston, MA", stop: "place-fenwy",
    tip: "Use the Fenway stop on the Green Line’s D branch for the walk to 401 Park. If you’re going to a game, agree on a table before everyone splits up to order.",
    orders: [["Cusser’s", "Roast beef sandwich"], ["Taqueria El Barrio", "Tacos"], ["Union Square Donuts", "Doughnut"]],
    url: "https://www.timeout.com/time-out-market-boston",
  },
  {
    id: "boston-public-market", name: "Boston Public Market", area: "Haymarket", city: "Boston",
    address: "100 Hanover St, Boston, MA", stop: "place-haecl",
    tip: "The indoor market sits right above Haymarket station. Have lunch here and pick up New England produce on the way out. Individual stalls set their own hours.",
    orders: [["Bagel Guild", "Sourdough bagel"], ["Beantown Pastrami Co.", "Hand-carved pastrami sandwich"], ["Red Apple Farm", "Apple cider"]],
    url: "https://bostonpublicmarket.org/vendors/", visit: "https://bostonpublicmarket.org/faq/",
  },
  {
    id: "quincy-market", name: "Quincy Market Colonnade", area: "Faneuil Hall", city: "Boston",
    address: "Quincy Market, South Market St, Boston, MA", stop: "place-aqucl",
    tip: "The food counters run through the long central building. Walk the length of the hall before ordering, then head out toward the waterfront.",
    orders: [["Boston Chowda", "New England clam chowder"], ["Bakey", "Babka"]],
    url: "https://faneuilhallmarketplace.com/dining/quincy-market-colonnade",
    visit: "https://faneuilhallmarketplace.com/tourism/faneuil-hall-parking-and-directions",
  },
  {
    id: "canalside", name: "CanalSide Food + Drink", area: "East Cambridge", city: "Cambridge",
    address: "100 CambridgeSide Pl, Cambridge, MA", stop: "place-lech",
    tip: "Head to the canal side of CambridgeSide for a waterfront table. Check the events calendar for trivia or music bingo before picking a night.",
    orders: [["Lala’s", "Naturally leavened pizza"], ["Nu Burger", "Korean bulgogi burger"]],
    url: "https://www.cambridgeside.com/shop/dining", visit: "https://www.cambridgeside.com/canalside",
  },
  {
    id: "bow-market", name: "Bow Market", area: "Union Square", city: "Somerville",
    address: "1 Bow Market Way, Somerville, MA", stop: "place-unsqu",
    tip: "Enter from Somerville Avenue beside Union Tavern. The shops face an open courtyard, so plan around the weather and check individual shop hours.",
    orders: [["Saus", "Vegetarian poutine"], ["Buenas", "Take-and-bake empanadas"]],
    url: "https://www.bowmarketsomerville.com/", visit: "https://www.bowmarketsomerville.com/faq-index",
  },
  {
    id: "99-asian-supermarket", name: "99 Asian Supermarket", area: "Broadway", city: "Malden",
    address: "60 Broadway, Malden, MA",
    tip: "Go inside the supermarket for the food court. Split an order of Cantonese roast meats, then take a bánh mì home for later.",
    orders: [["Fat Boy BBQ", "Roast duck and char siu"], ["Ba Lẹ", "Vietnamese bánh mì"]],
    url: "https://www.balebanhmiboston.com/", visit: "https://www.cityofmalden.org/m/newsflash/home/detail/1218",
  },
  {
    id: "craft-citypoint", name: "Craft Food Halls at CityPoint", area: "CityPoint", city: "Waltham",
    address: "200 Fifth Ave, Waltham, MA",
    tip: "The three kitchens share an ordering system, so a group can order together at one kiosk. There’s free parking outside and shuffleboard inside.",
    orders: [["Project X", "Margherita pizza"], ["Vessel", "Grain bowl"]],
    url: "https://www.craftfoodhalls.com/city-point-waltham",
  },
];

export function hallArea(hall: FoodHall) {
  return hall.city === "Boston" ? hall.area : hall.area + " · " + hall.city;
}

export const hallPhoto = {
  src: "/images/resources/food-hall-boston.jpg",
  alt: "Shoppers between the food counters at Boston Public Market.",
  author: "NewtonCourt",
  source: "https://commons.wikimedia.org/wiki/File:Boston_Public_Market_Q%27s_Nuts.jpg",
  license: "https://creativecommons.org/licenses/by-sa/4.0/",
};

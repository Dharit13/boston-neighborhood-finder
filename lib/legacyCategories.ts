// Editorial groupings for the 2023–26 winners, checked December 15, 2026.
// Boston publishes names, award years and neighborhoods, but no business types.
// https://www.boston.gov/departments/small-business/legacy-business-program
// Match the published names so new winners stay searchable until reviewed.
const winners = {
  Restaurants: [
    "@UNION", "The Tip Tap Room", "Devlins Restaurant", "Brewers Fork", "Rincon Caribeño",
    "Cafe Polonia", "Yoma", "Peach Farm Restaurant", "Black Seed Cafe & Grill", "Angela’s Cafe",
    "Italian Express", "La Hacienda Restaurant", "Rino’s Place", "Ali’s Roti Shop", "Penguin Pizza",
    "Regina Pizzeria", "Merengue Restaurant", "Drydock Cafe", "Restaurante Cesaria", "Vaughn Fish & Chips",
    "Alex’s Chimis", "Sophia’s Grotto", "Anshur Restaurant", "Winsor Dim Sum", "Pho Hoa",
    "Taquería Jalisco", "India Quality", "Richy’s", "El Oriental de Cuba", "Pleasant Cafe",
    "Ideal Sub Shop", "Silver Slipper Restaurant",
  ],
  "Bakeries & cafés": [
    "Phillips Chocolates", "Helados Juli’s", "Spinelli’s", "Caffe Paradiso", "May’s Cake House",
    "Ba Le", "Greenhills Irish Bakery", "The Ice Creamsmith", "Gondres Bakery", "Daniel’s Bakery",
    "Mei Sum Bakery", "Mike’s Donuts", "Parziale’s Bakery", "Twin Donuts", "Au Beurre Chaud Bakery",
    "Ron’s Gourmet Ice Cream", "Le Foyer Bakery", "Caffe Dello Sport", "Deja Brew", "Sugar Bakery",
  ],
  "Bars & nightlife": [
    "Club Cafe", "Mission Bar and Grill", "Jacques’ Cabaret", "Warren Tavern", "JJ Foley’s Cafe",
    "The Corrib Pub", "Cornwall’s", "Brendan Behan Pub", "The Tam", "Slade’s Bar & Grill", "Wally’s Cafe",
  ],
  "Arts & culture": [
    "Roxbury Center for the Performing Arts", "West Roxbury School of Dance", "Dance Academy",
    "The Bay State Banner", "Dorchester Reporter", "El Mundo", "Chez-Vous Roller Skating Rink",
  ],
  Markets: [
    "Happy Supermarket", "Tutto Italiano", "City Feed and Supply", "American Provisions", "Sanchez Market",
    "Rosa’s Liquors", "Tony’s Market", "Johnny D’s Fruit and Produce", "DJ’s Market",
  ],
  Shops: [
    "Helen’s Leather Shop", "Amanda’s Flowers", "Boston Building Resources", "Kornfield Pharmacy",
    "Gary Drug Co.", "Melvin Pharmacy", "Trident Booksellers & Cafe", "Charles Street Supply Co. & Hardware",
    "Family Hardware Corp.", "Frugal Bookstore", "House of Culture", "Kids R Kids", "Allan’s Formal Wear",
    "George’s Shoes", "Latino Beauty Supply",
  ],
  Services: [
    "Little Panda Early Learning and Care Center", "Deveney & White Memorials", "Vargas & Vargas Insurance",
    "Fernandez Beauty & Barber Shop", "Interstate Rental Service", "Robert’s Photo Studio",
    "Center Cuts Salon and Spa", "O’Aces Unisex Salon", "Salon 23", "Boulevard Cleaners and Tailors",
    "Rialto Barber Shop", "Cruz Companies", "Davis Funeral Home", "Flint Cleaners", "Gloria’s Beauty Center",
    "Walnut Deluxe Cleaners and Tailors", "Akiki Auto Repair", "William Browne & Sons", "Lawson’s Barber Shop",
    "Broadway Lock Company, Inc.", "West Roxbury Framing", "Beacon Hill Cleaners",
    "John J. Ryan Insurance Agency", "Bunker Hill Barber Shop", "Hicks Auto Body", "Liz’s Hair Care",
  ],
};

function key(name: string) {
  return name.normalize("NFD").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9@]/g, "");
}

const categories = new Map(Object.entries(winners).flatMap(([category, names]) =>
  names.map(name => [key(name), category] as const)
));

export function getLegacyCategory(name: string): string | undefined {
  return categories.get(key(name));
}

// Stable slugs are shared by the guide, resource search and bookmarked URLs.
export const whereCategories = [
  { id: "views", label: "Boston views", group: "Explore", detail: "Look across the harbor, climb a monument or walk beside the Reflecting Pool.", keywords: "skyline sights reflection pool christian science scenic photography sunset" },
  { id: "shopping", label: "Shopping", group: "Explore", detail: "Browse Newbury Street, artists’ studios and outlet shops on the Orange Line.", keywords: "stores malls boutiques local shopping" },
  { id: "run-clubs", label: "Run clubs", group: "Explore", detail: "Find a pace, a meeting point and a group to run with.", keywords: "running clubs free groups fitness community walks" },
  { id: "city-hall", label: "City Hall events", group: "Explore", detail: "Check the plaza calendar and see what’s on in the City Hall galleries.", keywords: "city hall plaza shows exhibitions art free public calendar" },
  { id: "coffee", label: "Coffee shops", group: "Food & drink", detail: "Try a coffee flight, Vietnamese iced coffee or a Turkish coffee service.", keywords: "cafes cafés coffeehouses espresso" },
  { id: "restaurants", label: "Restaurants", group: "Food & drink", detail: "Find a seat for hand-pulled noodles, seafood, tapas or a special dinner.", keywords: "dining best places to eat dinner lunch brunch date night" },
  { id: "steakhouses", label: "Steakhouses", group: "Food & drink", detail: "Compare dry-aged steaks, beef Wellington and tableside churrasco.", keywords: "steak houses stake houses steakhouse" },
  { id: "ice-cream", label: "Ice cream", group: "Food & drink", detail: "Find neighborhood scoop shops, seasonal flavors and dairy-free options.", keywords: "icecream ice cream shops dessert" },
  { id: "nightclubs", label: "Nightclubs", group: "Going out", detail: "Pick a dance floor by the music and check the door policy for that night.", keywords: "night clubs nightlife DJs dancing" },
  { id: "concerts", label: "Concert venues", group: "Going out", detail: "Browse show calendars from club stages to the Garden.", keywords: "concerts live music gigs" },
  { id: "bowling", label: "Bowling alleys", group: "Going out", detail: "Find candlepin and tenpin lanes and see which ones take reservations.", keywords: "bowling alley games" },
  { id: "arcades", label: "Arcades", group: "Going out", detail: "Look up pinball, classic cabinets and places to play with friends.", keywords: "video games arcade bar games" },
] as const;
export type WhereCategory = typeof whereCategories[number]["id"];

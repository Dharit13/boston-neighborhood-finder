import type { HobbyId } from "./types";

export interface HobbyOption {
  id: HobbyId;
  label: string;
  shortHint: string;
}

export const HOBBY_OPTIONS: HobbyOption[] = [
  {
    id: "running",
    label: "Running & Cycling",
    shortHint: "Esplanade, Pond & bike paths",
  },
  {
    id: "arts",
    label: "Arts & Maker Classes",
    shortHint: "Pottery, indie music & studios",
  },
  {
    id: "fitness",
    label: "Climbing & Boutique Studios",
    shortHint: "Handle Bar, [solidcore], BBP",
  },
  {
    id: "foodie",
    label: "Cooking & Specialty Markets",
    shortHint: "H Mart, Market Basket, bakeries",
  },
  {
    id: "waterfront",
    label: "Sailing, Kayak & Beach",
    shortHint: "Harborwalk, beaches & boating",
  },
  {
    id: "outdoors",
    label: "Dogs, Woods & Parks",
    shortHint: "Arboretum, Fells & trails",
  },
];

export interface NeighborhoodExtra {
  groceries: string[];
  gyms: string[];
  buildingType:
    | "Managed High-Rises"
    | "Brownstones & Condos"
    | "Triple-Deckers & Small Landlords"
    | "Student-Heavy Management Cos"
    | "Suburban Houses & Garden Apts";
  landlordReality: string;
  streetReality: string;
  hobbies: Partial<Record<HobbyId, string>>;
}

export const NEIGHBORHOOD_EXTRAS: Record<string, NeighborhoodExtra> = {
  "west-end": {
    groceries: [
      "Whole Foods · Cambridge St (~5 min walk)",
      "Star Market · Hub on Causeway (~4 min walk)",
    ],
    gyms: [
      "The Handle Bar · 107 Canal St (~4 min walk)",
      "[solidcore] · 106 Beverly St (~5 min walk)",
      "Planet Fitness · Canal St (~4 min walk)",
      "Beacon Hill Athletic Clubs (~6 min walk)",
    ],
    buildingType: "Managed High-Rises",
    landlordReality:
      "Almost entirely professionally managed elevator towers (Avalon, Thoreau Path, Avenir) — 24/7 concierge, in-unit laundry, and often zero broker fee, though annual corporate renewals run 5–8%.",
    streetReality:
      "Very low crime and clean, modern sidewalks. Expect heavy Bruins/Celtics crowd traffic around Causeway St on game nights; minimal unhoused presence inside residential courtyards.",
    hobbies: {
      running: "3-min jog to the Charles River Esplanade footbridge (5–17 mi river loop)",
      waterfront: "6-min walk to Community Boating kayaking & sailing on the Charles",
      fitness: "Handle Bar & [solidcore] steps from North Station",
    },
  },
  "back-bay": {
    groceries: [
      "Trader Joe's · Boylston St (~5 min walk)",
      "Star Market · Prudential (~6 min walk)",
      "Eataly · Prudential (~6 min walk)",
    ],
    gyms: [
      "Equinox · Dartmouth St (~4 min walk)",
      "Barry's · 455 Stuart St (~6 min walk)",
      "REV'D · Copley Place (~5 min walk)",
      "Pure Barre · 350 Newbury St (~6 min walk)",
      "Healthworks · Stuart St (~6 min walk)",
    ],
    buildingType: "Brownstones & Condos",
    landlordReality:
      "Mix of individual condo owners in Victorian brownstones and boutique management firms. Broker fees (1 month) are standard on brownstone walk-ups; full-service towers sit near Prudential.",
    streetReality:
      "Well-patrolled and active late into the evening. Main headaches are stoop package theft on Marlborough/Beacon and shopper congestion along Newbury & Copley.",
    hobbies: {
      running: "4-min walk to the Charles River Esplanade path via Fiedler Footbridge",
      fitness: "Boston's highest density of boutique studios within a 6-min walk",
      foodie: "Eataly, Newbury cafes, and Copley Square Farmers Market",
    },
  },
  "beacon-hill": {
    groceries: [
      "DeLuca's Market · Charles St (~3 min walk)",
      "Whole Foods · Cambridge St (~6 min walk)",
    ],
    gyms: [
      "Beacon Hill Athletic Clubs (~5 min walk)",
      "Lynx Fitness Club (~8 min walk)",
      "The Handle Bar · Canal St (~10 min walk)",
      "[solidcore] · Beverly St (~11 min walk)",
    ],
    buildingType: "Brownstones & Condos",
    landlordReality:
      "Historic 1800s brick walk-ups owned by private condo landlords or legacy family trusts. Compact kitchens, basement laundry, and narrow stairs, but responsive long-term owners.",
    streetReality:
      "Among the quietest, safest historic blocks in downtown Boston. Gas-lit side streets are peaceful at night; Cambridge St border sees normal hospital/city traffic.",
    hobbies: {
      running: "3-min walk down to the Charles River Esplanade & Boston Common",
      waterfront: "5-min walk to Community Boating docks on the Esplanade",
    },
  },
  "south-end": {
    groceries: [
      "Whole Foods · Ink Block (~6 min walk)",
      "Formaggio Kitchen · Shawmut (~4 min walk)",
      "Foodies Urban Market (~5 min walk)",
    ],
    gyms: [
      "[solidcore] · 345 Harrison Ave (~6 min walk)",
      "The Handle Bar · South End (~5 min walk)",
      "Equinox Sports Club (~7 min walk)",
      "CorePower Yoga · Ink Block (~6 min walk)",
    ],
    buildingType: "Brownstones & Condos",
    landlordReality:
      "Split between renovated bow-front brownstone condos rented by individual owners and luxury managed buildings around Ink Block / Harrison Ave.",
    streetReality:
      "Tremont, Shawmut, and Columbus Ave are vibrant and neighborly. Stay aware on the far southeastern edge near Mass Ave & Melnea Cass ('Mass & Cass'), where shelter services and public substance-use activity concentrate.",
    hobbies: {
      arts: "SoWa Art + Design District galleries, open studios & Sunday markets (~6 min walk)",
      foodie: "Formaggio Kitchen, neighborhood bistros, and SoWa food trucks",
      fitness: "[solidcore], Handle Bar & Equinox Sports Club within a 7-min walk",
    },
  },
  "south-boston": {
    groceries: [
      "Stop & Shop · E Broadway (~6 min walk)",
      "Foodies Market · W Broadway (~5 min walk)",
    ],
    gyms: [
      "The Handle Bar / HB Heat · 141 Dot Ave (~7 min walk)",
      "B/SPOKE · 54 Old Colony Ave (~6 min walk)",
      "CorePower Yoga · Southie (~5 min walk)",
      "Regan's Motivated Fitness (~6 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Renovated triple-decker condos owned by individual investors plus newer mid-rise managed apartments along West Broadway/A Street. Heavy Sept 1 lease cycle.",
    streetReality:
      "Active young-professional foot traffic; safe residential streets, though Broadway bar strips get loud on Friday and Saturday nights. Minimal unhoused issues in residential blocks.",
    hobbies: {
      running: "Flat 4-mile oceanfront run along Day Blvd out to Castle Island",
      waterfront: "Carson Beach & M Street Beach (~8 min walk) for volleyball & swims",
      fitness: "Handle Bar HB Heat, B/SPOKE & major run-club scene along Broadway",
    },
  },
  seaport: {
    groceries: [
      "Trader Joe's · Thomson Pl (~5 min walk)",
      "Cardullo's Gourmet (~4 min walk)",
    ],
    gyms: [
      "[solidcore] · 399 Congress St (~5 min walk)",
      "Equinox Seaport (~4 min walk)",
      "CorePower Yoga · Seaport (~5 min walk)",
      "EverybodyFights · Seaport (~6 min walk)",
    ],
    buildingType: "Managed High-Rises",
    landlordReality:
      "Almost 100% post-2015 corporate luxury glass towers (Via, Benjamin, Watermark). Zero broker fees and resort-style roof decks, with standard corporate annual renewals.",
    streetReality:
      "Spotless sidewalks, private district security, and virtually zero street crime or unhoused encampments. Sleek and modern; brisk harbor wind in winter.",
    hobbies: {
      running: "Harborwalk waterfront path right outside (~2 min walk)",
      fitness: "Equinox Seaport harbor-view pool & [solidcore] within 5 min",
      waterfront: "Harbor kayaking, Harbor Islands ferries, and marina boardwalks",
    },
  },
  "east-boston": {
    groceries: [
      "Shaw's · Border St (~7 min walk)",
      "Local Maverick Latin grocers (~4 min walk)",
      "Market Basket · Chelsea (~10 min bus)",
    ],
    gyms: [
      "B/SPOKE · 125 Sumner St (~5 min walk)",
      "Beacon Hill Athletic Clubs · Maverick (~4 min walk)",
      "East Boston YMCA (~8 min walk)",
      "Planet Fitness · Porter St (~7 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Two distinct markets: luxury managed waterfront buildings at Clippership/Jeffries Point (no broker fee) and classic triple-deckers owned by local multi-generational landlords at $1,000/mo less.",
    streetReality:
      "Strong community feel; Jeffries Point and Piers Park are calm with skyline views. Maverick Square is a lively, safe everyday transit square.",
    hobbies: {
      waterfront: "Piers Park Sailing Center (~6 min walk) & harbor kayak launches",
      running: "East Boston Greenway car-free path out to Constitution Beach",
      foodie: "Authentic Colombian, Salvadoran, and Italian bakeries around Maverick",
    },
  },
  "north-end": {
    groceries: [
      "Bricco Salumeria & Italian markets (~3 min walk)",
      "Boston Public Market (~6 min walk)",
      "Star Market · Hub on Causeway (~8 min walk)",
    ],
    gyms: [
      "Beacon Hill Athletic Clubs · Commercial St (~4 min walk)",
      "The Handle Bar · 107 Canal St (~7 min walk)",
      "[solidcore] · 106 Beverly St (~7 min walk)",
      "Mirabella Waterfront Pool (~5 min walk)",
    ],
    buildingType: "Brownstones & Condos",
    landlordReality:
      "Old-school 4–5 story brick walk-ups, many still owned by local families. Apartments are compact (450–650 sq ft) with tight stairwells, but landlords tend to value long-term tenants.",
    streetReality:
      "One of the lowest violent-crime neighborhoods in Boston; neighbors know the stoops. Expect heavy weekend dining crowds on Hanover/Salem St.",
    hobbies: {
      foodie: "Old-world butchers, salumerias, and espresso bars steps from your stoop",
      waterfront: "Harborwalk loops & summer outdoor lap swimming at Mirabella Pool (~5 min walk)",
      running: "Rose Kennedy Greenway & Harborwalk waterfront loops (~3 min walk)",
    },
  },
  charlestown: {
    groceries: [
      "Whole Foods · Austin St (~6 min walk)",
      "Trader Joe's · Assembly (~8 min drive/T)",
    ],
    gyms: [
      "CorePower Yoga · 19 Austin St (~6 min walk)",
      "The Handle Bar · Charlestown (~5 min walk)",
      "Charlestown YMCA (~7 min walk)",
    ],
    buildingType: "Brownstones & Condos",
    landlordReality:
      "Historic clapboard rowhouses and brick condos rented by private owners on the Hill, plus managed loft conversions in the Navy Yard.",
    streetReality:
      "Quiet, historic gas-lamp streets up around Monument Square with very low street crime.",
    hobbies: {
      waterfront: "Courageous Sailing Center at Pier 4 in the Navy Yard (~10 min walk)",
      running: "Harborwalk around the Navy Yard & locks into North Point Park",
    },
  },
  allston: {
    groceries: [
      "Super 88 Asian Market (~5 min walk)",
      "Trader Joe's · Continuum (~8 min walk)",
      "Star Market · Packard's Corner (~5 min walk)",
    ],
    gyms: [
      "Crunch Fitness · Harvard Ave (~5 min walk)",
      "Rock Spot Climbing (~10 min walk)",
      "New Balance Fitness Club · Boston Landing (~11 min walk)",
    ],
    buildingType: "Student-Heavy Management Cos",
    landlordReality:
      "Many older brick buildings run by large student leasing agencies with strict Sept 1 leases — vet management reviews carefully, or target newer managed buildings near Boston Landing / Barry's Corner.",
    streetReality:
      "Active 20-something foot traffic until 2 AM around Harvard Ave. Low violent crime, though house parties, Sept 1 move-in clutter, and bike theft are common.",
    hobbies: {
      foodie: "Super 88 food court, Korean BBQ, indie ramen & late-night spots (~4 min walk)",
      fitness: "Rock Spot bouldering & Boston Landing athletic complex",
      arts: "Indie live music rooms (Brighton Music Hall, O'Brien's)",
    },
  },
  brighton: {
    groceries: [
      "Whole Foods · Washington St (~6 min walk)",
      "Star Market · Chestnut Hill Ave (~6 min walk)",
      "Trader Joe's · Western Ave (~10 min bus)",
    ],
    gyms: [
      "Beacon Hill Athletic Clubs · Brighton (~5 min walk)",
      "New Balance Fitness Club · Boston Landing (~9 min walk)",
      "Oak Square YMCA (~8 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Pre-war brick courtyard buildings along Comm Ave and two-family houses in Oak Square. Calmer landlord mix and fewer Sept-1 headaches than central Allston.",
    streetReality:
      "Safe, relaxed residential blocks — especially Oak Square, Brighton Center, and Cleveland Circle.",
    hobbies: {
      running: "1.56-mile gravel loop around Chestnut Hill Reservoir (~5 min walk)",
      fitness: "New Balance flagship fitness center & Warrior Ice Arena",
    },
  },
  "fenway-kenmore": {
    groceries: [
      "Star Market · Boylston St (~4 min walk)",
      "Target Grocery · Fenway (~4 min walk)",
      "Whole Foods · Symphony (~8 min walk)",
    ],
    gyms: [
      "[solidcore] · 94 Van Ness St (~4 min walk)",
      "The Handle Bar · 1336 Boylston St (~4 min walk)",
      "CorePower Yoga · Fenway (~5 min walk)",
      "GymIt · Brookline Ave (~6 min walk)",
    ],
    buildingType: "Managed High-Rises",
    landlordReality:
      "Split between sleek new managed towers along Boylston/Van Ness (no broker fee, full concierge) and older student brick walk-ups on Peterborough/Queensberry.",
    streetReality:
      "Busy, well-lit streets with Red Sox game crowds in summer. Stick to lit Boylston/Park Dr perimeters rather than cutting deep through the Fens reeds late at night.",
    hobbies: {
      arts: "MFA, Isabella Stewart Gardner Museum & MGM Music Hall (~6 min walk)",
      running: "Emerald Necklace & Muddy River greenway paths (~3 min walk)",
      foodie: "Time Out Market & Boylston Street dining row (~4 min walk)",
    },
  },
  "mission-hill": {
    groceries: [
      "Stop & Shop · Brigham Circle (~5 min walk)",
      "Whole Foods · Centre St JP (~12 min walk)",
    ],
    gyms: [
      "Bodyscapes Fitness · Longwood (~7 min walk)",
      "GymIt · Brookline Ave (~11 min walk)",
      "Roxbury YMCA (~10 min walk)",
    ],
    buildingType: "Student-Heavy Management Cos",
    landlordReality:
      "Mostly triple-deckers split into 3–5BR student shares for Northeastern/Longwood renters. Check insulation/heating bills and management responsiveness before signing.",
    streetReality:
      "Safe around Brigham Circle and Longwood hospital shuttles; steep residential hillside blocks have weekend undergrad party noise.",
    hobbies: {
      running: "6-min jog to the Southwest Corridor bike path & Emerald Necklace",
    },
  },
  "jamaica-plain": {
    groceries: [
      "Whole Foods · Centre St (~6 min walk)",
      "City Feed & Supply (~4 min walk)",
      "Stop & Shop · Centre St (~8 min walk)",
    ],
    gyms: [
      "Mike's Fitness JP (~5 min walk)",
      "JP Centre Yoga (~4 min walk)",
      "BCYF Curtis Hall Pool (~5 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Classic owner-occupied Victorian two-families and triple-deckers — high odds of renting directly from an upstairs homeowner who keeps rent renewals reasonable.",
    streetReality:
      "Strong porch-sitting community vibe. Pondside and Centre/South St are very calm; Jackson Sq / Forest Hills T plazas have normal urban transit bustle.",
    hobbies: {
      running: "Jamaica Pond 1.5-mi loop (~5 min walk) + 4.7-mi Southwest Corridor trail",
      outdoors: "281-acre Arnold Arboretum (~7 min walk) & Franklin Park woods",
      arts: "Eliot School craft/woodworking classes & First Thursdays art walks",
    },
  },
  roxbury: {
    groceries: [
      "Tropical Foods · Nubian Sq (~6 min walk)",
      "Stop & Shop · Grove Hall (~9 min bus)",
    ],
    gyms: [
      "Roxbury YMCA (~6 min walk)",
      "Melnea Cass Rec Complex (~7 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Mix of local homeowners in historic Fort Hill triple-deckers and newer mixed-income managed apartments near Nubian Square.",
    streetReality:
      "Block-by-block feel varies: Fort Hill's historic hillside streets are quiet and scenic, whereas blocks bordering Mass & Cass or Blue Hill Ave have higher crime incidents.",
    hobbies: {
      arts: "Nubian Square murals, jazz heritage & community arts spaces",
      outdoors: "Highland Park & Franklin Park green space",
    },
  },
  "dorchester-north": {
    groceries: [
      "Star Market · Morrissey Blvd (~7 min walk)",
      "Target Grocery · South Bay (~8 min walk)",
      "Lambert's Market (~10 min walk)",
    ],
    gyms: [
      "Planet Fitness · South Bay (~8 min walk)",
      "B/SPOKE · Old Colony Ave (~10 min bus)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Classic Boston triple-deckers (Savin Hill 'Over the Bridge' & Jones Hill) plus newer managed mid-rises near South Bay / JFK-UMass.",
    streetReality:
      "Savin Hill and Harbor Point feel village-like and safe. The South Bay shopping edge and Andrew Sq T plaza see occasional spillover from Mass & Cass — tour your exact block.",
    hobbies: {
      waterfront: "Savin Hill Beach & Malibu Beach (~6 min walk)",
      running: "Joe Moakley Park & Dorchester Bay Harborwalk",
    },
  },
  "dorchester-south": {
    groceries: [
      "Star Market · Lower Mills (~7 min walk)",
      "Fields Corner Vietnamese markets (~6 min walk)",
    ],
    gyms: [
      "Dorchester YMCA · Washington St (~7 min walk)",
      "Fitness Unlimited · nearby Milton (~9 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Local family landlords in two-families and triple-deckers around Adams Village, Ashmont Hill, and Lower Mills (plus historic Baker Chocolate Mill managed lofts).",
    streetReality:
      "Ashmont Hill, Adams Village, and Lower Mills are tight-knit, calm residential pockets; western corridors toward Blue Hill Ave have higher crime rates.",
    hobbies: {
      running: "Paved Neponset River Greenway trail (~5 min walk)",
      foodie: "Dorchester Ave pho, bakeries & Adams Village neighborhood pubs",
    },
  },
  roslindale: {
    groceries: [
      "Tony's Market & Village grocers (~4 min walk)",
      "Roslindale Farmers Market (~3 min walk)",
      "Roche Bros. · West Roxbury (~7 min drive)",
    ],
    gyms: [
      "Crunch Fitness · Roslindale (~6 min walk)",
      "FitChoice 24/7 (~5 min walk)",
      "Rozzie Fitness (~4 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Owner-occupied two-family homes with yards and porches. Landlords tend to be longtime residents looking for quiet, reliable tenants.",
    streetReality:
      "Low crime, tree-lined residential streets, and virtually zero street disorder around Roslindale Village.",
    hobbies: {
      outdoors: "Back-gate walk into Arnold Arboretum (~6 min walk) & Stony Brook woods",
      foodie: "Saturday Village Farmers Market, specialty cheese & craft beer hall",
    },
  },
  "hyde-park": {
    groceries: [
      "Shaw's · River St (~6 min walk)",
      "Stop & Shop · Truman Pkwy (~8 min walk)",
    ],
    gyms: [
      "Thomas M. Menino YMCA · Hyde Park (~6 min walk)",
      "Crunch Fitness · nearby Roslindale (~9 min bus)",
    ],
    buildingType: "Suburban Houses & Garden Apts",
    landlordReality:
      "Two-family houses and small brick apartment buildings with driveways and direct owner landlords.",
    streetReality:
      "Fairmount Hill and Readville streets feel suburban and calm; Cleary Square is an active everyday commercial center.",
    hobbies: {
      outdoors: "475-acre Stony Brook Reservation trails (~7 min walk) & Neponset kayaking",
    },
  },
  mattapan: {
    groceries: [
      "America's Food Basket · Mattapan Sq (~5 min walk)",
      "Price Rite · River St (~8 min walk)",
    ],
    gyms: [
      "BCYF Mattahunt Fitness Center (~6 min walk)",
      "Menino YMCA · nearby Hyde Park (~8 min bus)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Private two- and three-family homeowners offering some of the most affordable multi-bedroom rents inside Boston city limits.",
    streetReality:
      "Blocks near the Milton trolley line and Neponset River are quieter; commercial Blue Hill Ave stretches have higher crime incidents than city average.",
    hobbies: {
      running: "Neponset River Greenway paved bike & running trail (~6 min walk)",
    },
  },
  "west-roxbury": {
    groceries: [
      "Roche Bros. · Centre St (~5 min walk)",
      "Wegmans & Trader Joe's · Chestnut Hill (~8 min drive)",
    ],
    gyms: [
      "Planet Fitness · VFW Pkwy (~7 min walk)",
      "CrossFit Boston Iron & Grit (~6 min walk)",
      "Parkway Community YMCA (~5 min walk)",
    ],
    buildingType: "Suburban Houses & Garden Apts",
    landlordReality:
      "Single-family and two-family rentals with off-street parking, plus quiet garden-style apartment complexes.",
    streetReality:
      "Consistently one of the safest, lowest-crime precincts in Boston. Very quiet after 9 PM.",
    hobbies: {
      outdoors: "Millennium Park 6 miles of trails & Charles River canoe launch",
      running: "Wide park loops at Millennium Park & Brook Farm",
    },
  },
  "cambridge-harvard": {
    groceries: [
      "Cardullo's · Harvard Sq (~3 min walk)",
      "Whole Foods · Kirkland St (~9 min walk)",
      "H Mart · Central Sq (~12 min walk)",
    ],
    gyms: [
      "The Handle Bar · 1030 Mass Ave (~6 min walk)",
      "Pure Barre · 114 Mt Auburn St (~4 min walk)",
      "CorePower Yoga · Fresh Pond (~8 min bus)",
    ],
    buildingType: "Brownstones & Condos",
    landlordReality:
      "Pre-war brick courtyard apartments (Linnaean/Chauncy St) and Victorian multi-families rented by boutique Cambridge agencies and faculty condo owners.",
    streetReality:
      "Safe and walkable at all hours. Harvard Sq Red Line plaza has street buskers and a small unhoused gathering spot, while side streets two blocks north/west are silent and leafy.",
    hobbies: {
      running: "Memorial Drive closes to cars on Sundays ('Riverbend Park', ~5 min walk)",
      arts: "Harvard Art Museums, Brattle Indie Theatre & Club Passim (~4 min walk)",
    },
  },
  "cambridge-kendall": {
    groceries: [
      "Brothers Marketplace · Broadway (~3 min walk)",
      "Star Market · Twin City (~10 min walk)",
      "Whole Foods · River St (~14 min walk)",
    ],
    gyms: [
      "Orangetheory Fitness · 270 Third St (~4 min walk)",
      "CorePower Yoga · 205 Galileo Way (~5 min walk)",
      "Central Rock Gym · Cambridge (~12 min walk)",
    ],
    buildingType: "Managed High-Rises",
    landlordReality:
      "Dominated by modern luxury managed mid/high-rises (Proto, Watermark, Axiom, Third Square) — professionally run, pet-friendly, and rarely charge broker fees.",
    streetReality:
      "Extremely safe, clean biotech campus streets. Bustling on weekdays, noticeably quiet on Sunday nights.",
    hobbies: {
      running: "3-min jog to Longfellow Bridge & the Charles River Esplanade loop",
      waterfront: "Paddle Boston kayak dock right on the Kendall Broad Canal (~4 min walk)",
      fitness: "Orangetheory, CorePower & luxury building gyms within 5 min",
    },
  },
  "cambridge-central": {
    groceries: [
      "H Mart · Mass Ave (~3 min walk)",
      "Whole Foods · Prospect St (~6 min walk)",
      "Trader Joe's · Memorial Dr (~12 min walk)",
    ],
    gyms: [
      "REV'D Fitness · 21 Prospect St (~3 min walk)",
      "VIM Fitness · Mass Ave (~4 min walk)",
      "Cambridge YMCA (~4 min walk)",
      "Central Rock Gym (~9 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Mix of classic Cambridge wood-frame triple-deckers (Cambridgeport & Mid-Cambridge) with small owners and newer managed apartments along Mass Ave.",
    streetReality:
      "Mass Ave directly around Central T stop has Cambridge's most visible unhoused presence and panhandling, whereas residential Cambridgeport side streets toward the river are quiet, leafy, and neighborly.",
    hobbies: {
      arts: "The Dance Complex classes, Middle East live music & indie arts (~3 min walk)",
      fitness: "REV'D cycling/Pilates, VIM Fitness & Central Rock bouldering",
      foodie: "Flagship H Mart food hall, Whole Foods & Trader Joe's",
      running: "Cambridgeport streets lead straight to the Charles River path (~8 min walk)",
    },
  },
  "cambridge-porter": {
    groceries: [
      "Star Market · Porter Sq Plaza (~3 min walk)",
      "Pemberton Farms Marketplace (~5 min walk)",
      "Porter Exchange Japanese shops (~3 min walk)",
    ],
    gyms: [
      "Healthworks · 35 White St (~3 min walk)",
      "Republic Fitness · Davis Sq (~10 min walk)",
      "Boston Sports Clubs · Davis Sq (~11 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Spacious Victorian 2- and 3-family wood houses owned by long-term Cambridge landlords. Well-kept apartments and minimal undergrad turnover.",
    streetReality:
      "Very low crime, calm residential side streets, and clean Red Line/Commuter Rail plaza.",
    hobbies: {
      foodie: "Porter Exchange ramen/udon stalls & Pemberton Farms gourmet grocer",
      running: "6-min jog onto the car-free Somerville Community Path",
    },
  },
  "cambridge-inman": {
    groceries: [
      "Whole Foods · Beacon St (~6 min walk)",
      "Market Basket · Somerville Ave (~8 min walk)",
      "Christina's Spice & Specialty (~2 min walk)",
    ],
    gyms: [
      "Boston Bouldering Project (~9 min walk)",
      "be. in union yoga (~8 min walk)",
      "REV'D Fitness · Prospect St (~10 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Classic wood-frame multi-families with small landlords; zero glass high-rises, preserving independent neighborhood character.",
    streetReality:
      "Safe, quiet nights, independent dining crowd, and virtually no street disorder.",
    hobbies: {
      arts: "Lilypad indie music room, Mudflat Pottery nearby & indie bookshops",
      foodie: "8-min walk to legendary Market Basket + Inman cafes & breweries",
      fitness: "9-min walk to Boston Bouldering Project climbing & weights",
    },
  },
  "somerville-davis": {
    groceries: [
      "bfresh / Grocery · Elm St (~3 min walk)",
      "Pemberton Farms (~8 min walk)",
      "Market Basket · Somerville Ave (~14 min walk)",
    ],
    gyms: [
      "Republic Fitness · 393 Highland Ave (~4 min walk)",
      "Boston Sports Clubs / NYSC · 1 Davis Sq (~2 min walk)",
      "btone FITNESS · Somerville (~6 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Mostly 2- and 3-family wood-frame houses rented by small owners (Sept 1 lease cycle dominates; broker fees common unless renting direct from owners).",
    streetReality:
      "Super walkable 20s/30s square. Seven Hills Park / Statue Park right outside the T has a regular daytime unhoused hangout group, while surrounding streets (Highland, Powder House) are calm and very safe.",
    hobbies: {
      running: "Somerville Community Path runs right behind the Davis T stop (~1 min walk)",
      arts: "Somerville Theatre 35mm cinema, Porchfest music festival & maker classes",
      foodie: "Dave's Fresh Pasta, Wednesday farmers market & indie coffee roasters",
    },
  },
  "somerville-union": {
    groceries: [
      "Market Basket · Somerville Ave (~5 min walk)",
      "Reliable Market · Asian grocer (~2 min walk)",
      "Neighborhood Produce (~7 min walk)",
    ],
    gyms: [
      "Boston Bouldering Project · 12A Tyler St (~5 min walk)",
      "EMBODI Studios · Union Sq (~3 min walk)",
      "be. in union yoga (~3 min walk)",
      "CrossFit Somerville (~5 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Historically small family landlords in triple-deckers, now joined by brand-new managed high-rise apartments (USQ) beside the Green Line stop.",
    streetReality:
      "Safe, creative, and energetic; active evening patio crowd around Bow Market with low violent crime.",
    hobbies: {
      arts: "Mudflat Pottery School (~6 min walk), Bow Market makers & art studios",
      fitness: "Boston Bouldering Project climbing + yoga + lifting (~5 min walk)",
      foodie: "Market Basket, Reliable Market, Bow Market courtyard & Aeronaut Brewing",
    },
  },
  "somerville-assembly": {
    groceries: [
      "Trader Joe's · Assembly Row (~4 min walk)",
      "Stop & Shop · McGrath/Fellsway (~9 min walk)",
    ],
    gyms: [
      "Orangetheory Fitness · FITRow (~3 min walk)",
      "Pure Barre · 363 Revolution Dr (~3 min walk)",
      "Club Pilates · Assembly Row (~3 min walk)",
      "Assembly Sports Club (~6 min walk)",
    ],
    buildingType: "Managed High-Rises",
    landlordReality:
      "100% modern corporate-managed apartment buildings (Montaje, Avalon, Miscela) — garage parking, pools, dog washes, and zero broker fees.",
    streetReality:
      "Clean, privately patrolled waterfront retail/residential district with very low crime and no street encampments.",
    hobbies: {
      running: "Draw Seven State Park & Mystic River waterfront paths (~3 min walk)",
      waterfront: "Mystic River boardwalk & Paddle Boston kayak dock nearby",
    },
  },
  "somerville-east": {
    groceries: [
      "Stop & Shop · McGrath Hwy (~5 min walk)",
      "Broadway Latin & Brazilian markets (~3 min walk)",
      "Market Basket · Somerville Ave (~12 min walk)",
    ],
    gyms: [
      "F45 Training · 442 McGrath Hwy (~5 min walk)",
      "Assembly Sports Club (~10 min walk)",
      "Boston Bouldering Project (~14 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Classic triple-deckers with individual landlords at noticeably lower rents than Davis Square or Cambridge.",
    streetReality:
      "Friendly neighborhood strip along Broadway; pick side streets tucked away from McGrath Highway traffic noise.",
    hobbies: {
      running: "Paved Community Path Extension straight into Cambridge Crossing (~4 min walk)",
      foodie: "Salvadoran, Brazilian & Portuguese bakeries and taquerias on Broadway",
    },
  },
  brookline: {
    groceries: [
      "Trader Joe's · Coolidge Corner (~4 min walk)",
      "Maruichi Japanese Food (~4 min walk)",
      "Whole Foods · Beacon St (~8 min walk)",
    ],
    gyms: [
      "Healthworks · 325 Harvard St (~4 min walk)",
      "Pure Barre · 39 Harvard St (~6 min walk)",
      "Orangetheory · Brookline (~6 min walk)",
    ],
    buildingType: "Brownstones & Condos",
    landlordReality:
      "1920s brick courtyard apartments along Beacon St rented by Brookline agencies and condo owners. Heads-up: Brookline bans overnight street parking (>2 hrs) town-wide!",
    streetReality:
      "Exceptionally safe, clean, well-funded town services, and quiet residential evenings.",
    hobbies: {
      arts: "Coolidge Corner Theatre, Brookline Booksmith & Brookline Adult Ed classes",
      foodie: "Trader Joe's, Maruichi Japanese Deli & Clear Flour Bread",
      running: "Beacon St median path & Olmsted's Emerald Necklace riverway",
    },
  },
  everett: {
    groceries: [
      "Costco · Gateway Center (~8 min walk)",
      "Target Grocery · Gateway (~7 min walk)",
      "Market Basket · Chelsea (~7 min drive)",
    ],
    gyms: [
      "The Workout Yard · Everett (~5 min walk)",
      "Assembly Sports Club (~8 min walk)",
      "CrossFit RBp (~6 min walk)",
    ],
    buildingType: "Managed High-Rises",
    landlordReality:
      "Wave of brand-new luxury managed buildings in the Commercial Triangle/Batch Yard (no broker fees, pools, free Wellington T shuttle) alongside affordable local two-families.",
    streetReality:
      "Safe residential pockets and lively brewery row (Night Shift / Short Path); Rt 99 industrial corridor near Encore has heavy traffic.",
    hobbies: {
      running: "Northern Strand Community Trail paved bike/run path (~4 min walk)",
      foodie: "Fermentation District craft breweries + nearby Market Basket & Costco",
    },
  },
  malden: {
    groceries: [
      "Super 88 Asian Supermarket (~6 min walk)",
      "Stop & Shop · Charles St (~5 min walk)",
    ],
    gyms: [
      "Rock Spot Climbing · Malden (~4 min walk)",
      "Malden YMCA · Mountain Ave (~6 min walk)",
      "Planet Fitness · Malden (~8 min walk)",
    ],
    buildingType: "Managed High-Rises",
    landlordReality:
      "Modern managed apartments right at Malden Center Orange Line (J Malden Center, Exchange 200) plus fair-priced two-family houses.",
    streetReality:
      "Clean, walkable downtown square around Pleasant St with low crime and active evening dining.",
    hobbies: {
      fitness: "Rock Spot Climbing gym & Boda Borg right downtown (~4 min walk)",
      foodie: "Destination dim sum, hot pot, boba & Super 88 Asian grocery",
      outdoors: "8-min hop to Middlesex Fells Reservation hiking & trail running",
    },
  },
  medford: {
    groceries: [
      "Whole Foods · Mystic Valley Pkwy (~7 min walk)",
      "Wegmans · Station Landing (~8 min drive/bus)",
      "Aldi · Fellsway (~8 min drive)",
    ],
    gyms: [
      "CorePower Yoga · 312 Mystic Ave (~7 min walk)",
      "Blink Fitness · Wellington (~8 min walk)",
      "Esporta / LA Fitness (~8 min walk)",
    ],
    buildingType: "Triple-Deckers & Small Landlords",
    landlordReality:
      "Spacious two-family houses (Tufts / Ball Sq / South Medford) with local landlords, plus modern managed buildings near Wellington.",
    streetReality:
      "Quiet, safe residential streets with easy street parking and friendly neighbors.",
    hobbies: {
      outdoors: "2,200-acre Middlesex Fells trails for hiking, dogs & mountain biking",
      running: "Mystic River Reservation waterfront loops (~5 min walk)",
    },
  },
  chelsea: {
    groceries: [
      "Market Basket · Mystic Mall Flagship (~7 min walk)",
      "Broadway Latin bakeries & grocers (~3 min walk)",
    ],
    gyms: [
      "Planet Fitness · Revere Beach Pkwy (~7 min walk)",
      "Carter Park CrossFit (~6 min walk)",
    ],
    buildingType: "Managed High-Rises",
    landlordReality:
      "Modern managed loft/apartment complexes near Box District & SL3 Silver Line (One North, Spencer Lofts) alongside brick triple-deckers.",
    streetReality:
      "Admirals Hill and Box District loft pockets are calm; downtown Broadway is dense and busy with somewhat higher urban property crime than northern suburbs.",
    hobbies: {
      foodie: "New England's flagship mega-Market Basket & Central American bakeries",
    },
  },
  revere: {
    groceries: [
      "Stop & Shop · Furlong Dr (~8 min walk)",
      "Market Basket · Squire Rd (~8 min drive)",
    ],
    gyms: [
      "Planet Fitness · Charger St (~8 min drive)",
      "MotivAction · Revere (~6 min walk)",
      "Limitless Fitness (~7 min walk)",
    ],
    buildingType: "Managed High-Rises",
    landlordReality:
      "New oceanfront managed apartment complexes right on Revere Beach & Wonderland Blue Line (no broker fees, ocean views) plus inland two-families.",
    streetReality:
      "Waterfront promenade is busy with joggers and families; warm summer nights bring loud beach traffic along Revere Beach Blvd.",
    hobbies: {
      waterfront: "3 miles of sandy Atlantic beach directly across the street (~2 min walk)",
      running: "Flat ocean-breeze promenade runs along Revere Beach",
    },
  },
  quincy: {
    groceries: [
      "Star Market · Quincy Center (~6 min walk)",
      "99 Ranch Market (~7 min walk from N. Quincy)",
      "Kam Man Marketplace (~8 min drive)",
    ],
    gyms: [
      "South Shore YMCA · Quincy (~5 min walk)",
      "Planet Fitness · Quincy (~7 min walk)",
    ],
    buildingType: "Managed High-Rises",
    landlordReality:
      "Dozens of new managed transit buildings around Quincy Center & North Quincy Red Line, plus affordable two-family rentals with driveways.",
    streetReality:
      "Safe, self-contained small city with clean downtown squares and low violent crime.",
    hobbies: {
      waterfront: "2.3-mile Wollaston Beach seawall & Marina Bay boardwalk",
      outdoors: "Quincy Quarries outdoor rock climbing & Blue Hills summit hikes",
      foodie: "99 Ranch, Kam Man Asian mega-grocers & Hancock St dumpling/hotpot spots",
    },
  },
  milton: {
    groceries: [
      "Fruit Center Marketplace · Milton (~5 min walk)",
      "Star Market · Lower Mills (~6 min walk)",
    ],
    gyms: [
      "Fitness Unlimited · Granite Ave (~6 min drive)",
      "Muscle & Flow · Lower Mills (~6 min walk)",
      "R3BILT Fitness (~5 min walk)",
      "Higher Ground Fitness (~5 min walk)",
    ],
    buildingType: "Suburban Houses & Garden Apts",
    landlordReality:
      "Limited rental inventory — mostly upper/lower flats in well-kept two-family homes rented by selective local homeowners.",
    streetReality:
      "Ultra-safe, leafy, and silent at night; zero urban disorder.",
    hobbies: {
      outdoors: "7,000-acre Blue Hills Reservation hiking, trail running & skiing",
      running: "Neponset River Greenway & Pope John Paul II Park (~5 min walk)",
    },
  },
  watertown: {
    groceries: [
      "Roche Bros. · Arsenal Yards (~4 min walk)",
      "Target Grocery · Arsenal (~5 min walk)",
      "Sevan & Arax Armenian Markets (~6 min walk)",
    ],
    gyms: [
      "[solidcore] · 535 Arsenal St (~4 min walk)",
      "Central Rock Gym · Watertown Flagship (~7 min walk)",
      "Burn Boot Camp · Watertown (~6 min walk)",
    ],
    buildingType: "Managed High-Rises",
    landlordReality:
      "Sleek managed complexes at Arsenal Yards (free parking, pools, dog-friendly) alongside classic two-family Philly-style homes rented by local owners.",
    streetReality:
      "Very low crime, clean parks, and zero downtown congestion.",
    hobbies: {
      fitness: "[solidcore] at Arsenal Yards & Central Rock Gym top-rope climbing",
      running: "Scenic Charles River Greenway path (~4 min walk) straight into Cambridge",
      foodie: "Mt. Auburn St Armenian/Middle Eastern bakeries & Arsenal Yards dining",
    },
  },
  waltham: {
    groceries: [
      "India Market · Moody St (~3 min walk)",
      "Hannaford · Main St (~7 min walk)",
      "Market Basket · Waltham (~8 min drive)",
    ],
    gyms: [
      "Planet Fitness · Waltham (~7 min walk)",
      "Waltham YMCA (~8 min walk)",
      "Central Rock Gym · nearby Watertown (~9 min drive)",
    ],
    buildingType: "Suburban Houses & Garden Apts",
    landlordReality:
      "Converted brick watch-factory lofts along the Charles, garden complexes, and multi-family houses with fair local landlords and included parking.",
    streetReality:
      "Safe and relaxed; Moody Street pedestrian dining strip feels lively without downtown edge.",
    hobbies: {
      foodie: "Moody Street 'Restaurant Row' + Waltham Market Basket + specialty markets",
      running: "Charles River Riverwalk (~3 min walk) & Prospect Hill Park trails",
    },
  },
  newton: {
    groceries: [
      "Wegmans · Chestnut Hill (~6 min drive/walk)",
      "Trader Joe's · West Newton (~5 min walk)",
      "Whole Foods · Newtonville (~5 min walk)",
    ],
    gyms: [
      "[solidcore] · The Street Chestnut Hill (~5 min walk)",
      "Barry's · 55 Boylston St (~5 min walk)",
      "Equinox · Chestnut Hill (~5 min walk)",
      "Life Time · Chestnut Hill (~6 min walk)",
    ],
    buildingType: "Suburban Houses & Garden Apts",
    landlordReality:
      "Well-maintained two-family homes and boutique village apartments rented by attentive homeowners.",
    streetReality:
      "Consistently ranked among the safest cities in the US; peaceful village centers along the Green Line D branch.",
    hobbies: {
      fitness: "Life Time, Equinox, Barry's & [solidcore] clustered at Chestnut Hill",
      outdoors: "Hammond Pond woods, Crystal Lake swimming & Charles River kayaking",
    },
  },
  "financial-district": {
    groceries: [
      "Roche Bros. · Downtown Crossing (~5 min walk)",
      "Boston Public Market (~7 min walk)",
      "Trader Joe's · Seaport (~11 min walk)",
    ],
    gyms: [
      "B/SPOKE · 101 Federal St (~3 min walk)",
      "Republic Fitness · Two International Pl (~3 min walk)",
      "Equinox · Franklin St (~3 min walk)",
      "Barry's · 30 Chauncy St (~5 min walk)",
    ],
    buildingType: "Managed High-Rises",
    landlordReality:
      "Luxury high-rise residential conversions and full-service towers (Millennium, Devonshire) with 24/7 concierge management.",
    streetReality:
      "Safe and busy 8 AM–6 PM; very quiet on weekend nights, though adjacent Downtown Crossing blocks 4 minutes west have visible late-night unhoused activity.",
    hobbies: {
      running: "Rose Kennedy Greenway & Harborwalk waterfront miles (~3 min walk)",
      fitness: "B/SPOKE, Republic Fitness (cold plunge/sauna) & Equinox within 3 min",
    },
  },
  "downtown-crossing": {
    groceries: [
      "Roche Bros. · Downtown Crossing (~2 min walk)",
      "Jia Ho Supermarket · Chinatown (~5 min walk)",
    ],
    gyms: [
      "Barry's · 30 Chauncy St (~2 min walk)",
      "CorePower Yoga · Downtown Crossing (~3 min walk)",
      "Planet Fitness · Winter St (~2 min walk)",
      "Equinox · Franklin St (~4 min walk)",
    ],
    buildingType: "Managed High-Rises",
    landlordReality:
      "High-end managed towers (Millennium Tower, Kensington) and loft conversions above retail with 24/7 doormen.",
    streetReality:
      "Honest heads-up: fastest 4-line T hub in Boston, but Washington/Winter/Summer St plazas have noticeable late-night loitering and unhoused populations after shops close at 8 PM.",
    hobbies: {
      running: "2-min walk across Boston Common into the Public Garden & Esplanade",
      arts: "Opera House, Paramount & Theater District Broadway shows (~3 min walk)",
    },
  },
  "chinatown-leather-district": {
    groceries: [
      "Jia Ho Supermarket (~3 min walk)",
      "C-Mart Supermarket (~5 min walk)",
      "Whole Foods · Ink Block (~8 min walk)",
    ],
    gyms: [
      "Wang YMCA · Oak St (~4 min walk)",
      "Barry's · 30 Chauncy St (~5 min walk)",
      "[solidcore] · 345 Harrison Ave (~7 min walk)",
      "CorePower Yoga · Ink Block (~8 min walk)",
    ],
    buildingType: "Brownstones & Condos",
    landlordReality:
      "Leather District offers brick-and-beam loft condos rented by private owners; Chinatown mixes managed high-rises (Kensington, Radian) with older walk-ups.",
    streetReality:
      "Leather District cobble streets near South Station are quiet and upscale; central Chinatown/Kneeland border near Tufts Medical has late-night urban grit.",
    hobbies: {
      foodie: "Late-night dim sum, hand-pulled noodles, bakeries & Asian markets (~2 min walk)",
      running: "Rose Kennedy Greenway & Boston Common (~4 min walk)",
    },
  },
};

export function getNeighborhoodExtra(id: string): NeighborhoodExtra | null {
  return NEIGHBORHOOD_EXTRAS[id] ?? null;
}

export function applyHobbyBonus(
  matchScore: number,
  selectedHobbies: HobbyId[] | undefined,
  neighborhoodId: string
): number {
  if (!selectedHobbies || selectedHobbies.length === 0 || matchScore <= 0) {
    return matchScore;
  }
  const extra = NEIGHBORHOOD_EXTRAS[neighborhoodId];
  if (!extra) return matchScore;

  let hits = 0;
  for (const h of selectedHobbies) {
    if (extra.hobbies[h]) hits++;
  }
  if (hits === 0) return matchScore;
  const multiplier = hits === 1 ? 1.08 : 1.14;
  return Math.min(99, matchScore * multiplier);
}

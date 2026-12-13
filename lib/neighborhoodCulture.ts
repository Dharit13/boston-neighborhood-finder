import type { VenueCategory } from "@/components/neighborhood/BrandMark";

export interface ResidentialCommunity {
  name: string;
  style: string;
  note: string;
  url: string;
}

export interface FarmersMarketInfo {
  name: string;
  schedule: string;
  note: string;
  url: string;
}

export interface CommuterRailInfo {
  station: string;
  lines: string;
  access: string;
  url: string;
}

export interface CulturalVenue {
  name: string;
  category: VenueCategory;
  proximity: string;
  highlight: string;
  url: string;
}

export interface NeighborhoodCulture {
  persona: string;
  editorialHeadline: string;
  communities: ResidentialCommunity[];
  farmersMarket: FarmersMarketInfo;
  commuterRail: CommuterRailInfo;
  venues: CulturalVenue[];
}

function mapsQueryUrl(q: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    q
  )}`;
}

export const NEIGHBORHOOD_CULTURE: Record<string, NeighborhoodCulture> = {
  "back-bay": {
    persona: "Victorian Boulevards & Flagship Energy",
    editorialHeadline:
      "French-inspired brownstone avenues, Charles River footbridges, and Boston's densest corridor of cafés and studios.",
    communities: [
      {
        name: "Avalon Prudential Center",
        style: "Full-Service High-Rise",
        note: "Direct indoor skywalk access to Prudential, Star Market, and Green/Orange Lines.",
        url: "https://www.avaloncommunities.com/massachusetts/boston-apartments/avalon-at-prudential-center/",
      },
      {
        name: "30 Dalton",
        style: "Luxury Glass Tower",
        note: "Boutique concierge living beside Symphony & Copley.",
        url: "https://www.30dalton.com/",
      },
      {
        name: "Marlborough & Beacon Brownstones",
        style: "1880s Victorian Condos",
        note: "Tree-canopied bay-window floor-throughs leased by private owners.",
        url: "https://www.zillow.com/back-bay-boston-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Copley Square Farmers Market",
      schedule: "Tue & Fri · 11am–6pm (May–Nov)",
      note: "30+ Massachusetts farms, orchard cider, and artisan bread right in Copley Plaza.",
      url: "https://www.massfarmersmarkets.org/copley",
    },
    commuterRail: {
      station: "Back Bay Station",
      lines: "Framingham/Worcester, Providence/Stoughton, Needham + Amtrak Acela",
      access: "~5 min walk",
      url: "https://www.mbta.com/stops/place-bbsta",
    },
    venues: [
      {
        name: "Eataly Boston",
        category: "food-hall",
        proximity: "~5m walk",
        highlight: "45,000 sq ft Italian market, pasta counters, espresso & rooftop.",
        url: "https://www.eataly.com/us_en/stores/boston",
      },
      {
        name: "The Newbury Boston",
        category: "hotel",
        proximity: "~4m walk",
        highlight: "Landmark Public Garden hotel with Contessa rooftop dining.",
        url: "https://www.thenewburyboston.com/",
      },
      {
        name: "Boston Public Library · McKim Courtyard",
        category: "museum",
        proximity: "~3m walk",
        highlight: "Renaissance courtyard, Sargent murals, and free reading halls.",
        url: "https://www.bpl.org/",
      },
      {
        name: "AMC Boston Common 19 / Lyric Stage",
        category: "theater",
        proximity: "~5m walk",
        highlight: "Intimate live productions on Clarendon St & IMAX across the Garden.",
        url: "https://www.lyricstage.com/",
      },
    ],
  },

  "beacon-hill": {
    persona: "Gaslit Federalist Brick & Quiet Prestige",
    editorialHeadline:
      "19th-century cobbles, hidden garden mews, and serene residential calm three minutes from the Esplanade.",
    communities: [
      {
        name: "The Abbot & Charles St Brick Rowhouses",
        style: "Historic Federalist Condos",
        note: "Classic 4-story brick walk-ups along Pinckney, Myrtle, and Mt. Vernon.",
        url: "https://www.zillow.com/beacon-hill-boston-ma/rentals/",
      },
      {
        name: " Lincolnshire / Flat of the Hill Residences",
        style: "Elevator Pre-War & Concierge",
        note: "Flat-grade blocks closest to Charles/MGH and the Esplanade.",
        url: mapsQueryUrl("Flat of the Hill apartments Beacon Hill Boston"),
      },
    ],
    farmersMarket: {
      name: "Boston Public Market & Haymarket",
      schedule: "Public Market Daily · Haymarket Fri & Sat Dawn–Dusk",
      note: "Year-round New England farm stalls plus historic weekend produce stands.",
      url: "https://bostonpublicmarket.org/",
    },
    commuterRail: {
      station: "North Station",
      lines: "Fitchburg, Haverhill, Lowell, Newburyport/Rockport + Amtrak Downeaster",
      access: "~12 min walk",
      url: "https://www.mbta.com/stops/place-north",
    },
    venues: [
      {
        name: "The Liberty Hotel",
        category: "hotel",
        proximity: "~4m walk",
        highlight: "Iconic 1851 granite rotunda hotel with courtyard patio & Clink.",
        url: "https://www.libertyhotel.com/",
      },
      {
        name: "Nichols House Museum & Museum of African American History",
        category: "museum",
        proximity: "~3m walk",
        highlight: " preserved 1804 Bulfinch townhome & historic African Meeting House.",
        url: "https://www.maah.org/",
      },
      {
        name: "AMC Boston Common 19",
        category: "cinema",
        proximity: "~8m walk",
        highlight: "19-screen Dolby & IMAX cinema across Boston Common.",
        url: "https://www.amctheatres.com/movie-theatres/boston/amc-boston-common-19",
      },
      {
        name: "TD Garden",
        category: "arena",
        proximity: "~12m walk",
        highlight: "Home ice/court of the Bruins, Celtics, and arena concerts.",
        url: "https://www.tdgarden.com/",
      },
    ],
  },

  "west-end": {
    persona: "Riverfront High-Rises & Arena Energy",
    editorialHeadline:
      "Modern concierge towers wedged between the Charles River Esplanade running path and North Station.",
    communities: [
      {
        name: "Avalon North Station",
        style: "38-Story Concierge Tower",
        note: "Direct access to North Station, Star Market, and rooftop sky lounge.",
        url: "https://www.avaloncommunities.com/massachusetts/boston-apartments/avalon-north-station/",
      },
      {
        name: "Avenir Apartments",
        style: "Modern Managed Mid-Rise",
        note: "Large layouts above Canal St studios & transit.",
        url: "https://www.equityapartments.com/boston/west-end/avenir-apartments",
      },
      {
        name: "The Towers at Longfellow",
        style: "Park-Set Residential Towers",
        note: "Private tennis, pool, and direct footbridge to the Esplanade.",
        url: "https://www.equityapartments.com/boston/west-end/the-towers-at-longfellow-apartments",
      },
    ],
    farmersMarket: {
      name: "Haymarket Open-Air Market & Boston Public Market",
      schedule: "Fri & Sat · Dawn–Dusk (Haymarket) · Daily (Public Market)",
      note: "Unbeatable weekend produce deals & local New England farm vendors.",
      url: "https://www.haymarketboston.org/",
    },
    commuterRail: {
      station: "North Station",
      lines: "Fitchburg, Haverhill, Lowell, Newburyport/Rockport + Amtrak Downeaster",
      access: "~3 min walk",
      url: "https://www.mbta.com/stops/place-north",
    },
    venues: [
      {
        name: "TD Garden & Big Night Live",
        category: "arena",
        proximity: "~3m walk",
        highlight: "Bruins, Celtics, headline tours, and premier concert club.",
        url: "https://www.tdgarden.com/",
      },
      {
        name: "Hub Hall Food Hall",
        category: "food-hall",
        proximity: "~3m walk",
        highlight: "18 local dining stalls, craft cocktails, and espresso under one roof.",
        url: "https://www.hubhallboston.com/",
      },
      {
        name: "AMC Causeway 13",
        category: "cinema",
        proximity: "~3m walk",
        highlight: "Recliner seating & Dolby Cinema right at The Hub on Causeway.",
        url: "https://www.amctheatres.com/movie-theatres/boston/amc-causeway-13",
      },
      {
        name: "Museum of Science",
        category: "museum",
        proximity: "~8m walk",
        highlight: "Planetarium, Omni IMAX dome, and Charles River exhibits.",
        url: "https://www.mos.org/",
      },
      {
        name: "citizenM Boston North Station",
        category: "hotel",
        proximity: "~3m walk",
        highlight: "Design-forward boutique hotel with harbor/skyline terrace.",
        url: "https://www.citizenm.com/hotels/united-states/boston/boston-north-station-hotel",
      },
    ],
  },

  "south-end": {
    persona: "Culinary Rowhouses & SoWa Arts District",
    editorialHeadline:
      "Victorian brick stoops, pocket parks, independent galleries, and Boston's strongest neighborhood restaurant scene.",
    communities: [
      {
        name: "Ink Block Apartments",
        style: "Amenity Campus & Rooftop Pool",
        note: "Built directly above Whole Foods Market with multiple distinct buildings.",
        url: "https://www.inkblockapartments.com/",
      },
      {
        name: "Troy Boston",
        style: "Design-Led SoWa High-Rise",
        note: "Rooftop pool, co-working lounges, and SoWa gallery proximity.",
        url: "https://www.troyboston.com/",
      },
      {
        name: "345 Harrison",
        style: "Modern Luxury Mid-Rise",
        note: "[solidcore] and restaurants right on the ground floor.",
        url: "https://www.345harrison.com/",
      },
    ],
    farmersMarket: {
      name: "SoWa Open Market",
      schedule: "Sundays · 11am–4pm (May–Oct)",
      note: "New England's largest open-air farmers, artisan, food-truck & vintage market.",
      url: "https://www.sowaboston.com/sowa-open-market/",
    },
    commuterRail: {
      station: "Back Bay Station",
      lines: "Worcester, Providence, Needham, Franklin + Amtrak",
      access: "~8 min walk",
      url: "https://www.mbta.com/stops/place-bbsta",
    },
    venues: [
      {
        name: "Calderwood Pavilion / BCA Stage",
        category: "theater",
        proximity: "~4m walk",
        highlight: "Boston Center for the Arts resident theater & dance performances.",
        url: "https://bcaonline.org/",
      },
      {
        name: "SoWa Art + Design Galleries",
        category: "museum",
        proximity: "~5m walk",
        highlight: "First Friday open artist studios along Thayer & Harrison.",
        url: "https://www.sowaboston.com/",
      },
      {
        name: "The Revolution Hotel",
        category: "hotel",
        proximity: "~4m walk",
        highlight: "Creative boutique hotel on Berkeley St with Cósmica patio.",
        url: "https://therevolutionhotel.com/",
      },
      {
        name: "Matthews Arena / Symphony Hall",
        category: "arena",
        proximity: "~10m walk",
        highlight: "Historic hockey arena & world-famous Boston Symphony Orchestra.",
        url: "https://www.bso.org/",
      },
    ],
  },

  seaport: {
    persona: "Harborfront Glass, Rooftops & Silver Line BRT",
    editorialHeadline:
      "New-build waterfront towers, Harborwalk boardwalks, contemporary art, and direct SL1/SL2/SL3 Silver Line rapid transit.",
    communities: [
      {
        name: "Via Seaport",
        style: "Waterfront Concierge Residences",
        note: "Steps from Courthouse Silver Line, Alamo Drafthouse, and Cisco Brewers.",
        url: "https://www.viaseaport.com/",
      },
      {
        name: "Waterside Place",
        style: "Full-Service Tower",
        note: "Directly across from Silver Line Courthouse station & Trader Joe's.",
        url: "https://www.watersideplaceboston.com/",
      },
      {
        name: "Benjamin Seaport",
        style: "Luxury Harbor Tower",
        note: "Pool terrace overlooking Boston Harbor & Fan Pier.",
        url: "https://www.thebenjaminseaport.com/",
      },
    ],
    farmersMarket: {
      name: "Seaport Summer Market & Fish Pier",
      schedule: "Sat & Sun · Seasonal Pop-Ups",
      note: "Local makers, coastal produce pop-ups, and fresh harbor seafood.",
      url: "https://www.bostonseaport.xyz/",
    },
    commuterRail: {
      station: "South Station",
      lines: "All South-Side Commuter Rail Lines + Amtrak Acela + SL1/SL2/SL3/SL4",
      access: "~8 min walk or 2 stops on SL1/SL2",
      url: "https://www.mbta.com/stops/place-sstat",
    },
    venues: [
      {
        name: "Institute of Contemporary Art (ICA)",
        category: "museum",
        proximity: "~5m walk",
        highlight: "Cantilevered glass museum & summer Harborwalk DJ nights.",
        url: "https://www.icaboston.org/",
      },
      {
        name: "Alamo Drafthouse Cinema Seaport",
        category: "cinema",
        proximity: "~3m walk",
        highlight: "10-screen dine-in cinema & Press Room bar at Seaport Square.",
        url: "https://drafthouse.com/boston",
      },
      {
        name: "Leader Bank Pavilion",
        category: "arena",
        proximity: "~7m walk",
        highlight: "5,000-seat open-air harborfront amphitheater for summer tours.",
        url: "https://www.livenation.com/venue/KovZpZAEAAEA/leader-bank-pavilion-events",
      },
      {
        name: "The Envoy Hotel · Lookout Rooftop",
        category: "hotel",
        proximity: "~5m walk",
        highlight: "Panoramic downtown skyline views right over the Fort Point Channel.",
        url: "https://theenvoyhotel.com/",
      },
    ],
  },

  "south-boston": {
    persona: "Beach Loops, Triple-Deckers & Broadway Social",
    editorialHeadline:
      "Three miles of shoreline running paths at Castle Island paired with lively Broadway brunch spots and renovated condos.",
    communities: [
      {
        name: " Macallen Building & West Broadway Lofts",
        style: "LEED Concierge Condos",
        note: "Steps to Broadway Red Line, B/SPOKE, and Handle Bar.",
        url: "https://www.zillow.com/south-boston-boston-ma/rentals/",
      },
      {
        name: "45 West Third & A Street Flats",
        style: "Modern Managed Mid-Rises",
        note: "Walkable to both Broadway T and Fort Point/Seaport offices.",
        url: mapsQueryUrl("West Broadway apartments South Boston"),
      },
    ],
    farmersMarket: {
      name: "South Boston Farmers Market",
      schedule: "Mondays · 12pm–6pm (Jun–Oct)",
      note: "Fresh local produce at 446 West Broadway Municipal Lot.",
      url: "https://www.sbndc.org/south-boston-farmers-market",
    },
    commuterRail: {
      station: "South Station / JFK-UMass",
      lines: "Old Colony (Kingston, Middleborough, Greenbush) + Red Line",
      access: "1 Red Line stop from Broadway",
      url: "https://www.mbta.com/stops/place-sstat",
    },
    venues: [
      {
        name: "Fort Independence & Castle Island",
        category: "museum",
        proximity: "~12m walk",
        highlight: "1834 granite harbor fort, Sullivan's, and Pleasure Bay loop.",
        url: "https://www.mass.gov/locations/castle-island-pleasure-bay-m-street-beach-and-carson-beach",
      },
      {
        name: "Alamo Drafthouse (Adjacent Seaport)",
        category: "cinema",
        proximity: "~12m walk",
        highlight: "Dine-in releases & cult classics just across Summer St.",
        url: "https://drafthouse.com/boston",
      },
      {
        name: "Leader Bank Pavilion",
        category: "arena",
        proximity: "~15m walk",
        highlight: "Waterfront outdoor concerts along Northern Ave.",
        url: "https://www.livenation.com/",
      },
      {
        name: "Cambria Hotel Boston Downtown – South Boston",
        category: "hotel",
        proximity: "~3m walk",
        highlight: "Rooftop lounge Six\West overlooking downtown right at Broadway T.",
        url: mapsQueryUrl("Cambria Hotel South Boston"),
      },
    ],
  },

  "fenway-kenmore": {
    persona: "Ballpark Energy, Emerald Necklace & World-Class Art",
    editorialHeadline:
      "Historic Fenway Park, lively Boylston dining, and two of America's greatest art museums bordering Olmsted's Back Bay Fens.",
    communities: [
      {
        name: "The Viridian",
        style: "Modern Boylston High-Rise",
        note: "Roof deck overlooking Fenway Park & steps to Time Out Market.",
        url: "https://www.theviridian.com/",
      },
      {
        name: "Van Ness & Pierce Boston",
        style: "Luxury Managed Towers",
        note: "Built directly above Target & Star Market on Boylston St.",
        url: "https://www.thevanness.com/",
      },
      {
        name: "Bower Fenway",
        style: "Transit-Connected Towers",
        note: "Direct access to Lansdowne Commuter Rail & Kenmore Green Line.",
        url: "https://bowerboston.com/",
      },
    ],
    farmersMarket: {
      name: "Fenway Park / Copley Farmers Market",
      schedule: "Tue & Fri · 11am–6pm (Nearby Copley) + Fenway Farm Stand",
      note: "Walkable farm produce plus Fenway Park's rooftop urban farm.",
      url: "https://www.massfarmersmarkets.org/",
    },
    commuterRail: {
      station: "Lansdowne Station",
      lines: "Framingham / Worcester Commuter Rail Line",
      access: "~4 min walk",
      url: "https://www.mbta.com/stops/place-WML-0025",
    },
    venues: [
      {
        name: "Fenway Park & MGM Music Hall",
        category: "arena",
        proximity: "~3m walk",
        highlight: "Iconic 1912 Red Sox ballpark & 5,000-capacity live music theater.",
        url: "https://www.mlb.com/redsox/ballpark",
      },
      {
        name: "Time Out Market Boston",
        category: "food-hall",
        proximity: "~4m walk",
        highlight: "15 chef-curated kitchens, craft bars & sprawling patio at 401 Park.",
        url: "https://www.timeoutmarket.com/boston/",
      },
      {
        name: "Museum of Fine Arts (MFA) & Gardner Museum",
        category: "museum",
        proximity: "~8m walk",
        highlight: "Encyclopedic masterpieces & Venetian courtyard palace.",
        url: "https://www.mfa.org/",
      },
      {
        name: "Regal Fenway 13 & RPX",
        category: "cinema",
        proximity: "~4m walk",
        highlight: " Stadium-seat multiplex right next to Landmark Center.",
        url: mapsQueryUrl("Regal Fenway Boston"),
      },
      {
        name: "The Verb Hotel",
        category: "hotel",
        proximity: "~3m walk",
        highlight: "Retro rock-and-roll boutique hotel with heated outdoor pool.",
        url: "https://www.theverbhotel.com/",
      },
    ],
  },

  "north-end": {
    persona: "Old-World Cobblestones, Espresso Bars & Harborwalk",
    editorialHeadline:
      "Boston's oldest walkable quarter — late-night cannoli, waterfront piers, and weekend open-air produce markets.",
    communities: [
      {
        name: "Battery Wharf & Burroughs Wharf",
        style: "Waterfront Full-Service Condos",
        note: "Harbor views along Commercial St.",
        url: "https://www.zillow.com/north-end-boston-ma/rentals/",
      },
      {
        name: "Hanover & Salem St Brick Walk-Ups",
        style: "Classic 4-Story Brick Apartments",
        note: "Cozy layouts steps from bakeries, salumerias & Rose Kennedy Greenway.",
        url: "https://www.zillow.com/north-end-boston-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Haymarket Open-Air Market",
      schedule: "Fri & Sat · Dawn–Dusk (Year-Round)",
      note: "300-year-old outdoor produce market right across the Greenway.",
      url: "https://www.haymarketboston.org/",
    },
    commuterRail: {
      station: "North Station",
      lines: "Fitchburg, Haverhill, Lowell, Newburyport/Rockport + Downeaster",
      access: "~7 min walk",
      url: "https://www.mbta.com/stops/place-north",
    },
    venues: [
      {
        name: "Boston Public Market & Quincy Market",
        category: "food-hall",
        proximity: "~5m walk",
        highlight: "30+ local New England purveyors, cider donuts, oysters & bagels.",
        url: "https://bostonpublicmarket.org/",
      },
      {
        name: "Paul Revere House & Old North Church",
        category: "museum",
        proximity: "~2m walk",
        highlight: "1680 timber homestead & Revolutionary War lantern steeple.",
        url: "https://www.paulreverehouse.org/",
      },
      {
        name: "Improv Asylum & TD Garden",
        category: "theater",
        proximity: "~3m walk",
        highlight: "Hanover St sketch comedy theater & arena concerts nearby.",
        url: "https://improvasylum.com/",
      },
      {
        name: "Battery Wharf Hotel Boston Waterfront",
        category: "hotel",
        proximity: "~4m walk",
        highlight: "Harborfront hotel & spa tucked on the quiet water's edge.",
        url: "https://www.batterywharfhotelboston.com/",
      },
    ],
  },

  "east-boston": {
    persona: "Harbor Piers, Skyline Views & Blue Line Value",
    editorialHeadline:
      "Unbeatable downtown skyline parks, Latin American kitchens, and one 4-minute Blue Line stop under the harbor to State St.",
    communities: [
      {
        name: "Clippership Wharf",
        style: "Waterfront Living Shoreline Campus",
        note: "Kayak launch, Harborwalk promenade, and Maverick Blue Line steps away.",
        url: "https://clippershipwharf.com/",
      },
      {
        name: "Portside at East Pier & Eddy",
        style: "Harborfront Amenity Buildings",
        note: "Floor-to-ceiling downtown skyline views & waterfront fitness.",
        url: "https://www.portsideateastpier.com/",
      },
    ],
    farmersMarket: {
      name: "East Boston Farmers Market",
      schedule: "Wednesdays · 3pm–6:30pm (Jul–Oct)",
      note: "Central Square Park fresh produce, empanadas & community vendors.",
      url: "https://ebnhc.org/en/services/community/farmers-market.html",
    },
    commuterRail: {
      station: "North Station / South Station (via Blue Line & Ferry)",
      lines: "East Boston MBTA Ferry to Long Wharf + Airport SL3",
      access: "~4 min Blue Line tunnel ride",
      url: "https://www.mbta.com/schedules/Boat-F4/line",
    },
    venues: [
      {
        name: "ICA Watershed",
        category: "museum",
        proximity: "~8m walk",
        highlight: "Monumental contemporary art installations inside a historic shipyard.",
        url: "https://www.icaboston.org/ica-watershed/",
      },
      {
        name: "Zumix & Piers Park Amphitheater",
        category: "theater",
        proximity: "~5m walk",
        highlight: "Harborfront sunset concerts & community music performances.",
        url: "https://www.zumix.org/",
      },
      {
        name: "Tall Ship Boston (Pier 1)",
        category: "food-hall",
        proximity: "~5m walk",
        highlight: "Floating oyster bar, food stalls & lawn games on East Pier.",
        url: "https://www.navyyardhospitality.com/tallshipboston",
      },
      {
        name: "Hyatt Regency Boston Harbor",
        category: "hotel",
        proximity: "~10m ride",
        highlight: "Water-taxi connected waterfront hotel overlooking downtown.",
        url: mapsQueryUrl("Hyatt Regency Boston Harbor"),
      },
    ],
  },

  charlestown: {
    persona: "Gaslit Hilltop History & Navy Yard Piers",
    editorialHeadline:
      "Clapboard Colonial streets climbing to Bunker Hill paired with converted brick ropewalk lofts on the harbor.",
    communities: [
      {
        name: "Parris Landing & Flagship Wharf",
        style: "Converted Navy Yard Brick Lofts",
        note: "Heated outdoor pool, concierge & MBTA ferry directly to Long Wharf.",
        url: "https://www.parrislandingapartments.com/",
      },
      {
        name: "TheGraphic Lofts",
        style: "Transit-Adjacent Industrial Modern",
        note: "Steps from Sullivan Sq Orange Line & local coffee roasters.",
        url: "https://www.thegraphiclofts.com/",
      },
    ],
    farmersMarket: {
      name: "Charlestown Farmers Market",
      schedule: "Wednesdays · 2pm–6pm (Jun–Oct)",
      note: "Thompson Square fresh farm produce, flowers & local seafood.",
      url: mapsQueryUrl("Charlestown Farmers Market Thompson Square"),
    },
    commuterRail: {
      station: "North Station",
      lines: "Fitchburg, Haverhill, Lowell, Newburyport/Rockport + Charlestown Ferry",
      access: "~10 min walk across Locks footbridge",
      url: "https://www.mbta.com/stops/place-north",
    },
    venues: [
      {
        name: "USS Constitution Museum & Bunker Hill Monument",
        category: "museum",
        proximity: "~6m walk",
        highlight: "'Old Ironsides' historic naval shipyard & 294-step granite obelisk.",
        url: "https://ussconstitutionmuseum.org/",
      },
      {
        name: "TD Garden (Across North Washington Bridge)",
        category: "arena",
        proximity: "~12m walk",
        highlight: "Easy walk across the harbor locks for Celtics & Bruins games.",
        url: "https://www.tdgarden.com/",
      },
      {
        name: "Hub Hall & Causeway Cinema",
        category: "food-hall",
        proximity: "~12m walk",
        highlight: "18 dining stalls & AMC 13 just over the Charles River dam.",
        url: "https://www.hubhallboston.com/",
      },
      {
        name: "Residence Inn Boston Harbor on Tudor Wharf",
        category: "hotel",
        proximity: "~6m walk",
        highlight: "Marinafront suites beside Paul Revere Park.",
        url: mapsQueryUrl("Residence Inn Tudor Wharf Charlestown"),
      },
    ],
  },

  "cambridge-harvard": {
    persona: "Bookshops, Ivy Courtyards & Indie Cinema",
    editorialHeadline:
      "Historic brick yards, independent cafés, Charles River sculling boathouses, and world-renowned university museums.",
    communities: [
      {
        name: "Harvard Brick Courtyard Pre-Wars (Linnaean & Chauncy)",
        style: "1920s Brick Elevator & Walk-Ups",
        note: "Hardwood floors, built-in bookshelves & leafy side streets.",
        url: "https://www.zillow.com/harvard-square-cambridge-ma/rentals/",
      },
      {
        name: " Chapman Arms & Brattle Square Flats",
        style: "Managed Boutique Apartments",
        note: "Steps from Harvard Red Line station & Charles River.",
        url: "https://www.zillow.com/harvard-square-cambridge-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Harvard University & Charles Square Farmers Markets",
      schedule: "Tue · 11:30am–5:30pm (Science Ctr) · Fri & Sun (Charles Sq)",
      note: "Three weekly market days with local produce, pastries & flowers.",
      url: "https://www.harvardsquare.com/",
    },
    commuterRail: {
      station: "Porter Station (1 Red Line stop)",
      lines: "Fitchburg Commuter Rail Line (to Waltham, Concord & Wachusett)",
      access: "3-min Red Line hop",
      url: "https://www.mbta.com/stops/place-portr",
    },
    venues: [
      {
        name: "Brattle Theatre",
        category: "cinema",
        proximity: "~2m walk",
        highlight: "Legendary 1953 non-profit arthouse repertory movie theater.",
        url: "https://brattlefilm.org/",
      },
      {
        name: "American Repertory Theater (A.R.T.) & Club Passim",
        category: "theater",
        proximity: "~4m walk",
        highlight: "Tony-winning Broadway incubator stage & iconic folk listening room.",
        url: "https://americanrepertorytheater.org/",
      },
      {
        name: "Harvard Art Museums",
        category: "museum",
        proximity: "~4m walk",
        highlight: "Renzo Piano glass atrium housing Fogg, Busch-Reisinger & Sackler collections (free admission!).",
        url: "https://harvardartmuseums.org/",
      },
      {
        name: "Harvard Stadium & Weld Boathouse",
        category: "arena",
        proximity: "~10m walk",
        highlight: "Historic 1903 Roman-colonnade stadium & Head of the Charles finish.",
        url: "https://gocrimson.com/",
      },
      {
        name: "The Charles Hotel",
        category: "hotel",
        proximity: "~3m walk",
        highlight: "Harvard Square anchor with Henrietta's Table & courtyard patio.",
        url: "https://www.charleshotel.com/",
      },
    ],
  },

  "cambridge-kendall": {
    persona: "Innovation Architecture, Kayaks & Direct Red Line",
    editorialHeadline:
      "MIT labs, rooftop gardens, Broad Canal paddling, and an indie 9-screen arthouse cinema surrounded by modern glass towers.",
    communities: [
      {
        name: "Proto Kendall Square",
        style: "22-Story Modern High-Rise",
        note: "Sky lounge overlooking the Charles River & 2-min walk to Red Line.",
        url: "https://www.protokendall.com/",
      },
      {
        name: "Watermark Kendall & Third Square",
        style: "Full-Service Concierge Communities",
        note: "Landscaped courtyards, fitness studios & zero-commute biotech location.",
        url: "https://www.thirdsquareapartments.com/",
      },
    ],
    farmersMarket: {
      name: "Kendall Square Farmers Market",
      schedule: "Thursdays · 12pm–6pm (May–Nov)",
      note: "30+ farms & food makers on the Kendall Center South Plaza.",
      url: "https://kendallsquare.org/",
    },
    commuterRail: {
      station: "North Station (via Green Line Lechmere) / South Station (via Red Line)",
      lines: "Direct 8-min Red Line ride to South Station Amtrak & Commuter Rail",
      access: "~8 min subway ride",
      url: "https://www.mbta.com/stops/place-knncl",
    },
    venues: [
      {
        name: "MIT Museum",
        category: "museum",
        proximity: "~2m walk",
        highlight: "Robotics, AI, kinetic sculpture & architecture right at Kendall T.",
        url: "https://mitmuseum.mit.edu/",
      },
      {
        name: "Landmark Kendall Square Cinema",
        category: "cinema",
        proximity: "~5m walk",
        highlight: "Greater Boston's premier 9-screen independent & foreign film complex.",
        url: "https://www.landmarktheatres.com/our-locations/x006p-landmark-kendall-square-cinema-cambridge/",
      },
      {
        name: "CanalSide Food + Drink (CambridgeSide)",
        category: "food-hall",
        proximity: "~8m walk",
        highlight: "New waterfront food hall with 13 local kitchens & canal bar.",
        url: "https://www.cambridgeside.com/",
      },
      {
        name: "The Kendall Hotel at the Engine 7 Firehouse",
        category: "hotel",
        proximity: "~3m walk",
        highlight: "Restored 1895 Victorian firehouse boutique hotel.",
        url: "https://kendallhotel.com/",
      },
    ],
  },

  "cambridge-central": {
    persona: "Live Music Rooms, Murals & Global Dining",
    editorialHeadline:
      "Graffiti Alley, late-night indie rock stages, Ethiopian & Indian kitchens, and effortless Red Line centrality.",
    communities: [
      {
        name: "Market Central (Mass & Main)",
        style: "Modern High-Rise Over H Mart",
        note: "Direct Red Line entrance & H Mart grocery downstairs.",
        url: "https://www.liveatmarketcentral.com/",
      },
      {
        name: "700 Main & Symphony Park Condos",
        style: " Industrial Loft & Multi-Family",
        note: "Creative lofts & classic Cambridge triple-deckers off Mass Ave.",
        url: "https://www.zillow.com/central-square-cambridge-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Central Square Farmers Market",
      schedule: "Mondays · 12pm–6pm (May–Nov)",
      note: "76 Bishop Allen Dr lot — farm produce, mushrooms & localhoney.",
      url: "https://www.massfarmersmarkets.org/central",
    },
    commuterRail: {
      station: "Porter / South Station (Direct Red Line)",
      lines: "Fitchburg Line (northbound) & South Station Amtrak (southbound)",
      access: "~7–10 min on Red Line",
      url: "https://www.mbta.com/stops/place-cntsq",
    },
    venues: [
      {
        name: "The Middle East, Sonia & The Sinclair (Nearby)",
        category: "theater",
        proximity: "~3m walk",
        highlight: "Legendary live indie rock, hip-hop, and touring club stages.",
        url: "https://www.mideastoffers.com/",
      },
      {
        name: "Central Square Theater",
        category: "theater",
        proximity: "~3m walk",
        highlight: "Award-winning contemporary plays by Underground Railway & Nora Co.",
        url: "https://www.centralsquaretheater.org/",
      },
      {
        name: "MIT Museum & List Visual Arts Center",
        category: "museum",
        proximity: "~9m walk",
        highlight: "Cutting-edge contemporary installations & science galleries.",
        url: "https://listart.mit.edu/",
      },
      {
        name: "Le Méridien Boston Cambridge",
        category: "hotel",
        proximity: "~4m walk",
        highlight: "Rooftop garden courtyard steps off Sidney & Mass Ave.",
        url: mapsQueryUrl("Le Meridien Cambridge Central Square"),
      },
    ],
  },

  "cambridge-porter": {
    persona: "Japanese Food Stalls, Leafy Porches & Dual Rail",
    editorialHeadline:
      "Quiet residential side streets paired with Red Line + Commuter Rail convenience and iconic Japanese ramen/udon counters.",
    communities: [
      {
        name: "1815 Mass Ave & Porter Lofts",
        style: "Boutique Modern Condos",
        note: "Walkable to both Porter Red Line & Lesley University.",
        url: "https://www.zillow.com/porter-square-cambridge-ma/rentals/",
      },
      {
        name: "Avon Hill & Upland Rd Victorians",
        style: "Spacious Multi-Family Homes",
        note: "Deep front porches, mature trees, and generous 2BR/3BR layouts.",
        url: "https://www.zillow.com/porter-square-cambridge-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Davis Square Farmers Market (Adjacent)",
      schedule: "Wednesdays · 12pm–6pm (May–Nov)",
      note: "10-minute stroll up the Community Path for farm produce & baked goods.",
      url: "https://www.massfarmersmarkets.org/davis",
    },
    commuterRail: {
      station: "Porter Station",
      lines: "Fitchburg Commuter Rail Line + Red Line Subway",
      access: "~3 min walk (in-neighborhood hub)",
      url: "https://www.mbta.com/stops/place-portr",
    },
    venues: [
      {
        name: "Lesley Exchange Japanese Food Court",
        category: "food-hall",
        proximity: "~3m walk",
        highlight: "Beloved cluster of authentic Japanese udon, ramen & sushi stalls.",
        url: mapsQueryUrl("Porter Square Exchange Japanese food court Cambridge"),
      },
      {
        name: "Somerville Theatre (1 stop / 10m walk)",
        category: "cinema",
        proximity: "~10m walk",
        highlight: "Historic 1914 70mm film palace & live concert auditorium.",
        url: "https://www.somervilletheatre.com/",
      },
      {
        name: "Harvard Museums of Science & Culture",
        category: "museum",
        proximity: "~12m walk",
        highlight: "Famous Glass Flowers & natural history galleries down Oxford St.",
        url: "https://hmsc.harvard.edu/",
      },
      {
        name: "Porter Square Hotel",
        category: "hotel",
        proximity: "~2m walk",
        highlight: "Modern boutique stay with courtyard patio on Mass Ave.",
        url: "https://www.theportersquarehotel.com/",
      },
    ],
  },

  "cambridge-inman": {
    persona: "Indie Jazz Cafés, Bakeries & Bikeable Charm",
    editorialHeadline:
      "A tight-knit culinary crossroads between Cambridge and Union Square filled with natural wine bars, sourdough bakeries, and jazz.",
    communities: [
      {
        name: "Inman Square Victorian Triple-Deckers",
        style: "Renovated 2–3 Unit Homes",
        note: "Sunny bay windows, back decks, and independent local landlords.",
        url: "https://www.zillow.com/inman-square-cambridge-ma/rentals/",
      },
      {
        name: "Hampshire & Cambridge St Boutique Flats",
        style: "Modern Mid-Rise Condos",
        note: "Protected bike lane outside your door straight to Kendall/MIT.",
        url: "https://www.zillow.com/inman-square-cambridge-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Union Square Farmers Market",
      schedule: "Saturdays · 9am–1pm (May–Nov)",
      note: "8-minute walk to 40+ local farms, cheeses, seafood & live acoustic music.",
      url: "https://www.unionsquaremain.org/farmers-market",
    },
    commuterRail: {
      station: "North Station (via Union Sq Green Line)",
      lines: "4 stops on Green Line D/E from Union Square",
      access: "~8 min walk to Union Sq T",
      url: "https://www.mbta.com/stops/place-unsqu",
    },
    venues: [
      {
        name: "Lilypad Inman",
        category: "theater",
        proximity: "~2m walk",
        highlight: "Intimate nightly jazz, experimental chamber & indie performances.",
        url: "https://www.lilypadinman.com/",
      },
      {
        name: "Bow Market (Nearby Union Sq)",
        category: "food-hall",
        proximity: "~8m walk",
        highlight: "Open-air courtyard of 30+ indie food stalls, brewery & vinyl shop.",
        url: "https://www.bowmarketsomerville.com/",
      },
      {
        name: "Landmark Kendall Square Cinema",
        category: "cinema",
        proximity: "~10m walk",
        highlight: "9-screen independent cinema just down Hampshire St.",
        url: "https://www.landmarktheatres.com/",
      },
      {
        name: "Harvard Art Museums",
        category: "museum",
        proximity: "~14m walk",
        highlight: "World-class free galleries a short stroll down Broadway.",
        url: "https://harvardartmuseums.org/",
      },
    ],
  },

  "somerville-davis": {
    persona: "Bike-Path Cafés, 70mm Cinema & Porch Concerts",
    editorialHeadline:
      "Built around the Somerville Community Path and Red Line plaza — lively coffeehouses, vintage cinema, and famously friendly porches.",
    communities: [
      {
        name: "Windsor at Maxwells Green",
        style: "Managed Community on Bike Path",
        note: "Pet-friendly modern flats right along the Somerville Community Path.",
        url: "https://www.maxwellsgreenapartments.com/",
      },
      {
        name: "College Ave & Highland Triple-Deckers",
        style: "Classic Somerville 2BR/3BR Flats",
        note: "Front & rear porches, hardwood floors, and roommate-friendly layouts.",
        url: "https://www.zillow.com/davis-square-somerville-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Davis Square Farmers Market",
      schedule: "Wednesdays · 12pm–6pm (May–Nov)",
      note: "Day & Herbert St plaza — heirloom produce, cider, pasta & flowers.",
      url: "https://www.massfarmersmarkets.org/davis",
    },
    commuterRail: {
      station: "Porter Station (1 stop / 10m walk)",
      lines: "Fitchburg Commuter Rail Line",
      access: "~10 min walk down Community Path",
      url: "https://www.mbta.com/stops/place-portr",
    },
    venues: [
      {
        name: "Somerville Theatre & Crystal Ballroom",
        category: "cinema",
        proximity: "~2m walk",
        highlight: "1914 70mm movie palace, upstairs ballroom concerts & Micro Museum.",
        url: "https://www.somervilletheatre.com/",
      },
      {
        name: "The Burren & Rockwell Theater",
        category: "theater",
        proximity: "~2m walk",
        highlight: "Nightly Irish sessions, indie comedy, and underground theater.",
        url: "https://therockwell.org/",
      },
      {
        name: "Museum of Bad Art (MOBA) / Somerville Museum",
        category: "museum",
        proximity: "~5m walk",
        highlight: "Quirky local cultural institutions reflecting Somerville's creative streak.",
        url: "https://www.somervillemuseum.org/",
      },
    ],
  },

  "somerville-union": {
    persona: "Maker Studios, Climbing Walls & Courtyard Food Stalls",
    editorialHeadline:
      "Somerville's creative heart — converted brick warehouses hosting potter's wheels, bouldering walls, Bow Market, and Green Line access.",
    communities: [
      {
        name: "The Parker (USQ)",
        style: "New Transit-Oriented High-Rise",
        note: "Steps from the Union Square Green Line platform & roof terrace.",
        url: "https://www.discoverusq.com/",
      },
      {
        name: "Prospect Hill & Bow St Renovated Multi-Families",
        style: "Historic Turreted Victorians",
        note: "Character-filled apartments overlooking downtown skyline views.",
        url: "https://www.zillow.com/union-square-somerville-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Union Square Farmers Market",
      schedule: "Saturdays · 9am–1pm (May–Nov) + Winter Market",
      note: "Vibrant Saturday ritual on the Union Sq Plaza with 40+ local vendors.",
      url: "https://www.unionsquaremain.org/farmers-market",
    },
    commuterRail: {
      station: "North Station (Direct Green Line)",
      lines: "4 stops on Green Line directly into North Station Commuter Rail",
      access: "~9 min Green Line ride",
      url: "https://www.mbta.com/stops/place-unsqu",
    },
    venues: [
      {
        name: "Bow Market",
        category: "food-hall",
        proximity: "~3m walk",
        highlight: "30+ independent food stalls, Remnant Brewing, comedy & boutiques around a courtyard.",
        url: "https://www.bowmarketsomerville.com/",
      },
      {
        name: "Artisan's Asylum / Mudflat Pottery & Arts at the Armory",
        category: "museum",
        proximity: "~7m walk",
        highlight: "Ceramics classes, open studios, concerts & winter indoor market.",
        url: "https://artsatthearmory.org/",
      },
      {
        name: "Jungle Community Music Club & Comedy Studio",
        category: "theater",
        proximity: "~3m walk",
        highlight: "Stand-up comedy & local live bands nearly every night.",
        url: "https://www.thecomedystudio.com/",
      },
      {
        name: "Cambria Hotel Boston Somerville",
        category: "hotel",
        proximity: "~6m walk",
        highlight: "Boutique art-filled hotel between Union and Harvard Squares.",
        url: mapsQueryUrl("Cambria Hotel Somerville"),
      },
    ],
  },

  "somerville-assembly": {
    persona: "Mystic Riverfront Towers, Cinema & Dedicated T-Stop",
    editorialHeadline:
      "Turnkey modern high-rises on the Mystic River boardwalk with Trader Joe's, a 12-screen AMC IMAX, and its own Orange Line station.",
    communities: [
      {
        name: "Montaje & Miscela",
        style: "20-Story Riverfront Towers",
        note: "Rooftop pools, co-working lounges & direct Orange Line access.",
        url: "https://assemblyrow.com/live/",
      },
      {
        name: "AVA Somerville & Avalon at Assembly Row",
        style: "Managed Amenity Apartments",
        note: "No-broker-fee leasing right above Trader Joe's & restaurants.",
        url: "https://www.avaloncommunities.com/massachusetts/somerville-apartments/avalon-at-assembly-row/",
      },
    ],
    farmersMarket: {
      name: "Somerville Mobile & Union/Winter Farmers Market",
      schedule: "Saturdays · Year-Round Nearby + Seasonal Riverfest Markets",
      note: "Plus Trader Joe's right on Artisan Way (~3 min walk).",
      url: "https://assemblyrow.com/",
    },
    commuterRail: {
      station: "North Station (3 Orange Line stops)",
      lines: "Fitchburg, Haverhill, Lowell, Newburyport/Rockport + Downeaster",
      access: "~7 min on Orange Line",
      url: "https://www.mbta.com/stops/place-astao",
    },
    venues: [
      {
        name: "AMC Assembly Row 12 (IMAX & Dolby)",
        category: "cinema",
        proximity: "~3m walk",
        highlight: "12-screen IMAX Laser & Dolby Cinema right on Assembly Row.",
        url: "https://www.amctheatres.com/movie-theatres/boston/amc-assembly-row-12",
      },
      {
        name: "The Row Hotel at Assembly Row",
        category: "hotel",
        proximity: "~3m walk",
        highlight: "Autograph Collection waterfront hotel along the Mystic River.",
        url: "https://www.therowhotelatassemblyrow.com/",
      },
      {
        name: "Encore Boston Harbor Events (Across Mystic Footbridge)",
        category: "theater",
        proximity: "~12m walk",
        highlight: "Waterfront promenade, dining & nightlife across the river.",
        url: "https://www.encorebostonharbor.com/",
      },
    ],
  },

  "somerville-east": {
    persona: "Global Taquerias, Green Line Access & Value Rents",
    editorialHeadline:
      "Authentic Salvadoran and Brazilian bakeries on Broadway, a brand-new Green Line station, and quick hops to Assembly and North Station.",
    communities: [
      {
        name: "Broadway & Pearl St Renovated Multi-Families",
        style: "2–3 Family Somerville Flats",
        note: "Strong rent value within a 6-minute walk of East Somerville Green Line.",
        url: "https://www.zillow.com/east-somerville-somerville-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "East Somerville Mobile Farmers Market & Union Sq Market",
      schedule: "Fridays (Summer Mobile Market) · Saturdays at Union Sq",
      note: "Fresh local produce along Broadway & Chuckie Harris Park.",
      url: "https://www.eastsomervillemainstreets.org/",
    },
    commuterRail: {
      station: "North Station (3 Green Line stops)",
      lines: "All North-Side Commuter Rail Lines + Amtrak Downeaster",
      access: "~8 min on Green Line E",
      url: "https://www.mbta.com/stops/place-esomr",
    },
    venues: [
      {
        name: "AMC Assembly Row 12",
        category: "cinema",
        proximity: "~14m walk",
        highlight: "IMAX & Dolby screens just across Kensington underpass.",
        url: "https://www.amctheatres.com/movie-theatres/boston/amc-assembly-row-12",
      },
      {
        name: "Bow Market",
        category: "food-hall",
        proximity: "~15m walk",
        highlight: "30+ courtyard food & drink stalls along the Community Path.",
        url: "https://www.bowmarketsomerville.com/",
      },
      {
        name: "Museum of Science",
        category: "museum",
        proximity: "2 Green Line stops",
        highlight: "Direct 5-minute Green Line ride to Science Park.",
        url: "https://www.mos.org/",
      },
    ],
  },

  brookline: {
    persona: "Art Deco Cinema, Olmsted Parks & Tree-Lined Beacon St",
    editorialHeadline:
      "Stately pre-war brick courtyard apartments, the beloved Coolidge Corner Theatre, and Green Line C/D streetcars running down grassy medians.",
    communities: [
      {
        name: "Beacon Street Pre-War Courtyard Apartments",
        style: "1920s Brick Courtyard Buildings",
        note: "High ceilings, bay windows & Green Line C stop right out front.",
        url: "https://www.zillow.com/brookline-ma/rentals/",
      },
      {
        name: "1443 Beacon & Coolidge Corner Residences",
        style: "Managed Elevator Apartments",
        note: "Concierge & garage options steps from Trader Joe's.",
        url: "https://www.zillow.com/brookline-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Brookline Farmers Market (Coolidge Corner)",
      schedule: "Thursdays · 1:30pm–6:30pm (Jun–Nov)",
      note: "Centre Street West Lot right behind Coolidge Corner Trader Joe's.",
      url: "https://www.brooklinefarmersmarket.com/",
    },
    commuterRail: {
      station: "Lansdowne Station (Nearby Fenway)",
      lines: "Framingham / Worcester Commuter Rail Line",
      access: "~10 min via Green Line C to Kenmore",
      url: "https://www.mbta.com/stops/place-cool",
    },
    venues: [
      {
        name: "Coolidge Corner Theatre",
        category: "cinema",
        proximity: "~2m walk",
        highlight: "Iconic 1933 Art Deco independent movie house & 70mm landmark.",
        url: "https://coolidge.org/",
      },
      {
        name: "John Fitzgerald Kennedy National Historic Site & Larz Anderson Auto Museum",
        category: "museum",
        proximity: "~6m walk",
        highlight: "JFK's birthplace home on Beals St & America's oldest car collection.",
        url: "https://www.nps.gov/jofi/index.htm",
      },
      {
        name: "Time Out Market Boston (Nearby Fenway)",
        category: "food-hall",
        proximity: "~12m walk",
        highlight: "Easy stroll down Beacon/Park Dr for 15 chef stalls & craft beer.",
        url: "https://www.timeoutmarket.com/boston/",
      },
      {
        name: "Arcadian Hotel Brookline",
        category: "hotel",
        proximity: "~6m walk",
        highlight: "Renovated Beacon St hotel right on the C Line.",
        url: mapsQueryUrl("Arcadian Hotel Brookline"),
      },
    ],
  },

  "jamaica-plain": {
    persona: "Jamaica Pond Loops, Arboretum Woods & Indie Spirit",
    editorialHeadline:
      "281 acres of Arnold Arboretum trails, kettle-pond sailing, queer-friendly indie bookshops, and Orange Line rapid transit downtown.",
    communities: [
      {
        name: "The Serenity & Jamaicaway Tower",
        style: "Pond-View Elevator Buildings",
        note: "Sweeping views directly over Jamaica Pond & Emerald Necklace.",
        url: "https://www.zillow.com/jamaica-plain-boston-ma/rentals/",
      },
      {
        name: "45 Burnett & Forest Hills Transit Flats",
        style: "New Transit-Oriented Apartments",
        note: "Modern layouts along the Southwest Corridor bike path & Orange Line.",
        url: "https://www.zillow.com/jamaica-plain-boston-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Jamaica Plain Farmers Market",
      schedule: "Tue · 12–5pm & Sat · 12–3pm (Bank of America Lot, Centre St)",
      note: "Twice-weekly Centre St market with local farms, bread & flowers.",
      url: "https://www.jpfarmersmarket.com/",
    },
    commuterRail: {
      station: "Forest Hills Station",
      lines: "Needham Commuter Rail Line + Orange Line Subway",
      access: "~5–8 min walk / bike along SW Corridor",
      url: "https://www.mbta.com/stops/place-forhl",
    },
    venues: [
      {
        name: "Arnold Arboretum & Sam Adams Boston Brewery",
        category: "museum",
        proximity: "~8m walk",
        highlight: "Harvard's living tree museum + Sam Adams taproom & beer garden.",
        url: "https://arboretum.harvard.edu/",
      },
      {
        name: "Footlight Club & Midway Cafe",
        category: "theater",
        proximity: "~4m walk",
        highlight: "America's oldest community theater & nightly live music dive.",
        url: "https://www.footlight.org/",
      },
      {
        name: "Coolidge Corner Theatre (Via Route 39 / Bike)",
        category: "cinema",
        proximity: "~12m ride",
        highlight: "Quick cross-pond hop to Greater Boston's favorite indie cinema.",
        url: "https://coolidge.org/",
      },
    ],
  },

  allston: {
    persona: "Rock Clubs, Korean BBQ & Affordable Energy",
    editorialHeadline:
      "Harvard Ave ramen, vintage shops, two major concert venues, and climbing walls — Greater Boston's liveliest 20s hangout.",
    communities: [
      {
        name: "Continuum Allston",
        style: "Modern Managed Complex Above Trader Joe's",
        note: "Trader Joe's on ground floor & steps to Harvard Stadium.",
        url: "https://www.continuumallston.com/",
      },
      {
        name: "Green District & Eco Allston",
        style: "Modern Boutique Mid-Rises",
        note: "In-unit laundry & professional management away from older walk-ups.",
        url: "https://www.zillow.com/allston-boston-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Allston Village Farmers Market / Swissbakers Plaza",
      schedule: "Saturdays · Seasonal + Daily Asian Produce Markets",
      note: "Supplemented year-round by Super 88 & Trader Joe's Western Ave.",
      url: "https://www.allstonvillage.com/",
    },
    commuterRail: {
      station: "Boston Landing Station",
      lines: "Framingham / Worcester Commuter Rail Line (15m to South Station!)",
      access: "~8 min walk",
      url: "https://www.mbta.com/stops/place-WML-0035",
    },
    venues: [
      {
        name: "Roadrunner & Brighton Music Hall",
        category: "theater",
        proximity: "~6m walk",
        highlight: "New England's premier 3,500-cap concert hall + classic rock club.",
        url: "https://roadrunnerboston.com/",
      },
      {
        name: "Super 88 Asian Food Court",
        category: "food-hall",
        proximity: "~4m walk",
        highlight: "Beloved pan-Asian food stall market alongside Hong Kong Supermarket.",
        url: mapsQueryUrl("Super 88 Food Court Allston"),
      },
      {
        name: "Agganis Arena, Warrior Ice Arena & Harvard Stadium",
        category: "arena",
        proximity: "~8m walk",
        highlight: "Bruins/Celtics practice complexes, concerts & college rivalries.",
        url: "https://www.bostonlandingdevelopment.com/",
      },
      {
        name: "Studio Allston Hotel",
        category: "hotel",
        proximity: "~8m walk",
        highlight: "Artist-curated boutique hotel overlooking the Charles River.",
        url: "https://www.studioallstonhotel.com/",
      },
    ],
  },

  brighton: {
    persona: "Reservoir Running Loops, Brick Courtyards & Boston Landing",
    editorialHeadline:
      "Calmer than Allston with Chestnut Hill Reservoir sunsets, Boston Landing commuter trains, and solid 1BR/2BR rent value.",
    communities: [
      {
        name: "Lantera & Theery at Boston Landing",
        style: "New Luxury Amenity Complexes",
        note: "Pool courtyard right next to Boston Landing Commuter Rail & Roadrunner.",
        url: "https://www.lanteraboston.com/",
      },
      {
        name: "Commonwealth Ave & Cleveland Circle Brick Courtyards",
        style: "Classic Pre-War Brick Buildings",
        note: "Steps from the 1.5-mile Chestnut Hill Reservoir loop & Green B/C/D.",
        url: "https://www.zillow.com/brighton-boston-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Brighton Farmers Market",
      schedule: "Wednesdays · 2pm–6:30pm (Jun–Oct)",
      note: " Brighton Common (30 Chestnut Hill Ave) fresh produce & live music.",
      url: "https://brightonfarmersmarket.org/",
    },
    commuterRail: {
      station: "Boston Landing Station",
      lines: "Framingham / Worcester Commuter Rail Line",
      access: "~6–10 min walk",
      url: "https://www.mbta.com/stops/place-WML-0035",
    },
    venues: [
      {
        name: "Roadrunner & Warrior Ice Arena",
        category: "arena",
        proximity: "~7m walk",
        highlight: "Bruins practice rink, Track at New Balance & major touring shows.",
        url: "https://roadrunnerboston.com/",
      },
      {
        name: "McMullen Museum of Art",
        category: "museum",
        proximity: "~10m walk",
        highlight: "Museum exhibitions & manicured campus grounds near the Reservoir.",
        url: "https://www.bc.edu/bc-web/sites/mcmullen-museum.html",
      },
      {
        name: "Coolidge Corner Theatre (Via Green Line C)",
        category: "cinema",
        proximity: "~10m on C Line",
        highlight: "Direct Beacon St streetcar ride from Cleveland Circle.",
        url: "https://coolidge.org/",
      },
    ],
  },

  "financial-district": {
    persona: "Historic Stone Towers, Food Halls & Every Subway Line",
    editorialHeadline:
      "Walk to downtown offices and the Waterfront ferry docks while having Red, Orange, Blue, Green, and Silver lines within five minutes.",
    communities: [
      {
        name: "The Devonshire & Folio Boston",
        style: "Downtown Concierge High-Rises",
        note: "Indoor pool, sky lounge & 2-min walk to State St T.",
        url: "https://www.devonshireboston.com/",
      },
      {
        name: "Broad Street & Custom House Lofts",
        style: "Converted Granite Warehouse Condos",
        note: "Exposed brick & beam lofts steps from the Rose Kennedy Greenway.",
        url: "https://www.zillow.com/financial-district-boston-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Greenway Open Market & Boston Public Market",
      schedule: "Sat (Greenway Artisan Market) · Fri & Sat (Haymarket Produce)",
      note: "Plus Greenway food trucks every weekday at Dewey & Rowes Wharf.",
      url: "https://www.rosekennedygreenway.org/",
    },
    commuterRail: {
      station: "South Station",
      lines: "All South-Side Commuter Rail + Amtrak Acela + Red & Silver Lines",
      access: "~5 min walk",
      url: "https://www.mbta.com/stops/place-sstat",
    },
    venues: [
      {
        name: "High Street Place Food Hall",
        category: "food-hall",
        proximity: "~2m walk",
        highlight: "20 chef-driven stalls, oyster bar, Champagne wall & live DJs.",
        url: "https://www.highstreetplace.com/",
      },
      {
        name: "New England Aquarium & Harbor Islands Ferry",
        category: "museum",
        proximity: "~5m walk",
        highlight: "Long Wharf aquarium, IMAX theater & summer island ferries.",
        url: "https://www.neaq.org/",
      },
      {
        name: "Boston Harbor Hotel & Langham Boston",
        category: "hotel",
        proximity: "~4m walk",
        highlight: "Iconic Rowes Wharf arch & Post Office Square luxury landmark.",
        url: "https://www.bostonharborhotel.com/",
      },
    ],
  },

  "downtown-crossing": {
    persona: "Theatre District Marquees, Boston Common & 4-Line Hub",
    editorialHeadline:
      "Step out onto Boston Common or catch a touring Broadway show — connected to Red, Orange, Green, and Silver lines underneath your block.",
    communities: [
      {
        name: "Millennium Tower & Millennium Place",
        style: "Ultra-Luxury Full-Service High-Rises",
        note: "Private club lounges, lap pool & Roche Bros. grocery downstairs.",
        url: "https://www.zillow.com/downtown-boston-ma/rentals/",
      },
      {
        name: "45 Province & Kensington",
        style: "Modern Concierge Towers",
        note: "Rooftop pools steps from Boston Common & Theatre District.",
        url: "https://www.kensingtonboston.com/",
      },
    ],
    farmersMarket: {
      name: "Downtown Boston / Boston Public Market",
      schedule: "Daily (Boston Public Market) · Fri & Sat (Haymarket)",
      note: "Plus Roche Bros. underground flagship right inside Downtown Crossing.",
      url: "https://bostonpublicmarket.org/",
    },
    commuterRail: {
      station: "South Station",
      lines: "Commuter Rail, Amtrak Northeast Corridor & Silver Line",
      access: "~6 min walk",
      url: "https://www.mbta.com/stops/place-sstat",
    },
    venues: [
      {
        name: "Citizens Opera House & Emerson Colonial Theatre",
        category: "theater",
        proximity: "~2m walk",
        highlight: "Gilded Broadway touring houses & Boston Ballet home stage.",
        url: "https://www.broadwayinboston.com/",
      },
      {
        name: "AMC Boston Common 19 (IMAX & Dolby)",
        category: "cinema",
        proximity: "~2m walk",
        highlight: "Downtown's flagship 19-screen movie theater on Tremont St.",
        url: "https://www.amctheatres.com/movie-theatres/boston/amc-boston-common-19",
      },
      {
        name: "High Street Place Food Hall",
        category: "food-hall",
        proximity: "~5m walk",
        highlight: "20 local restaurants & cocktail bars under a glass atrium.",
        url: "https://www.highstreetplace.com/",
      },
      {
        name: "The Godfrey Hotel Boston",
        category: "hotel",
        proximity: "~1m walk",
        highlight: "Restored Gothic Revival boutique hotel with George Howell Coffee.",
        url: "https://www.godfreyhotelboston.com/",
      },
    ],
  },

  "chinatown-leather-district": {
    persona: "Dim Sum, Brick Garment Lofts & South Station Hub",
    editorialHeadline:
      "Late-night noodle houses, authentic Asian bakeries, soaring cast-iron Leather District lofts, and instant Amtrak/Red Line connectivity.",
    communities: [
      {
        name: "660 Washington & Radian Boston",
        style: "Modern Concierge High-Rises",
        note: "Sweeping skyline views & Boston Bouldering Project 3 minutes away.",
        url: "https://radianboston.com/",
      },
      {
        name: "Lincoln & Beach St Leather District Lofts",
        style: "1890s Brick & Beam Warehouse Lofts",
        note: "12-foot ceilings & oversized industrial windows beside South Station.",
        url: "https://www.zillow.com/chinatown-boston-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Chinatown Park Market & Jia Ho Produce",
      schedule: "Daily Fresh Asian Produce + Saturday Greenway Open Market",
      note: "Unbeatable daily greens, seafood & Chinatown Gate festivals.",
      url: "https://www.rosekennedygreenway.org/",
    },
    commuterRail: {
      station: "South Station",
      lines: "All South-Side Commuter Rail + Amtrak Acela + Red & Silver Lines",
      access: "~3 min walk",
      url: "https://www.mbta.com/stops/place-sstat",
    },
    venues: [
      {
        name: "Boch Center Wang & Shubert Theatres",
        category: "theater",
        proximity: "~3m walk",
        highlight: "3,500-seat Art Deco palace hosting concerts, comedy & Broadway.",
        url: "https://www.bochcenter.org/",
      },
      {
        name: "AMC Boston Common 19",
        category: "cinema",
        proximity: "~4m walk",
        highlight: "19 screens including IMAX & Dolby Cinema on Avery/Tremont.",
        url: "https://www.amctheatres.com/movie-theatres/boston/amc-boston-common-19",
      },
      {
        name: "Pao Arts Center",
        category: "museum",
        proximity: "~3m walk",
        highlight: "Chinatown's community contemporary gallery & performance space.",
        url: "https://www.paoartscenter.org/",
      },
      {
        name: "Moxy Boston Downtown",
        category: "hotel",
        proximity: "~3m walk",
        highlight: "Rooftop bar & playful boutique lobby on Stuart St.",
        url: mapsQueryUrl("Moxy Boston Downtown"),
      },
    ],
  },
};

const REGIONAL_DEFAULTS: Record<string, Omit<NeighborhoodCulture, "persona" | "editorialHeadline">> = {
  "mission-hill": {
    communities: [
      {
        name: "Parker Hill Brick & Triple-Decker Flats",
        style: "Hilltop Multi-Family Apartments",
        note: "Skyline views & 6-min walk to Longwood Medical hospitals.",
        url: "https://www.zillow.com/mission-hill-boston-ma/rentals/",
      },
    ],
    farmersMarket: {
      name: "Mission Hill Farmers Market (Brigham Circle)",
      schedule: "Thursdays · 11am–5pm (Jun–Oct)",
      note: "Fresh produce right outside Brigham Circle Green Line E stop.",
      url: mapsQueryUrl("Mission Hill Farmers Market Brigham Circle"),
    },
    commuterRail: {
      station: "Ruggles Station",
      lines: "Providence/Stoughton, Franklin, Needham + Orange Line",
      access: "~10 min walk",
      url: "https://www.mbta.com/stops/place-rugg",
    },
    venues: [
      {
        name: "Museum of Fine Arts (MFA) & Gardner Museum",
        category: "museum",
        proximity: "~7m walk",
        highlight: "World-famous art collections right at the base of Huntington Ave.",
        url: "https://www.mfa.org/",
      },
      {
        name: "Time Out Market Boston",
        category: "food-hall",
        proximity: "~12m walk",
        highlight: "15 chef kitchens & craft bars down Brookline Ave.",
        url: "https://www.timeoutmarket.com/boston/",
      },
      {
        name: "Matthews Arena",
        category: "arena",
        proximity: "~12m walk",
        highlight: "Historic Northeastern collegiate hockey & basketball arena.",
        url: "https://nuhuskies.com/",
      },
    ],
  },
};

/**
 * Guaranteed 44/44 resolver returning tailored personality, buildings,
 * farmers market schedule, commuter rail hub, and clickable cultural venues.
 */
export function getNeighborhoodCulture(
  id: string,
  neighborhoodName: string
): NeighborhoodCulture {
  if (NEIGHBORHOOD_CULTURE[id]) {
    return NEIGHBORHOOD_CULTURE[id];
  }

  const perAreaOverrides: Record<
    string,
    {
      persona: string;
      headline: string;
      market: FarmersMarketInfo;
      rail: CommuterRailInfo;
      communityName: string;
      communityStyle: string;
      venues: CulturalVenue[];
    }
  > = {
    "mission-hill": {
      persona: "Longwood Medical Proximity & Hilltop Views",
      headline: "Tree-lined Parker Hill triple-deckers steps from Longwood hospitals, Green Line E, and the Museum of Fine Arts.",
      market: REGIONAL_DEFAULTS["mission-hill"].farmersMarket,
      rail: REGIONAL_DEFAULTS["mission-hill"].commuterRail,
      communityName: "Parker Hill & Huntington Flats",
      communityStyle: "Triple-Deckers & Brick Mid-Rises",
      venues: REGIONAL_DEFAULTS["mission-hill"].venues,
    },
    roxbury: {
      persona: "Historic Jazz Heritage, Nubian Square & Highland Parks",
      headline: "Stately Fort Hill Victorians, Black arts institutions, Silver Line SL4/SL5 rapid transit, and Southwest Corridor bike trails.",
      market: {
        name: "Nubian Square / Roxbury Farmers Market",
        schedule: "Fridays · 11am–3pm (Jul–Oct)",
        note: "Fresh local produce & community artisans in Nubian Square.",
        url: mapsQueryUrl("Roxbury Farmers Market Nubian Square"),
      },
      rail: {
        station: "Ruggles Station",
        lines: "Providence, Franklin, Needham Commuter Rail + Orange Line",
        access: "~8 min walk / bus",
        url: "https://www.mbta.com/stops/place-rugg",
      },
      communityName: "Bartlett Station & Fort Hill Victorians",
      communityStyle: "New Mixed-Use Flats & Historic Homes",
      venues: [
        {
          name: "Museum of the National Center of Afro-American Artists",
          category: "museum",
          proximity: "~6m walk",
          highlight: "Gothic Victorian estate celebrating Black visual arts heritage.",
          url: "https://ncaaa.org/",
        },
        {
          name: "Hibernian Hall / Roxbury Center for Arts",
          category: "theater",
          proximity: "~4m walk",
          highlight: "Live jazz, dance, and community stage productions in Nubian Sq.",
          url: "https://www.madison-park.org/what-we-do/arts-culture/",
        },
      ],
    },
    "dorchester-north": {
      persona: "Savin Hill Beach, Vietnamese Pho & Red Line Value",
      headline: "Victorian porches near Savin Hill Cove, bustling Dorchester Ave banh mi bakeries, and fast Red Line rides downtown.",
      market: {
        name: "Fields Corner / Codman Square Farmers Market",
        schedule: "Saturdays · 11am–2pm (Jul–Oct)",
        note: "Fresh farm produce plus daily Vietnamese specialty grocers on Dot Ave.",
        url: mapsQueryUrl("Dorchester Farmers Market"),
      },
      rail: {
        station: "JFK/UMass Station",
        lines: "Old Colony (Kingston, Middleborough, Greenbush) + Red Line",
        access: "~4 min walk",
        url: "https://www.mbta.com/stops/place-jfk",
      },
      communityName: "Treadmark, Dot Block & Savin Hill Condos",
      communityStyle: "Transit Mid-Rises & Renovated Triple-Deckers",
      venues: [
        {
          name: "JFK Presidential Library & Museum",
          category: "museum",
          proximity: "~10m ride",
          highlight: "I.M. Pei glass waterfront pavilion overlooking Boston Harbor.",
          url: "https://www.jfklibrary.org/",
        },
        {
          name: "Strand Theatre",
          category: "theater",
          proximity: "~6m walk",
          highlight: "Restored 1918 Uphams Corner vaudeville & concert palace.",
          url: "https://www.boston.gov/departments/arts-and-culture/strand-theatre",
        },
        {
          name: "AMC South Bay Center 12 (IMAX & Dolby)",
          category: "cinema",
          proximity: "~8m walk",
          highlight: "12-screen luxury recliner cinema at South Bay.",
          url: "https://www.amctheatres.com/movie-theatres/boston/amc-south-bay-center-12",
        },
      ],
    },
    "dorchester-south": {
      persona: "Neponset River Trail, Adams Village & Spacious Porches",
      headline: "Leafy residential blocks, neighborhood pubs in Adams Village, scenic river bike trails, and Ashmont Red Line access.",
      market: {
        name: "Ashmont / Peabody Square Farmers Market",
        schedule: "Fridays · 3pm–7pm (Jun–Oct)",
        note: "Right outside Ashmont Red Line station plaza — farm produce & bread.",
        url: "https://www.greaterashmont.org/",
      },
      rail: {
        station: "JFK/UMass (via Red Line Ashmont Branch)",
        lines: "Old Colony Commuter Rail + Red Line + Mattapan High-Speed Trolley",
        access: "3 Red Line stops",
        url: "https://www.mbta.com/stops/place-asmnl",
      },
      communityName: "Treadmark Ashmont & Lower Mills Lofts",
      communityStyle: "Converted Chocolate-Mill Lofts & Triple-Deckers",
      venues: [
        {
          name: "Walter Baker Chocolate Mill Historic District",
          category: "museum",
          proximity: "~8m walk",
          highlight: "Brick waterfall mills, riverside trails & artisanal cafés.",
          url: mapsQueryUrl("Lower Mills Dorchester Boston"),
        },
        {
          name: "AMC South Bay Center 12",
          category: "cinema",
          proximity: "~12m ride",
          highlight: "IMAX & Dolby screens just up the Red Line / I-93.",
          url: "https://www.amctheatres.com/movie-theatres/boston/amc-south-bay-center-12",
        },
      ],
    },
    roslindale: {
      persona: "Village Square Bakeries, Arboretum Trails & Saturday Market",
      headline: "An indie small-town square inside Boston borders — cheese shops, beer gardens, Arnold Arboretum gates, and Commuter Rail.",
      market: {
        name: "Roslindale Village Farmers Market (Adams Park)",
        schedule: "Saturdays · 9am–1:30pm (Jun–Nov) + Winter Market",
        note: "One of Boston's most beloved Saturday community rituals in Adams Park.",
        url: "https://roslindale.net/farmers-market/",
      },
      rail: {
        station: "Roslindale Village Station",
        lines: "Needham Commuter Rail Line (19 min to Back Bay / South Station)",
        access: "~3 min walk",
        url: "https://www.mbta.com/stops/place-NB-0064",
      },
      communityName: "Roslindale Substation & Village Triple-Deckers",
      communityStyle: "Sunny Multi-Family Homes With Yards",
      venues: [
        {
          name: "Arnold Arboretum Peters Hill Gate",
          category: "museum",
          proximity: "~5m walk",
          highlight: "Panoramic Boston skyline views from the Arboretum's highest summit.",
          url: "https://arboretum.harvard.edu/",
        },
        {
          name: "Trillium / Substation Beer Hall Pop-Ups",
          category: "food-hall",
          proximity: "~2m walk",
          highlight: "Historic brick traction substation hosting craft beer & food pop-ups.",
          url: "https://roslindale.net/",
        },
      ],
    },
    "hyde-park": {
      persona: "Blue Hills Trailheads & Dual Commuter Rail",
      headline: "Tree-shaded yards, Neponset River kayaking, and two fast Commuter Rail stations reaching Back Bay in under 20 minutes.",
      market: {
        name: "Hyde Park / Cleary Square Seasonal Market",
        schedule: "Saturdays · Seasonal + Nearby Roslindale Saturday Market",
        note: "Local produce stands & family bakeries around Cleary & Logan Sq.",
        url: mapsQueryUrl("Cleary Square Hyde Park Boston"),
      },
      rail: {
        station: "Hyde Park & Fairmount Stations",
        lines: "Providence/Stoughton, Franklin & Fairmount Lines",
        access: "~4 min walk",
        url: "https://www.mbta.com/stops/place-NEC-2203",
      },
      communityName: "Shops at Riverwood & Fairmount Two-Families",
      communityStyle: "Spacious Multi-Family Homes & River Apartments",
      venues: [
        {
          name: "Riverside Theatre Works",
          category: "theater",
          proximity: "~5m walk",
          highlight: "Live Broadway musicals & orchestra productions in Cleary Sq.",
          url: "https://www.rtwboston.org/",
        },
        {
          name: "Blue Hills Trailside Museum (Nearby)",
          category: "museum",
          proximity: "~10m drive",
          highlight: "Wildlife exhibits & 125 miles of hiking trails.",
          url: "https://www.massaudubon.org/places-to-explore/wildlife-sanctuaries/blue-hills-trailside-museum",
        },
      ],
    },
    mattapan: {
      persona: "Vintage PCC Streetcar, River Greenway & Affordable Space",
      headline: "Home to Boston's lowest rents, Caribbean bakeries, the Neponset Greenway bike trail, and the iconic 1940s high-speed trolley.",
      market: {
        name: "Mattapan Square Farmers Market",
        schedule: "Saturdays · 10am–1pm (Jul–Oct)",
        note: "Church of the Holy Spirit lot (525 River St) fresh farm produce.",
        url: "https://mattapanfoodandfit.org/",
      },
      rail: {
        station: "Blue Hill Avenue Station",
        lines: "Fairmount Commuter Rail Line + Mattapan Trolley to Red Line",
        access: "~5 min walk",
        url: "https://www.mbta.com/stops/place-DB-2240",
      },
      communityName: "Mattapan Station Flats & River St Multi-Families",
      communityStyle: "New Transit-Oriented Apartments & Two-Families",
      venues: [
        {
          name: "Historic Mattapan High-Speed PCC Trolley Line",
          category: "museum",
          proximity: "~3m walk",
          highlight: "Restored 1945 orange cream streetcars gliding along the Neponset River.",
          url: "https://www.mbta.com/schedules/Mattapan/line",
        },
      ],
    },
    "west-roxbury": {
      persona: "Suburban Calm, Top Safety & Centre Street Cafés",
      headline: "Boston's highest safety score (95/100) — single-family tree streets, easy parking, Roche Bros., and Needham Line trains.",
      market: {
        name: "Roslindale Village Saturday Farmers Market (Adjacent)",
        schedule: "Saturdays · 9am–1:30pm (5-min hop down Belgrade Ave)",
        note: "Plus Roche Bros. flagship right on Centre St (~5 min walk).",
        url: "https://roslindale.net/farmers-market/",
      },
      rail: {
        station: "West Roxbury, Highland & Bellevue Stations",
        lines: "Needham Commuter Rail Line",
        access: "~4 min walk",
        url: "https://www.mbta.com/stops/place-NB-0080",
      },
      communityName: "Centre Street Residences & Bellevue Garden Homes",
      communityStyle: "Quiet Duplexes & Boutique Condo Buildings",
      venues: [
        {
          name: "Millennium Park & Brook Farm Historic Site",
          category: "museum",
          proximity: "~8m drive",
          highlight: "100 acres of river trails, kayak launches & 1841 Transcendentalist farm.",
          url: "https://www.boston.gov/parks/millennium-park",
        },
        {
          name: "Showcase SuperLux Chestnut Hill (Nearby)",
          category: "cinema",
          proximity: "~10m drive",
          highlight: "Dine-in luxury cinema recliners just off Route 9.",
          url: "https://www.showcasecinemas.com/",
        },
      ],
    },
    everett: {
      persona: "Brewery Row, Harbor Resort & Modern Amenity Rents",
      headline: "Fermentation District taprooms, Encore Harborwalk gardens, and brand-new no-fee luxury buildings 15 minutes from North Station.",
      market: {
        name: "Everett Farmers Market",
        schedule: "Wednesdays · Seasonal (Glendale / City Hall Plaza)",
        note: "Plus Market Basket & Costco mega-center nearby.",
        url: mapsQueryUrl("Everett MA Farmers Market"),
      },
      rail: {
        station: "Chelsea / Sullivan Sq Hub",
        lines: "Newburyport/Rockport Commuter Rail + Silver Line SL3 + Bus 104/109",
        access: "~8 min bus ride",
        url: "https://www.mbta.com/schedules/commuter-rail",
      },
      communityName: "The Batchyard, Pioneer & Mason Everett",
      communityStyle: "New Managed Amenity Apartments With Pools",
      venues: [
        {
          name: "Encore Boston Harbor",
          category: "hotel",
          proximity: "~8m walk",
          highlight: "5-star waterfront resort, harbor shuttle boat, dining & gardens.",
          url: "https://www.encorebostonharbor.com/",
        },
        {
          name: "Night Shift Brewing & Short Path Distillery Row",
          category: "food-hall",
          proximity: "~6m walk",
          highlight: "Taproom patios, food trucks & craft spirits on Santilli Hwy.",
          url: "https://nightshiftbrewing.com/",
        },
        {
          name: "AMC Assembly Row 12 (Across Woods Bridge)",
          category: "cinema",
          proximity: "~8m ride",
          highlight: "12-screen IMAX & Dolby Cinema one stop across the Mystic.",
          url: "https://www.amctheatres.com/movie-theatres/boston/amc-assembly-row-12",
        },
      ],
    },
    malden: {
      persona: "Asian Noodle District, Climbing Gym & Direct Orange Line",
      headline: "Walkable Pleasant Street hot-pot and boba spots, Rock Spot bouldering, and direct 18-minute Orange Line trains downtown.",
      market: {
        name: "Malden Farmers Market",
        schedule: "Wednesdays · 2pm–6pm (Jun–Oct, City Hall Plaza)",
        note: "Right outside Malden Center Orange Line & Commuter Rail station.",
        url: "https://www.maldenfarmersmarket.com/",
      },
      rail: {
        station: "Malden Center Station",
        lines: "Haverhill Commuter Rail Line + Orange Line Subway",
        access: "~4 min walk",
        url: "https://www.mbta.com/stops/place-mlmnl",
      },
      communityName: "J Malden Center & 160 Pleasant",
      communityStyle: "Modern Transit-Connected Apartment Buildings",
      venues: [
        {
          name: "Boda Borg Boston & Idle Hands Craft Ales",
          category: "arena",
          proximity: "~3m walk",
          highlight: "Interactive Swedish questing arena & Belgian-style taproom.",
          url: "https://www.bodaborg.com/location/boston/",
        },
        {
          name: "AMC Assembly Row 12 (2 Orange Line stops)",
          category: "cinema",
          proximity: "~6m on Orange Line",
          highlight: "Direct 2-stop subway ride to IMAX & Dolby screens.",
          url: "https://www.amctheatres.com/movie-theatres/boston/amc-assembly-row-12",
        },
      ],
    },
    medford: {
      persona: "Middlesex Fells Woods, Mystic Lakes & New Green Line",
      headline: "2,200 acres of Fells forest trails, Tufts hillside cafés, Wegmans, and the Ball Sq / Tufts Green Line extension.",
      market: {
        name: "Medford Farmers Market (Condon Shell)",
        schedule: "Thursdays · 3pm–7pm (Jun–Oct)",
        note: "Riverside park market along the Mystic River with live acoustic music.",
        url: "https://medfordfarmersmarket.org/",
      },
      rail: {
        station: "West Medford Station",
        lines: "Lowell Commuter Rail Line (13 min to North Station!) + Green Line E",
        access: "~5 min walk in West Medford / Tufts Green Line",
        url: "https://www.mbta.com/stops/place-NHRML-0055",
      },
      communityName: "Modera Medford & Lumiere",
      communityStyle: "Luxury Amenity Complexes & Leafy Two-Families",
      venues: [
        {
          name: "Chevalier Theatre",
          category: "theater",
          proximity: "~5m walk",
          highlight: "1,900-seat historic auditorium hosting national comedy & rock tours.",
          url: "https://chevaliertheatre.com/",
        },
        {
          name: "Royall House & Tufts Art Galleries",
          category: "museum",
          proximity: "~8m walk",
          highlight: "18th-century historic museum & contemporary university exhibitions.",
          url: "https://royallhouse.org/",
        },
      ],
    },
    chelsea: {
      persona: "Silver Line SL3 BRT, Market Basket & Loft Value",
      headline: "Converted brick clock-factory lofts, New England's largest Market Basket, and dedicated SL3 rapid transit to Seaport & South Station.",
      market: {
        name: "Chelsea Farmers Market (Bellingham Square)",
        schedule: "Saturdays · 9am–1pm (Jul–Oct)",
        note: "Plus flagship Market Basket (~6 min walk) year-round.",
        url: mapsQueryUrl("Chelsea MA Farmers Market"),
      },
      rail: {
        station: "Chelsea Station",
        lines: "Newburyport/Rockport Commuter Rail + Silver Line SL3 BRT",
        access: "~4 min walk",
        url: "https://www.mbta.com/stops/place-ER-0046",
      },
      communityName: " Spencer Lofts, Keen & One North of Boston",
      communityStyle: "Industrial Art Lofts & Modern Managed Flats",
      venues: [
        {
          name: "Apollinaire Theatre Company",
          category: "theater",
          proximity: "~5m walk",
          highlight: "Bilingual contemporary stage & free summer plays in PORT Park.",
          url: "https://www.apollinairetheatre.com/",
        },
        {
          name: "ICA Watershed (Nearby East Boston)",
          category: "museum",
          proximity: "~12m ride",
          highlight: "Harborfront contemporary art installations.",
          url: "https://www.icaboston.org/",
        },
      ],
    },
    revere: {
      persona: "3-Mile Ocean Beachfront & Direct Blue Line",
      headline: "Wake up to Atlantic Ocean waves on America's first public beach and ride the Blue Line straight into downtown Boston in 16 minutes.",
      market: {
        name: "Revere Beach Farmers Market",
        schedule: "Fridays · 12pm–4pm (Jul–Oct, Revere Beach Blvd)",
        note: "Oceanfront farm stand right opposite the beach bandstand.",
        url: "https://www.reverebeachpartnership.com/",
      },
      rail: {
        station: "Wonderland / Revere Beach (Blue Line)",
        lines: "Blue Line Subway directly to Airport, Aquarium & State St",
        access: "~4 min walk",
        url: "https://www.mbta.com/stops/place-wondl",
      },
      communityName: "500 Ocean, Amaya & Ryder at Revere Beach",
      communityStyle: "Oceanfront Concierge Apartment Buildings",
      venues: [
        {
          name: "Revere Beach Reservation & International Sand Sculpting Festival",
          category: "museum",
          proximity: "~2m walk",
          highlight: "3 miles of sandy Atlantic shoreline, historic pavilions & Kelly's Roast Beef.",
          url: "https://www.reverebeachpartnership.com/",
        },
        {
          name: "SpringHill Suites Boston Logan Airport Revere Beach",
          category: "hotel",
          proximity: "~2m walk",
          highlight: "Direct skybridge from Wonderland Blue Line to the beach.",
          url: mapsQueryUrl("SpringHill Suites Revere Beach"),
        },
      ],
    },
    quincy: {
      persona: "Harbor Marina, Dim Sum Capital & Four Red Line Stops",
      headline: "Bustling Hancock Street bakeries and hot-pot spots, Marina Bay boardwalks, Blue Hills granite crags, and Red Line + Commuter Rail.",
      market: {
        name: "Kilroy Square Farmers Market (Quincy Center)",
        schedule: "Fridays · 12pm–5pm (Jun–Oct) + Beer Garden",
        note: "Steps from Quincy Center Red Line with local farms & craft beer.",
        url: "https://www.kilroysquaremarkets.com/",
      },
      rail: {
        station: "Quincy Center Station",
        lines: "Kingston, Middleborough & Greenbush Commuter Rail + Red Line",
        access: "~4 min walk",
        url: "https://www.mbta.com/stops/place-qnctr",
      },
      communityName: "Nova Quincy, Munroe Place & Meriel Marina Bay",
      communityStyle: "Downtown Transit Mid-Rises & Waterfront Flats",
      venues: [
        {
          name: "Adams National Historical Park",
          category: "museum",
          proximity: "~6m walk",
          highlight: "Presidential homes, stone library & gardens of John & John Quincy Adams.",
          url: "https://www.nps.gov/adam/index.htm",
        },
        {
          name: "Marina Bay Boardwalk Dining",
          category: "food-hall",
          proximity: "~12m ride",
          highlight: "Harborfront patios & seasonal ferry directly into downtown Boston.",
          url: "https://www.marinabayboston.com/",
        },
        {
          name: "Marriott Boston Quincy / Staybridge Suites",
          category: "hotel",
          proximity: "~8m ride",
          highlight: "Hilltop skyline views & easy South Shore access.",
          url: mapsQueryUrl("Marriott Boston Quincy"),
        },
      ],
    },
    milton: {
      persona: "Blue Hills Summit Trails, Historic Trolley & Leafy Quiet",
      headline: "Estate-lined roads, 6,000 acres of Blue Hills hiking & skiing, and Lower Mills riverfront cafés on the vintage Mattapan trolley.",
      market: {
        name: "Milton Farmers Market (Milton Wharf)",
        schedule: "Thursdays · 1pm–6pm (Jun–Oct, Lower Mills Wharf)",
        note: "Scenic Neponset River wharf market right at Milton T stop.",
        url: "https://www.miltonmassfarmersmarket.org/",
      },
      rail: {
        station: "Milton Trolley / Route 128 Amtrak (Nearby)",
        lines: "Mattapan High-Speed Trolley to Ashmont Red Line",
        access: "~5 min walk in Lower Mills",
        url: "https://www.mbta.com/stops/place-miltt",
      },
      communityName: "Hendries Condominiums & Lower Mills Lofts",
      communityStyle: "Converted Brick Factory Lofts & Single-Family Rentals",
      venues: [
        {
          name: "Blue Hills Reservation & Eustis Estate Museum",
          category: "museum",
          proximity: "~8m drive",
          highlight: "1878 Gilded Age stone mansion & summit skyline hiking trails.",
          url: "https://www.historicnewengland.org/property/eustis-estate/",
        },
      ],
    },
    watertown: {
      persona: "Charles River Greenway, Armenian Delis & Arsenal Yards",
      headline: "Middle Eastern spice markets on Mt. Auburn St, riverside bike paths into Cambridge, and a modern dine-in cinema complex at Arsenal Yards.",
      market: {
        name: "Watertown Farmers Market (Saltonstall Park)",
        schedule: "Wednesdays · 2:30pm–6:30pm (Jun–Oct)",
        note: "Plus iconic year-round Armenian & Mediterranean grocers (Sevan, Massis, Arax).",
        url: "https://www.livewellwatertown.org/farmers-market",
      },
      rail: {
        station: "Boston Landing / Waverley",
        lines: "Bus 71 Trackless Trolley to Harvard Red Line (10m) + Worcester Line nearby",
        access: "~10 min ride to Harvard Sq",
        url: "https://www.mbta.com/schedules/71/line",
      },
      communityName: "Blvd & Bond at Arsenal Yards & Elan Union Market",
      communityStyle: "Modern Lifestyle Campus Above Roche Bros.",
      venues: [
        {
          name: "The Majestic 7 Cinema at Arsenal Yards",
          category: "cinema",
          proximity: "~4m walk",
          highlight: "Boutique 7-screen recliner movie theater surrounded by patios.",
          url: "https://www.arsenalyards.com/",
      },
        {
          name: "Mosesian Center for the Arts",
          category: "theater",
          proximity: "~3m walk",
          highlight: "340-seat mainstage theater, black-box stage & contemporary galleries.",
          url: "https://www.mosesianarts.org/",
        },
        {
          name: "Armenian Museum of America",
          category: "museum",
          proximity: "~5m walk",
          highlight: "Largest collection of Armenian textiles, ceramics & manuscripts in North America.",
          url: "https://www.armenianmuseum.org/",
        },
        {
          name: "Hampton Inn & Suites Watertown Boston",
          category: "hotel",
          proximity: "~3m walk",
          highlight: "Modern Arsenal St stay right beside Arsenal Yards.",
          url: mapsQueryUrl("Hampton Inn Watertown Boston"),
        },
      ],
    },
    waltham: {
      persona: "Moody Street Restaurant Row & Riverwalk Mill Lofts",
      headline: "Summer pedestrianized Moody Street dining, Charles River kayaking, Central Rock climbing, and fast Fitchburg Line trains to Porter & North Station.",
      market: {
        name: "Waltham Farmers Market",
        schedule: "Saturdays · 9:30am–2pm (Jun–Oct, 65 Lexington St)",
        note: "35+ farms, bakeries, cheese makers & knife sharpening every Saturday.",
        url: "https://walthamfarmersmarket.org/",
      },
      rail: {
        station: "Waltham & Brandeis/Roberts Stations",
        lines: "Fitchburg Commuter Rail Line (14m to Porter Red Line, 24m to North Station)",
        access: "~4 min walk from Moody St",
        url: "https://www.mbta.com/stops/place-FR-0098",
      },
      communityName: "Charlesbank Estates, The Merc & Watch Factory Lofts",
      communityStyle: "Historic Brick Watch-Mill Lofts & Modern Downtown Flats",
      venues: [
        {
          name: "Charles River Museum of Industry & Rose Art Museum",
          category: "museum",
          proximity: "~4m walk",
          highlight: "1814 textile mill museum & Brandeis post-war contemporary art collection.",
          url: "https://www.charlesrivermuseum.org/",
        },
        {
          name: "Embassy Cinema / Reagle Music Theatre",
          category: "theater",
          proximity: "~6m walk",
          highlight: "Moody St cultural center & full-orchestra Broadway revivals.",
          url: "https://www.reaglemusictheatre.org/",
        },
      ],
    },
    newton: {
      persona: "Leafy Village Centers, Green Line D & Crystal Lake",
      headline: "Thirteen distinct village centers connected by the rapid Green Line D, Wegmans & Trader Joe's, and serene lakefront swimming.",
      market: {
        name: "Newton Farmers Markets (Cold Spring Park & Newton North)",
        schedule: "Tue · 1:30–6pm (Cold Spring) & Sat · 9:30am–12:30pm (Elm St)",
        note: "Twice-weekly farm markets across Newton's village greens.",
        url: "https://www.newtonma.gov/government/parks-recreation-culture/cultural-development/farmers-markets",
      },
      rail: {
        station: "Newtonville, West Newton & Auburndale + Green Line D",
        lines: "Framingham/Worcester Commuter Rail + Green Line D Subway",
        access: "~4 min walk in village centers",
        url: "https://www.mbta.com/stops/place-newto",
      },
      communityName: "Trio Newtonville & Hancock Estates",
      communityStyle: "Modern Village-Center Apartments & Garden Homes",
      venues: [
        {
          name: "Showcase SuperLux Chestnut Hill",
          category: "cinema",
          proximity: "~6m ride",
          highlight: "Luxury dine-in cinema & cocktail lounge at The Street Chestnut Hill.",
          url: "https://www.showcasecinemas.com/",
        },
        {
          name: "West Newton Cinema",
          category: "cinema",
          proximity: "~4m walk (W. Newton)",
          highlight: "Beloved 1937 community-owned independent arthouse movie theater.",
          url: "https://www.westnewtoncinema.com/",
        },
        {
          name: "Jackson Homestead & Museum",
          category: "museum",
          proximity: "~6m walk",
          highlight: "1809 Federalist farmhouse & Underground Railroad stop.",
          url: "https://www.newtonma.gov/government/historic-newton",
        },
      ],
    },
  };

  const match = perAreaOverrides[id];
  if (match) {
    return {
      persona: match.persona,
      editorialHeadline: match.headline,
      communities: [
        {
          name: match.communityName,
          style: match.communityStyle,
          note: "Browse live neighborhood listings and verified building availability.",
          url: mapsQueryUrl(`${match.communityName} ${neighborhoodName} MA`),
        },
      ],
      farmersMarket: match.market,
      commuterRail: match.rail,
      venues: match.venues,
    };
  }

  return {
    persona: "Classic Greater Boston Residential Character",
    editorialHeadline: `${neighborhoodName} pairs neighborhood cafés, local parks, and direct MBTA connectivity into downtown Boston.`,
    communities: [
      {
        name: `${neighborhoodName} Residential Flats`,
        style: "Local Apartments & Condos",
        note: "Explore available apartments and managed communities.",
        url: mapsQueryUrl(`${neighborhoodName} Boston apartments`),
      },
    ],
    farmersMarket: {
      name: "Boston Public Market & Regional Farmers Markets",
      schedule: "Fri & Sat · Seasonal & Year-Round",
      note: "Fresh Massachusetts farm produce & local artisan bakers.",
      url: "https://www.massfarmersmarkets.org/",
    },
    commuterRail: {
      station: "MBTA Commuter Rail Network",
      lines: "North & South Station Regional Rail Connections",
      access: "Via MBTA Subway / Bus",
      url: "https://www.mbta.com/schedules/commuter-rail",
    },
    venues: [
      {
        name: "Museum of Fine Arts Boston",
        category: "museum",
        proximity: "Via MBTA",
        highlight: "One of the most comprehensive art museums in the world.",
        url: "https://www.mfa.org/",
      },
    ],
  };
}

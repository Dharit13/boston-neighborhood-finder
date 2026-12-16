export type BostonTour = {
  id: string;
  name: string;
  area: string;
  verdict: "Worth it" | "Depends" | "Skip it";
  duration: string;
  price: string;
  worthIt: string;
  skipIf: string;
  url: string;
  alternative?: { label: string; url: string };
  season?: string;
};

// Operator rates and routes checked December 15, 2026. Verdicts are editorial.
// Local perspective: https://www.boston.com/community/readers-say/best-tips-visiting-boston-first-time/
const freedomAudio = "https://www.nps.gov/thingstodo/walk-the-freedom-trail.htm";
const riverCruise = "https://charlesriverboat.com/tours/charles-river-tours/";

export const tours: BostonTour[] = [
  {
    id: "duck-tours",
    name: "Boston Duck Tours",
    area: "Downtown & the Charles",
    verdict: "Depends",
    duration: "80 min",
    price: "$57 adult + fees in 2026",
    worthIt: "Hosting first-time visitors? The best part is watching the same vehicle roll off the street and splash into the Charles.",
    skipIf: "You want a boat ride. Only about 20 minutes are on the river, and there are no sightseeing stops.",
    season: "Closed for winter. Check the spring schedule before booking.",
    url: "https://bostonducktours.com/on-sale/individual-rates/",
    alternative: { label: "Spend 70 minutes on the river", url: riverCruise },
  },
  {
    id: "wang-theatre",
    name: "Wang Theatre Behind the Scenes",
    area: "Theatre District",
    verdict: "Worth it",
    duration: "80–100 min",
    price: "$25 adult · BPL pass available",
    worthIt: "See backstage and the Folk Americana Roots Hall of Fame. An active physical BPL card can get you a code for up to four free tour tickets.",
    skipIf: "You’ve already booked the exhibit visit. The two experiences overlap, so pick one.",
    season: "Reservations required. Show dates affect access, and library passes are limited.",
    url: "https://www.bochcenter.org/events/theatre-tours",
    alternative: { label: "Check free BPL tour passes", url: "https://bpl.libcal.com/passes/572fd99e65a3" },
  },
  {
    id: "freedom-trail-audio",
    name: "Freedom Trail audio walk",
    area: "Boston Common to Charlestown",
    verdict: "Worth it",
    duration: "2+ hours",
    price: "Free audio · Some sites charge",
    worthIt: "Follow the red path at your own pace. Pause the National Park Service audio in the North End for lunch, then carry on to Charlestown.",
    skipIf: "You only have an hour. Pick a few downtown stops and save the rest of the 2.5 miles for another day.",
    url: freedomAudio,
    alternative: { label: "See the official trail map", url: "https://www.thefreedomtrail.org/visit/maps" },
  },
  {
    id: "historic-harbor",
    name: "Historic Boston Harbor Cruise",
    area: "Long Wharf",
    verdict: "Depends",
    duration: "60 min",
    price: "From $48 including fees",
    worthIt: "Book it for the maritime stories. You’ll see the USS Constitution and Bunker Hill Monument from the water.",
    skipIf: "You just want the skyline. Take the MBTA ferry from Long Wharf to the Charlestown Navy Yard and walk back.",
    season: "Sailings vary by date. Check the departure calendar.",
    url: "https://citycruises.com/tickets/boston/historic-boston-harbor-cruise",
    alternative: { label: "Check the Charlestown ferry", url: "https://www.mbta.com/schedules/Boat-F4/timetable" },
  },
  {
    id: "black-heritage-trail",
    name: "Black Heritage Trail",
    area: "Beacon Hill",
    verdict: "Worth it",
    duration: "60–90 min",
    price: "Free walk · Museum admission extra",
    worthIt: "Start at the 54th Regiment Memorial. Ten stops trace how Black Bostonians organized for abolition and equal access to schools.",
    skipIf: "You’re hoping to tour the houses. Several are private homes, and the route includes steep brick sidewalks.",
    url: "https://www.nps.gov/thingstodo/explore-the-black-heritage-trail.htm",
  },
  {
    id: "old-town-trolley",
    name: "Old Town Trolley day pass",
    area: "Across Boston",
    verdict: "Skip it",
    duration: "90–105 min without stops",
    price: "From $46.75",
    worthIt: "The exception is a group that wants to limit walking. A seat and live narration between stops can make a long day easier.",
    skipIf: "You’re staying between Boston Common and Faneuil Hall. Much of that stretch is walkable, and trolleys can be 20–30 minutes apart.",
    url: "https://www.trolleytours.com/boston/hop-on-hop-off",
    alternative: { label: "Walk with free NPS audio", url: freedomAudio },
  },
  {
    id: "central-library",
    name: "Boston Public Library audio tour",
    area: "Copley Square",
    verdict: "Worth it",
    duration: "30 min",
    price: "Free",
    worthIt: "Save this for a rainy half hour in Back Bay. Put in headphones and follow the art and architecture guide through the historic McKim Building.",
    skipIf: "You want to ask questions as you go. The library also runs weekly guided tours with advance registration.",
    url: "https://www.bpl.org/tours/",
  },
  {
    id: "walk-into-history",
    name: "Walk Into History",
    area: "Boston Common to Faneuil Hall",
    verdict: "Depends",
    duration: "90 min",
    price: "$17 adult",
    worthIt: "A guide puts the Revolution in context over a single mile. It’s a good fit for a short visit with time for questions.",
    skipIf: "You expect all 16 Freedom Trail sites. This walk covers 11 and ends before the North End and Charlestown.",
    url: "https://www.thefreedomtrail.org/tours/walk-history",
    alternative: { label: "Walk the full route for free", url: freedomAudio },
  },
  {
    id: "charles-river",
    name: "Charles River sightseeing cruise",
    area: "CambridgeSide",
    verdict: "Worth it",
    duration: "70 min",
    price: "$30 adult + 5% in 2026",
    worthIt: "Start at Lechmere Canal for a river view of the Esplanade, the Back Bay skyline and the MIT and Harvard campuses.",
    skipIf: "You came for the harbor islands or the USS Constitution. Choose a harbor departure instead.",
    season: "The 2026 season has ended. Check for new dates before heading to Cambridge.",
    url: riverCruise,
  },
];

export type Museum = {
  id: string;
  name: string;
  area: string;
  highlight: string;
  url: string;
  offers: {
    kind: "Free" | "Discount";
    label: string;
    detail: string;
    url: string;
    bpl?: boolean;
  }[];
};

// Checked against the BPL guide, its individual booking calendars and venue
// admission pages on December 15, 2026. Only the calendars show availability.
// https://www.bpl.org/museum-passes/
// https://www.bpl.org/faq/museum-passes/
export const libraryPasses = {
  url: "https://bpl.libcal.com/passes",
  steps: [
    "Use an active physical Boston Public Library card. If you have an eCard, upgrade at a branch with photo ID and proof of Massachusetts residency.",
    "Choose a museum and date on the BPL calendar. You can book one pass per day and one per museum every 30 days.",
    "Check your email for a digital pass or branch pickup instructions. If the museum requires timed tickets, book those separately for the same date.",
  ],
};

export const museums: Museum[] = [
  {
    id: "aquarium",
    name: "New England Aquarium",
    area: "Central Wharf",
    highlight: "Follow the spiral around the Giant Ocean Tank. A different slice of the reef comes into view on every floor.",
    url: "https://www.neaq.org/visit/",
    offers: [
      {
        kind: "Free", label: "BPL coupon for up to 4", bpl: true,
        detail: "Reserve the BPL coupon first, then book a time for the same day. Show the original coupon at Will Call. Screenshots aren’t accepted.",
        url: "https://bpl.libcal.com/passes/5478304b3d42",
      },
    ],
  },
  {
    id: "gardner",
    name: "Isabella Stewart Gardner Museum",
    area: "Fenway",
    highlight: "See the courtyard from upstairs, then look for the empty frames in the Dutch Room left by the 1990 art theft.",
    url: "https://www.gardnermuseum.org/visit",
    offers: [
      {
        kind: "Free", label: "Thursday nights · 5–9 PM",
        detail: "Open to everyone on scheduled Thursdays. Timed tickets go online the Tuesday before at 10 AM. Walk-ins aren’t guaranteed.",
        url: "https://www.gardnermuseum.org/experience/thursday-nights",
      },
      {
        kind: "Discount", label: "BPL · $5 per adult", bpl: true,
        detail: "Reserve through a participating branch. Use the emailed code to book up to 4 adults in advance. Reserve free tickets for anyone under 18.",
        url: "https://bpl.libcal.com/passes/3f1a0abfb37f",
      },
    ],
  },
  {
    id: "mfa",
    name: "Museum of Fine Arts, Boston",
    area: "Fenway",
    highlight: "Pick one wing for a first visit. Start downstairs in Art of the Americas and work forward through the centuries.",
    url: "https://www.mfa.org/visit",
    offers: [
      {
        kind: "Discount", label: "BPL · $15 per adult", bpl: true,
        detail: "Use the library promo code for up to 2 adults. Check the terms for youth tickets and special exhibitions before booking.",
        url: "https://bpl.libcal.com/passes/ced5467b5fe7",
      },
      {
        kind: "Free", label: "First full weekend · Bank of America",
        detail: "Show your Bank of America card at a ticket desk on Saturday or Sunday for one free admission. Guests need their own tickets.",
        url: "https://www.mfa.org/visit/free-and-discounted-admission",
      },
    ],
  },
  {
    id: "science",
    name: "Museum of Science",
    area: "Science Park",
    highlight: "Check the Lightning! showtimes as you arrive. The indoor thunderstorm in the Theater of Electricity comes with Exhibit Halls admission.",
    url: "https://www.mos.org/visit",
    offers: [
      {
        kind: "Free", label: "BPL · Exhibit Halls for up to 4", bpl: true,
        detail: "Show the dated QR code from your email at the entrance, on your phone or on paper. Extra attractions may cost more.",
        url: "https://bpl.libcal.com/passes/25815fed11ec",
      },
    ],
  },
  {
    id: "ica",
    name: "Institute of Contemporary Art / Boston",
    area: "Seaport",
    highlight: "Pair a gallery visit with a walk along the Harborwalk. Leave a little daylight for the waterfront.",
    url: "https://www.icaboston.org/visit/",
    offers: [
      {
        kind: "Free", label: "Thursday nights · 5–9 PM",
        detail: "Everyone can visit for free on Thursday evenings with advance tickets. Visitors 18 and under get free admission any open day.",
        url: "https://www.icaboston.org/hours-locations/",
      },
      {
        kind: "Discount", label: "BPL · $10 per person", bpl: true,
        detail: "Central Library and Jamaica Plain offer up to 2 gallery tickets per pass. Check the calendar for valid dates. Films and performances cost extra.",
        url: "https://bpl.libcal.com/passes/ca412b08c3fc",
      },
    ],
  },
  {
    id: "harvard-art",
    name: "Harvard Art Museums",
    area: "Harvard Square · Cambridge",
    highlight: "Start in Calderwood Courtyard and let the first gallery that catches your eye decide the rest of the visit.",
    url: "https://harvardartmuseums.org/visit",
    offers: [
      {
        kind: "Free", label: "Everyone · Tuesday–Sunday",
        detail: "Walk in during regular museum hours. You don’t need a library pass, a student ID or a Massachusetts address.",
        url: "https://www.harvard.edu/campus/museums/",
      },
    ],
  },
  {
    id: "harvard-natural-history",
    name: "Harvard Museum of Natural History",
    area: "Cambridge",
    highlight: "Get close to the Glass Flowers, right down to the veins in the leaves. The same ticket gets you into the adjoining Peabody Museum.",
    url: "https://www.hmnh.harvard.edu/plan-your-visit",
    offers: [
      {
        kind: "Free", label: "Massachusetts resident hours",
        detail: "Bring proof of residency on Sundays from 9 AM to noon or Wednesdays from 3 to 5 PM. Check holiday closures first.",
        url: "https://www.hmnh.harvard.edu/plan-your-visit",
      },
      {
        kind: "Free", label: "BPL pass for up to 4", bpl: true,
        detail: "Book Harvard Museums of Science and Culture. Pick up the paper pass at your selected branch and bring it to the admissions desk.",
        url: "https://bpl.libcal.com/passes/92c222667367",
      },
    ],
  },
  {
    id: "childrens",
    name: "Boston Children’s Museum",
    area: "Fort Point",
    highlight: "Let the kids plot a route up the New Balance Foundation Climb, then head for the bubble stations.",
    url: "https://bostonchildrensmuseum.org/visit/",
    offers: [
      {
        kind: "Discount", label: "BPL · $12 per visitor", bpl: true,
        detail: "Book the library e-coupon for up to 4 people, then choose Half Price Library Tickets for that date. Show the coupon on arrival. Babies under 1 enter free.",
        url: "https://bpl.libcal.com/passes/247124590599",
      },
    ],
  },
  {
    id: "revolutionary-spaces",
    name: "Revolutionary Spaces",
    area: "Downtown Boston",
    highlight: "Step inside two Freedom Trail stops on the same pass. Start at the Old State House, then walk down Washington Street to Old South Meeting House.",
    url: "https://revolutionaryspaces.org/visit/",
    offers: [
      {
        kind: "Free", label: "BPL · 2 adults and 2 children", bpl: true,
        detail: "Pick up the paper pass at Central Library or Jamaica Plain. For a Sunday visit, collect it on Saturday. Bring the pass to both sites.",
        url: "https://bpl.libcal.com/passes/a86b0e178ad8",
      },
    ],
  },
  {
    id: "north-end",
    name: "North End Historical Museum",
    area: "North End",
    highlight: "Pause on the Freedom Trail at 3 Prince Street. A single gallery tells the stories of the different communities that made the North End home.",
    url: "https://www.northendboston.org/home",
    offers: [
      {
        kind: "Free", label: "Children 12 and under",
        detail: "Buy tickets at the front desk. Adults pay $10 and teens 13–18 pay $5. The museum closes on Mondays.",
        url: "https://www.northendboston.org/plan-your-visit",
      },
    ],
  },
  {
    id: "constitution",
    name: "USS Constitution Museum",
    area: "Charlestown Navy Yard",
    highlight: "Try balancing aloft in the All Hands on Deck exhibit. Check the ship’s separate visiting hours if you want to board Old Ironsides too.",
    url: "https://ussconstitutionmuseum.org/visit/",
    offers: [
      {
        kind: "Free", label: "BPL museum pass", bpl: true,
        detail: "The booking calendar lists up to 5 guests. Check the limit on your issued pass and show a digital or printed copy at the museum desk.",
        url: "https://bpl.libcal.com/passes/f3fe5e025455",
      },
    ],
  },
];

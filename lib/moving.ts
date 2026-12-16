export const movingPhases = [
  { id: "before-signing", name: "Before you sign" },
  { id: "before-moving", name: "Before the move" },
  { id: "move-in", name: "Move-in day" },
  { id: "settling-in", name: "Settling in" },
] as const;

export type MovingTask = {
  id: string;
  phase: (typeof movingPhases)[number]["name"];
  title: string;
  detail: string;
  url: string;
  source: string;
  cityOnly?: boolean;
};

export const movingTasks: MovingTask[] = [
  {
    id: "test-commute", phase: "Before you sign", title: "Try your door-to-door commute",
    detail: "Check the trip from the front door at your usual departure time. Look up the last bus or train home, especially if you work late.",
    url: "https://www.mbta.com/trip-planner", source: "MBTA trip planner",
  },
  {
    id: "rental-costs", phase: "Before you sign", title: "Add up the move-in costs",
    detail: "Ask for a written breakdown of first and last month’s rent, the security deposit and any lock or key costs. In Massachusetts, a security deposit can’t exceed one month’s rent.",
    url: "https://www.mass.gov/info-details/security-deposits-and-last-months-rent", source: "Massachusetts deposit rules",
  },
  {
    id: "broker-fees", phase: "Before you sign", title: "Find out who hired the broker",
    detail: "A Massachusetts landlord can’t make you pay for the broker they hired. If you hire your own broker, agree on the fee in writing before you start looking.",
    url: "https://www.mass.gov/info-details/frequently-asked-questions-about-residential-rental-brokers-fees", source: "State broker fee FAQ",
  },
  {
    id: "moving-truck-permit", phase: "Before the move", title: "Reserve space for the moving truck",
    detail: "Need curb space? Boston accepts online applications when your move is 15 days to 8 weeks away. In person, the window is 3 days to 8 weeks.",
    url: "https://www.boston.gov/departments/parking-clerk/reserve-parking-spot-your-moving-truck", source: "Apply for a truck permit", cityOnly: true,
  },
  {
    id: "movers", phase: "Before the move", title: "Book movers and arrange building access",
    detail: "Confirm the key handoff, reserve the freight elevator and measure tight turns in the stairwell. For a move within Massachusetts, check the mover against the state’s list.",
    url: "https://www.mass.gov/info-details/moving-companies-regulated-by-the-department-of-public-utilities-dpu", source: "Licensed Massachusetts movers",
  },
  {
    id: "utilities", phase: "Before the move", title: "Set up utilities",
    detail: "Check which bills the lease covers, including heat and hot water. Find the gas and electric companies for your address, schedule service and book internet installation.",
    url: "https://www.mass.gov/info-details/find-my-electric-gas-and-water-company", source: "Find utility providers",
  },
  {
    id: "mail", phase: "Before the move", title: "Forward your mail",
    detail: "Allow at least 7–10 business days after USPS approves the change. Tell your bank, employer, insurers and other senders about your new address separately.",
    url: "https://www.usps.com/manage/forward.htm", source: "USPS change of address",
  },
  {
    id: "permit-signs", phase: "Before the move", title: "Post your moving permit signs",
    detail: "Post the signs at least 48 hours before the permit starts. Follow the city’s instructions for putting flyers on nearby cars, which differ for metered spaces.",
    url: "https://www.boston.gov/how-reserve-parking-spot-your-moving-truck", source: "Sign and flyer instructions", cityOnly: true,
  },
  {
    id: "storrow-drive", phase: "Move-in day", title: "Keep the truck off Storrow Drive",
    detail: "Plan a truck route before leaving. Low bridges also line Soldiers Field Road and Memorial Drive. Share the route with anyone helping you move.",
    url: "https://www.mass.gov/news/dcr-warns-drivers-about-storrowing-ahead-of-greater-boston-move-in-day", source: "State bridge clearance advisory",
  },
  {
    id: "apartment-condition", phase: "Move-in day", title: "Photograph the apartment before unpacking",
    detail: "Check the landlord’s statement of condition against your photos. If you paid a security deposit and disagree, return corrections within 15 days of receiving the list or moving in, whichever comes later.",
    url: "https://www.mass.gov/info-details/mandatory-statement-of-condition", source: "State inspection checklist rules",
  },
  {
    id: "driver-license", phase: "Move-in day", title: "Transfer an out-of-state driver’s license",
    detail: "If you’re becoming a Massachusetts resident with a license from another state, check the documents you’ll need and arrange your RMV visit in advance.",
    url: "https://www.mass.gov/how-to/transfer-your-real-or-standard-out-of-state-drivers-or-motorcycle-license-to-massachusetts", source: "RMV license transfer",
  },
  {
    id: "vehicle-registration", phase: "Move-in day", title: "Register your out-of-state car",
    detail: "Contact your insurer ahead of time. Massachusetts requires vehicle registration as soon as you become a resident, with no grace period.",
    url: "https://www.mass.gov/how-to/transfer-your-registration-and-title-from-out-of-state", source: "RMV registration and title",
  },
  {
    id: "resident-parking", phase: "Settling in", title: "Check resident parking signs",
    detail: "If your street requires a permit, gather proof of residency and make sure your registration shows your new Boston address as the car’s principal garaging address.",
    url: "https://www.boston.gov/departments/parking-clerk/how-get-resident-parking-permit", source: "Resident parking permit", cityOnly: true,
  },
  {
    id: "trash-day", phase: "Settling in", title: "Find your trash and recycling day",
    detail: "Look up your street address before setting out boxes. Ask your building manager about private collection if your address isn’t on the city schedule.",
    url: "https://www.boston.gov/trash-and-recycling/find-your-pickup-day", source: "Boston collection calendar", cityOnly: true,
  },
  {
    id: "voter-registration", phase: "Settling in", title: "Update your voter registration",
    detail: "If you’re eligible to vote, register at your new address and check the deadline for the next election.",
    url: "https://www.sec.state.ma.us/divisions/elections/voter-resources/registering-to-vote.htm", source: "Massachusetts voter registration",
  },
  {
    id: "library-card", phase: "Settling in", title: "Get a library card",
    detail: "Massachusetts residents can join the Boston Public Library. Bring photo ID and proof of residency to a branch, or check your eligibility for an online eCard.",
    url: "https://www.bpl.org/get-a-library-card/", source: "Boston Public Library cards",
  },
];

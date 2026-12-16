import type snapshot from "./citySeries.json";

type Slug = keyof typeof snapshot.series;
export const topics: { id: Slug; title: string; metric: string; note: string }[] = [
  {
    id: "311", title: "311 requests", metric: "service requests",
    note: "Sanitation and parking accounted for 59% of requests in 2025. Boston introduced a second reporting system in October. This series uses the original system to avoid counting requests twice, so the drop may reflect the switch.",
  },
  {
    id: "vision-zero", title: "Street safety", metric: "reported crashes",
    note: "Boston recorded 14 traffic deaths in 2025, including 11 pedestrians. Vision Zero tracks fatalities separately from the crash records shown here.",
  },
  {
    id: "food-safety", title: "Food safety", metric: "food inspections",
    note: "In 2025, 40.3% of inspections failed. A restaurant can be inspected more than once. Multiple violations during a single visit count as one inspection.",
  },
  {
    id: "building-permits", title: "Building permits", metric: "permits issued",
    note: "The work declared on permits issued in 2025 totaled $12.46 billion. One project can have several permits. Zoning appeals are counted separately.",
  },
  {
    id: "public-works", title: "Public works", metric: "code enforcement tickets",
    note: "About four in five tickets in 2025 concerned trash storage. The city can cite more than one violation on a ticket. These figures exclude voids and duplicates.",
  },
  {
    id: "earnings", title: "City payroll", metric: "in nominal pay",
    note: "The city paid 25,397 people in 2025. The annual total uses the dollars paid that year. The adjusted series uses 2024 dollars. Retroactive contract payments raised the 2024 total.",
  },
  {
    id: "fire", title: "Fire department", metric: "fire department responses",
    note: "Only 3,716 of the department’s 60,096 responses in 2024 were fires. The annual series stops there because the 2025 file was incomplete.",
  },
  {
    id: "crime", title: "Police reports", metric: "incident reports",
    note: "The department changed reporting fields after 2018. Counts describe recorded incidents and cannot tell you how many people were affected or your individual risk.",
  },
];

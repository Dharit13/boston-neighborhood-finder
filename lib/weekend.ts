import { bostonDate } from "./sceneDates";

export const subwayFare = 2.40;
export type Budget = "low" | "regular";
export type Pace = "easy" | "full";

export type WeekendStop = {
  name: string;
  address: string;
  url: string;
  action: string;
  time: string;
  walk: number;
  note: string;
  price: number;
  budget?: Budget;
};

export type WeekendRoute = {
  id: string;
  area: string;
  theme: string;
  station: string;
  line: string;
  exit: string;
  photo: {
    src: string;
    alt: string;
    author: string;
    source: string;
    license: string;
    licenseUrl: string;
  };
  // A shorter route normally ends early. For walks ending in a meal or show,
  // omit stop two and use the direct walk to stop three instead.
  directWalk?: number;
  stops: WeekendStop[];
};

function shift(date: string, days: number) {
  const day = new Date(date);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}

export function weekendDates(now = new Date()) {
  const today = bostonDate(now);
  const hour = Number(new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York", hour: "numeric", hourCycle: "h23",
  }).format(now));
  const untilSaturday = 6 - new Date(today).getUTCDay();
  // All routes begin by 10:30. Offer the next full weekend once the morning is underway.
  const first = untilSaturday === 0 && hour >= 10 ? 7 : untilSaturday;
  return Array.from({ length: 4 }, (_, i) => shift(today, first + 7 * i));
}

export function weekendLabel(date: string) {
  const format = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" });
  // Browsers and Node use different spaces on either side of a range separator.
  return format.formatRange(new Date(date), new Date(shift(date, 1))).replace(/\s*–\s*/g, "–");
}

type Options = { date: string; sat: string; sun: string; budget: Budget; pace: Pace };

export function weekendHref(options: Options) {
  return "/weekend?" + new URLSearchParams(options);
}

function dayPlan(route: WeekendRoute, date: string, budget: Budget, pace: Pace) {
  const stops = route.stops.filter(stop => !stop.budget || stop.budget === budget);
  if (pace === "easy") {
    if (route.directWalk) stops.splice(1, 2, { ...stops[2], walk: route.directWalk });
    else stops.pop();
  }
  const addresses = stops.map(stop => stop.address.endsWith(", MA") ? stop.address : stop.address + ", MA");
  const walk = "https://www.google.com/maps/dir/?" + new URLSearchParams({
    api: "1", origin: addresses[0], destination: addresses[addresses.length - 1],
    waypoints: addresses.slice(1, -1).join("|"), travelmode: "walking",
  });
  const cost = stops.reduce((sum, stop) => sum + stop.price, 0) + 2 * subwayFare;
  return { ...route, stops, date, walk, cost };
}

export function createWeekend(routes: WeekendRoute[], query: Pick<URLSearchParams, "get">, firstDate: string) {
  // A previously saved weekend must never silently move to a later date.
  const saved = query.get("date") ?? "";
  const date = /^20\d\d-\d\d-\d\d$/.test(saved) && new Date(saved).getUTCDay() === 6 && shift(saved, 0) === saved
    ? saved : firstDate;
  const saturday = routes.find(route => route.id === query.get("sat")) ?? routes[0];
  const sunday = routes.find(route => route.id === query.get("sun") && route !== saturday)
    ?? (routes[1] === saturday ? routes[0] : routes[1]);
  const budget = query.get("budget") === "low" ? "low" : "regular";
  const pace = query.get("pace") === "easy" ? "easy" : "full";
  const options: Options = { date, sat: saturday.id, sun: sunday.id, budget, pace };
  const days = [dayPlan(saturday, date, budget, pace), dayPlan(sunday, shift(date, 1), budget, pace)];
  return {
    date, options, days, total: days[0].cost + days[1].cost,
    href: weekendHref(options), id: "weekend:" + Object.values(options).join("-"),
  };
}

export type WeekendDay = ReturnType<typeof dayPlan>;

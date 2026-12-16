import { getCityHallEvents } from "@/lib/cityHallEvents";
import { bostonDate, formatDay } from "@/lib/sceneDates";

export async function GET() {
  const events = await getCityHallEvents(bostonDate());
  return Response.json(events.map(e => ({
    id: "where:" + [e.name, e.date, e.url, e.time].join("|"),
    title: e.name, category: "Events", href: e.url,
    detail: [formatDay(e.date), e.time, e.venue].filter(Boolean).join(" · "), keywords: "City Hall",
  })), { headers: { "Cache-Control": "public, max-age=300" } });
}

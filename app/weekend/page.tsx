import type { Metadata } from "next";
import { connection } from "next/server";
import WeekendPlanner from "@/components/weekend/WeekendPlanner";
import { bostonDate } from "@/lib/sceneDates";
import { weekendDates } from "@/lib/weekend";
import { weekendRoutes } from "@/lib/weekendRoutes";

export const metadata: Metadata = {
  title: "Plan my weekend in Greater Boston",
  description: "Build a two-day Greater Boston itinerary with walkable stops, subway directions, tickets and a per-person budget.",
};

export default async function WeekendPage() {
  await connection();
  const now = new Date();
  return <WeekendPlanner routes={weekendRoutes} dates={weekendDates(now)} today={bostonDate(now)} />;
}

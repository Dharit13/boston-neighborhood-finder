import type { Metadata } from "next";
import TheScene from "@/components/scene/TheScene";
import { bostonDate } from "@/lib/sceneDates";
import { getLocalSources, sourceUrls } from "@/lib/localSources";
import { getUser } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "The Scene — Boston Events, Local Picks & Vintage Shops",
  description: "Explore Greater Boston events, vintage shops and the Freedom Trail. Browse Boston OGs by pizza, seafood, diners, bakeries, live music, books and records.",
};

export const dynamic = "force-dynamic";

export default async function ScenePage() {
  const today = bostonDate();
  const sources = getLocalSources(today);
  const user = await getUser();
  return <TheScene today={today} explore={user ? "/dashboard" : "/sign-in"} feed={{ sources, links: sourceUrls }} />;
}

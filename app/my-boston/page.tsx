import { connection } from "next/server";
import { bostonCatalog } from "@/lib/bostonCatalog";
import BostonDirectory from "@/components/saved/BostonDirectory";

export const metadata = {
  title: "My Boston — Greater Boston",
  description: "Return to your saved Boston neighborhoods, places, teams and weekend itineraries.",
};

export default async function MyBostonPage() {
  await connection();
  return <BostonDirectory savedOnly catalog={bostonCatalog()}/>;
}

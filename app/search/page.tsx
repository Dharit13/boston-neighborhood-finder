import { bostonCatalog } from "@/lib/bostonCatalog";
import BostonDirectory from "@/components/saved/BostonDirectory";

export const metadata = {
  title: "Search Boston — Greater Boston",
  description: "Search neighborhoods, restaurants, events, schools, care and city services across Greater Boston.",
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; type?: string }> }) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.slice(0, 180) : "";
  const type = typeof params.type === "string" ? params.type : "";
  return <BostonDirectory key={JSON.stringify([query, type])} catalog={bostonCatalog()} initialQuery={query} initialType={type}/>;
}

import fs from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Neighborhood } from "@/lib/types";
import { getNeighborhoodCulture } from "@/lib/neighborhoodCulture";
import NeighborhoodShowcase from "@/components/neighborhood/NeighborhoodShowcase";

async function loadNeighborhoods(): Promise<Neighborhood[]> {
  const filePath = path.join(
    process.cwd(),
    "public",
    "data",
    "neighborhoods.json"
  );
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw) as Neighborhood[];
}

export async function generateStaticParams() {
  const list = await loadNeighborhoods();
  return list.map((n) => ({ id: n.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const list = await loadNeighborhoods();
  const found = list.find((n) => n.id === id);
  if (!found) {
    return { title: "Neighborhood Not Found — Greater Boston" };
  }
  const culture = getNeighborhoodCulture(found.id, found.name);
  return {
    title: `${found.name} — ${culture.persona} | Greater Boston`,
    description: culture.editorialHeadline,
  };
}

export default async function NeighborhoodDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const list = await loadNeighborhoods();
  const idx = list.findIndex((n) => n.id === id);
  if (idx === -1) {
    notFound();
  }

  const current = list[idx];
  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];

  return (
    <NeighborhoodShowcase
      neighborhood={current}
      indexNumber={idx + 1}
      totalCount={list.length}
      prevNeighborhood={prev}
      nextNeighborhood={next}
    />
  );
}

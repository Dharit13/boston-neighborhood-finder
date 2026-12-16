import NeighborhoodGallery from "@/components/gallery/NeighborhoodGallery";
import { galleryCards } from "@/lib/galleryData";
import { getUser } from "@/lib/supabase/server";

export const metadata = { title: "Explore Neighborhoods — Greater Boston" };

export default async function DashboardPage() {
  const user = await getUser();
  return <NeighborhoodGallery cards={galleryCards} email={user?.email} />;
}

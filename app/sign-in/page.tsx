import { notFound } from "next/navigation";
import NeighborhoodGallery from "@/components/gallery/NeighborhoodGallery";
import { galleryCards } from "@/lib/galleryData";
import { mainNavigation, shortcuts } from "@/lib/guideLinks";
import { getTotalUserCount } from "@/lib/userCount";
import UserCount from "./UserCount";

export const dynamic = "force-dynamic";
export const metadata = { title: "Explore Neighborhoods & Sign In — Greater Boston" };

// The auth guard intercepts mistyped paths too. Resolve them before asking
// someone to sign in, while preserving the full return URL for valid guides.
const destinations = new Set([
  "/",
  ...shortcuts.map(link => link.href),
  ...mainNavigation("/dashboard").flatMap(item => "href" in item ? [item.href] : item.links.map(link => link.href)),
  ...galleryCards.map(card => "/neighborhood/" + card.id),
]);

const ERROR_MESSAGES: Record<string, string> = {
  oauth_denied: "Sign-in cancelled.",
  oauth_failed: "Couldn't complete sign-in.",
  missing_code: "Sign-in link was invalid.",
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;
  const destination = typeof next === "string" && next.startsWith("/") ? next : "/dashboard";
  if (!destinations.has(destination.split(/[?#]/)[0])) notFound();
  const message = error && Object.hasOwn(ERROR_MESSAGES, error) ? ERROR_MESSAGES[error] : undefined;
  return (
    <NeighborhoodGallery key={destination} cards={galleryCards} guest={{ next: destination, error: message }}>
      <UserCount count={await getTotalUserCount()} />
    </NeighborhoodGallery>
  );
}

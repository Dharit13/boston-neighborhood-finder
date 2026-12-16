import "server-only";

import neighborhoods from "@/public/data/neighborhoods.json";
import { computeDashboardData, computeMedianRent } from "./dashboardData";
import type { Category, GalleryCard } from "./gallery";
import { neighborhoodStops } from "./neighborhoodTransit";
import { getNeighborhoodCulture } from "./neighborhoodCulture";
import type { Neighborhood } from "./types";

const introductions: Record<string, string> = {
  "back-bay": "Browse the shops on Newbury Street, then slip into the quiet courtyard at Boston Public Library.",
  "beacon-hill": "Gas lamps light the brick sidewalks and cobbled lanes just a short walk from the Esplanade.",
  "south-end": "An afternoon in the SoWa galleries can turn into a long dinner on Tremont Street.",
  "south-boston": "Start with brunch on Broadway, then follow the shoreline past the granite fort on Castle Island.",
  "seaport": "The glass galleries of the Institute of Contemporary Art reach out over the Harborwalk.",
  "east-boston": "From Piers Park, watch the downtown skyline light up across the harbor at dusk.",
  "north-end": "On the narrow streets of Little Italy, there’s still time for a cannoli after a late dinner.",
  "charlestown": "Clapboard houses line the climb from the waterfront toward the Bunker Hill Monument.",
  "allston": "Grab a bowl of ramen on Harvard Avenue before catching a band at Brighton Music Hall.",
  "brighton": "End the day with a lap around Chestnut Hill Reservoir as the sun sets over the water.",
  "fenway-kenmore": "On game days, the crowds spill out of Fenway Park and into the restaurants on Boylston Street.",
  "mission-hill": "Tree-lined streets of triple-deckers climb Parker Hill near the hospitals of Longwood.",
  "jamaica-plain": "Sailboats glide across Jamaica Pond, a short ride from the wooded trails of the Arnold Arboretum.",
  "roxbury": "A Gothic Victorian mansion houses the Museum of the National Center of Afro-American Artists.",
  "dorchester-north": "Pick up a bánh mì on Dorchester Avenue and take it down to the water at Savin Hill Cove.",
  "dorchester-south": "Along the Neponset River, bike trails pass the brick mills of the old Baker chocolate factory.",
  "roslindale": "On Saturday mornings, the farmers market draws the neighborhood to Adams Park.",
  "hyde-park": "Paddle the Neponset River by day and catch a musical in Cleary Square after dark.",
  "mattapan": "Vintage orange and cream trolleys follow the bends of the Neponset River toward Ashmont.",
  "west-roxbury": "Leave the cafés of Centre Street for a walk along the river trails in Millennium Park.",
  "cambridge-harvard": "Street performers play outside Harvard Yard, steps from bookshops and the Brattle Theatre.",
  "cambridge-kendall": "From a kayak on the Broad Canal, you can look up at the glass towers beside MIT.",
  "cambridge-central": "Explore the murals in Graffiti Alley before a night of live music at the Middle East.",
  "cambridge-porter": "Inside the Porter Exchange, a cluster of small Japanese counters serves ramen, udon and sushi.",
  "cambridge-inman": "The smell of sourdough fills the bakeries by day, and jazz takes over at the Lilypad by night.",
  "somerville-davis": "Catch a film in 70mm at the Somerville Theatre, a movie palace that opened in 1914.",
  "somerville-union": "At Bow Market, independent shops and food stalls open onto a shared courtyard.",
  "somerville-assembly": "The Mystic River boardwalk runs just behind the shops and restaurants of Assembly Row.",
  "somerville-east": "Brazilian and Salvadoran bakeries share Broadway with longtime local businesses.",
  "brookline": "Green Line trolleys roll down Beacon Street past the Art Deco marquee at Coolidge Corner.",
  "everett": "Spend an afternoon in the waterfront gardens or try a local brew in the Fermentation District.",
  "malden": "Linger over hot pot with friends on Pleasant Street, then head out for bubble tea.",
  "medford": "Beyond the hillside cafés near Tufts, miles of wooded trails wind through the Middlesex Fells.",
  "chelsea": "On summer evenings, the Apollinaire Theatre Company puts on free plays in PORT Park.",
  "revere": "The Blue Line brings you to three miles of sandy Atlantic shoreline at Revere Beach.",
  "quincy": "Stop for pastries on Hancock Street or settle in for dinner on the Marina Bay boardwalk.",
  "milton": "A climb through the woods of the Blue Hills rewards hikers with a view of the Boston skyline.",
  "watertown": "Browse the spice markets on Mount Auburn Street or ride the Charles River path into Cambridge.",
  "waltham": "A day on the Charles might mean kayaking past old mills and heading to Moody Street for dinner.",
  "newton": "Spend a morning exploring one of Newton’s 13 villages, then cool off with a swim in Crystal Lake.",
  "financial-district": "Office workers head to High Street Place for lunch, a short walk from the harbor ferries.",
  "west-end": "Head from the running paths along the Charles to a Celtics game at TD Garden.",
  "downtown-crossing": "Wander the shopping streets between Boston Common and the gilded halls of the Opera House.",
  "chinatown-leather-district": "Late-night noodle shops sit a few blocks from the converted warehouses near South Station.",
};

const featured = [
  "beacon-hill", "back-bay", "north-end", "cambridge-harvard", "seaport",
  "jamaica-plain", "south-end", "fenway-kenmore", "cambridge-kendall",
  "east-boston", "charlestown", "milton", "west-end", "brookline", "chinatown-leather-district",
];
const rank = new Map(featured.map((id, index) => [id, index]));
const areas = neighborhoods as Neighborhood[];
const { bestValue, commuteFriendly, lifestyleClusters } = computeDashboardData(areas);

function toCard(n: Neighborhood): GalleryCard {
  const { id, name, region, description, walkScore, transitScore, safety } = n;
  const { nightlifeVsQuiet } = n.lifestyleProfile;
  const categories: Category[] = ["all"];
  if (bestValue.some((entry) => entry.name === name)) categories.push("value");
  if (transitScore >= 85 || commuteFriendly.some((entry) => entry.name === name)) {
    categories.push("transit");
  }
  if (nightlifeVsQuiet <= 2 || lifestyleClusters.nightlife.includes(name)) categories.push("nightlife");
  if (nightlifeVsQuiet >= 4 || lifestyleClusters.quiet.includes(name)) categories.push("quiet");
  if (walkScore >= 88 || lifestyleClusters.urban.includes(name)) categories.push("urban");
  if (safety >= 80) categories.push("safest");

  return {
    id, name, region, description, walkScore, transitScore, safety, categories,
    intro: introductions[id],
    persona: getNeighborhoodCulture(id, name).persona,
    rent: computeMedianRent(n),
    lines: n.mbtaLines,
    stops: neighborhoodStops(n),
    busRoutes: n.busRoutes.filter(route => !route.startsWith("SL")),
  };
}

export const galleryCards: GalleryCard[] = areas.map(toCard).sort(
  (a, b) => (rank.get(a.id) ?? featured.length) - (rank.get(b.id) ?? featured.length)
);

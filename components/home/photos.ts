import neighborhoods from "@/components/gallery/photos.json";
import guide from "@/components/guide/photos.json";
import { placePhotos } from "@/components/where/photos";

// These wide city views use landmark filenames. Map them to local guide IDs.
const landmarks: Partial<Record<keyof typeof neighborhoods, string>> = {
  "back-bay-skyline": "back-bay",
  "charles-river": "back-bay",
  "commonwealth-avenue": "back-bay",
  "zakim-bridge": "charlestown",
};
function street(id: keyof typeof neighborhoods) {
  const area = landmarks[id] ?? id;
  const folder = landmarks[id] ? "boston" : "neighborhoods";
  return { src: `/images/${folder}/${id}.jpg`, label: neighborhoods[id].place,
    href: "/neighborhood/" + area, credit: neighborhoods[id] };
}
function visit(id: keyof typeof guide, label: string) {
  const section = id === "duck" ? "tours" : id === "library" ? "passes" : id;
  return { src: "/images/guide/" + guide[id].file, label, href: "/guide#" + section, credit: guide[id] };
}
function out(id: keyof typeof placePhotos, label: string) {
  return { src: `/images/where/${id}.webp`, label, href: "/where-to-go#" + id, credit: placePhotos[id] };
}

// Photographs are shared with the corresponding guides, including their original credits.
export const photos = [
  street("beacon-hill"), visit("aquarium", "New England Aquarium"), street("zakim-bridge"),
  street("jamaica-plain"), out("ice-cream", "Ice cream"), street("west-end"), visit("library", "Boston Public Library"),
  street("fenway-kenmore"), out("coffee", "Coffee"), street("seaport"), visit("gardner", "Gardner Museum"),
  street("financial-district"), out("arcades", "Arcades"), street("charles-river"),
  out("bowling", "Bowling"), street("south-end"), out("shopping", "Newbury Street"), street("back-bay"),
  out("nightclubs", "Nightlife"), visit("duck", "Duck Tours"), street("chinatown-leather-district"),
  out("concerts", "Symphony Hall"), street("commonwealth-avenue"), out("run-clubs", "Heartbreak Hill"),
  street("revere"), street("back-bay-skyline"), visit("ica", "ICA Boston"), street("north-end"),
];

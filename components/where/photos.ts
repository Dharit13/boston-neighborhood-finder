import type { WhereCategory } from "@/lib/whereCategories";

const unsplash = { license: "Unsplash License", licenseUrl: "https://unsplash.com/license" };
const byTwo = { license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" };

export const placePhotos: Record<WhereCategory, {
  author: string; source: string; license: string; licenseUrl: string; alt: string; position?: string;
}> = {
  views: {
    author: "Luca Galuzzi (Lucag)", source: "https://commons.wikimedia.org/wiki/File:USA_09562_Boston_Luca_Galuzzi_2007.jpg",
    license: "CC BY-SA 2.5", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/",
    alt: "The Back Bay skyline reflected in the pool at Christian Science Plaza.", position: "50% 54%",
  },
  shopping: {
    author: "Edward Orde", source: "https://commons.wikimedia.org/wiki/File:Open_Newbury_Street_2019.jpg",
    license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    alt: "Shoppers passing storefronts and pop-up tents at Open Newbury Street in Back Bay.", position: "50% 51%",
  },
  "run-clubs": {
    author: "Rob Larsen", source: "https://commons.wikimedia.org/wiki/File:Cresting_heartbreak_(13963894354).jpg", ...byTwo,
    alt: "Boston Marathon runners crest Heartbreak Hill as spectators line the road in Newton.", position: "50% 79%",
  },
  "city-hall": {
    author: "Seasider53", source: "https://commons.wikimedia.org/wiki/File:Boston_City_Hall_2025.jpg",
    license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    alt: "The concrete façade of Boston City Hall above the broad brick plaza.", position: "50% 39%",
  },
  coffee: {
    ...unsplash, author: "Fahmi Fakhrudin", source: "https://unsplash.com/photos/person-making-latte-art-nzyzAUsbV0M",
    alt: "A barista pours steamed milk into a white coffee cup.",
  },
  restaurants: {
    ...unsplash, author: "Jay Wennington", source: "https://unsplash.com/photos/dish-on-white-ceramic-plate-N_Y88TWmGwA",
    alt: "A plated dinner arrives at a candlelit restaurant table.",
  },
  steakhouses: {
    ...unsplash, author: "Emerson Vieira", source: "https://unsplash.com/photos/cooked-sliced-meat-cpkPJ-U9eUM",
    alt: "Slices of pink-centered steak on a dark wooden board.",
  },
  "ice-cream": {
    ...unsplash, author: "Lama Roscu", source: "https://unsplash.com/photos/variety-of-ice-creams-Wpg3Qm0zaGk",
    alt: "Open tubs of colorful ice cream with serving scoops.",
  },
  nightclubs: {
    ...unsplash, author: "foto DIAL", source: "https://unsplash.com/photos/crowd-of-people-in-nightclub-tMhhR1ABcu4",
    alt: "Blue and green light trails over a crowded dance floor.",
  },
  concerts: {
    author: "ArnoldReinhold", source: "https://commons.wikimedia.org/wiki/File:Symphony_Hall_Boston_interior.agr.jpg",
    license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    alt: "The illuminated stage and balconies of Boston’s Symphony Hall seen from the audience.", position: "50% 77%",
  },
  bowling: {
    ...unsplash, author: "Ian Edokov", source: "https://unsplash.com/photos/colorful-bowling-balls-on-a-rack-at-a-bowling-alley-rXzzWuqV_B4",
    alt: "Red, yellow and green bowling balls lined up beside the lanes.",
  },
  arcades: {
    ...unsplash, author: "Roger Ce", source: "https://unsplash.com/photos/a-neon-sign-that-says-game-over-in-front-of-a-row-of-arcade-machines-pVy3WOXa9Cw",
    alt: "Arcade cabinets under a red neon Game Over sign.", position: "50% 17%",
  },
};

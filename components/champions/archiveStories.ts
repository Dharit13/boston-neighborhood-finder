import type { SportName } from "@/lib/localTeams";

type Story = {
  year: number;
  team: string;
  sport: SportName;
  heading: string;
  text: string;
  source: string;
  sourceName: string;
  image: string;
  caption: string;
  credit: string;
  file: string;
  license: "Public domain" | "CC BY-SA 4.0" | "CC BY-SA 2.0" | "CC0";
};

export const stories: Story[] = [
  {
    year: 1874,
    team: "Red Stockings",
    sport: "Baseball",
    heading: "Four pennants in a row",
    text: "The Boston Red Stockings won every National Association pennant from 1872 through 1875. Two years later, the club won its first National League title.",
    source: "https://www.mlb.com/braves/history/story-of-the-braves",
    sourceName: "Braves history",
    image: "red-stockings-1874.jpg",
    caption: "The Boston Red Stockings pose for their 1874 team portrait.",
    credit: "Photographer unknown",
    file: "1874_Boston_Red_Stockings.jpg",
    license: "Public domain",
  },
  {
    year: 1914,
    team: "Braves",
    sport: "Baseball",
    heading: "The Miracle Braves",
    text: "In July, the Boston Braves were last in the National League. By October, they’d beaten the Philadelphia Athletics in the first four-game sweep in World Series history.",
    source: "https://www.mlb.com/news/1914-world-series-recap",
    sourceName: "MLB recap",
    image: "braves-fans-1914.jpg",
    caption: "Boston fans at Shibe Park in Philadelphia for Game 1 of the World Series.",
    credit: "Bain News Service, Library of Congress",
    file: "BostonFansAtPhilly1914Series.jpg",
    license: "Public domain",
  },
  {
    year: 2021,
    team: "Revolution",
    sport: "Soccer",
    heading: "A first for the Revs",
    text: "New England finished the regular season with 73 points, an MLS record at the time. The Revolution lifted their first Supporters’ Shield in front of the home crowd at Gillette Stadium.",
    source: "https://www.revolutionsoccer.net/news/recap-revs-lift-supporters-shield-following-1-0-loss-to-inter-miami-cf",
    sourceName: "Revolution recap",
    image: "revolution-2021.jpg",
    caption: "The Revolution visit the Columbus Crew on July 3, 2021.",
    credit: "Nova Crystallis",
    file: "Lower.com_Field_Interior_July_3_2021.jpg",
    license: "CC BY-SA 4.0",
  },
  {
    year: 2022,
    team: "Pride",
    sport: "Hockey",
    heading: "Back-to-back Isobel Cups",
    text: "Taylor Wenczkowski scored the winning goal in two straight finals. In 2022, the Boston Pride became the only team to win the Isobel Cup in consecutive seasons.",
    source: "https://www.thepwhl.com/en/news/2024/may/13/professional-womens-hockey-league-pwhl-playoff-primer-montral-at-boston",
    sourceName: "PWHL history",
    image: "boston-pride.jpg",
    caption: "Boston Pride goalie Corinne Schroeder faces Minnesota on November 19, 2022.",
    credit: "johnmac612",
    file: "MN_Whitecaps_vs_Boston_Pride_09.jpg",
    license: "CC BY-SA 2.0",
  },
  {
    year: 2024,
    team: "Free Jacks",
    sport: "Rugby",
    heading: "From Quincy to San Diego",
    text: "The New England Free Jacks beat the Seattle Seawolves 20–11 in San Diego. It was the second of three straight Major League Rugby titles for the Quincy club.",
    source: "https://freejacks.com/news/free-jacks-win-2024-mlr-championship-for-second-consecutive-year/",
    sourceName: "Free Jacks recap",
    image: "free-jacks.jpg",
    caption: "A Free Jacks scrum at Veterans Memorial Stadium in Quincy, June 16, 2024.",
    credit: "Rich Mick",
    file: "New_England_free_jacks_game_at_veterans_memorial.jpg",
    license: "CC0",
  },
];

export const program = {
  file: "https://commons.wikimedia.org/wiki/File:1914_Braves.png",
  caption: "Boston’s 1914 World Series program, featuring manager George Stallings.",
};

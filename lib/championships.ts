type Title = [year: number, opponent: string, result: string, note?: string];

export interface Team {
  id: "celtics" | "red-sox" | "patriots" | "bruins";
  name: string;
  shortName: string;
  league: string;
  sport: "Basketball" | "Baseball" | "Football" | "Hockey";
  final: string;
  source: string;
  schedule: string;
  home: string;
  href: string;
  photo: {
    caption: string;
    alt: string;
    file: string;
    credit: string;
    license: "2.0" | "3.0" | "Public domain";
  };
  titles: Title[];
}

const garden = { home: "TD Garden · West End", href: "/neighborhood/west-end" };

// Most recent first. Football uses the NFL season, with the game date in the note.
export const teams: Team[] = [
  {
    id: "celtics", name: "Boston Celtics", shortName: "Celtics", league: "NBA", sport: "Basketball",
    schedule: "https://www.nba.com/celtics/schedule",
    final: "NBA Finals", source: "https://www.nba.com/news/history-nba-champions",
    ...garden,
    photo: {
      caption: "Celtics victory parade, 2008",
      alt: "Paul Pierce waves to Boston fans beside the NBA championship trophy.",
      file: "Paul_Pierce_Boston_Parade.jpg",
      credit: "Harmonfunk", license: "3.0",
    },
    titles: [
      [2024, "Dallas Mavericks", "4–1"],
      [2008, "Los Angeles Lakers", "4–2"],
      [1986, "Houston Rockets", "4–2"],
      [1984, "Los Angeles Lakers", "4–3"],
      [1981, "Houston Rockets", "4–2"],
      [1976, "Phoenix Suns", "4–2"],
      [1974, "Milwaukee Bucks", "4–3"],
      [1969, "Los Angeles Lakers", "4–3"],
      [1968, "Los Angeles Lakers", "4–2"],
      [1966, "Los Angeles Lakers", "4–3", "The eighth consecutive Celtics title."],
      [1965, "Los Angeles Lakers", "4–1"],
      [1964, "San Francisco Warriors", "4–1"],
      [1963, "Los Angeles Lakers", "4–2"],
      [1962, "Los Angeles Lakers", "4–3"],
      [1961, "St. Louis Hawks", "4–1"],
      [1960, "St. Louis Hawks", "4–3"],
      [1959, "Minneapolis Lakers", "4–0"],
      [1957, "St. Louis Hawks", "4–3"],
    ],
  },
  {
    id: "red-sox", name: "Boston Red Sox", shortName: "Red Sox", league: "MLB", sport: "Baseball",
    schedule: "https://www.mlb.com/redsox/schedule",
    final: "World Series", source: "https://www.mlb.com/postseason/history/",
    home: "Fenway Park · Fenway–Kenmore", href: "/neighborhood/fenway-kenmore",
    photo: {
      caption: "Red Sox victory parade, 2013",
      alt: "Jacoby Ellsbury and Dustin Pedroia celebrate the World Series win on a duck boat.",
      file: "IMGP8418_Jacoby_Ellsbury_and_Dustin_Pedroia.jpg",
      credit: "Bob P. B., cropped by UCinternational", license: "2.0",
    },
    titles: [
      [2018, "Los Angeles Dodgers", "4–1"],
      [2013, "St. Louis Cardinals", "4–2"],
      [2007, "Colorado Rockies", "4–0"],
      [2004, "St. Louis Cardinals", "4–0", "Boston’s first World Series title in 86 years."],
      [1918, "Chicago Cubs", "4–2"],
      [1916, "Brooklyn Robins", "4–1"],
      [1915, "Philadelphia Phillies", "4–1"],
      [1912, "New York Giants", "4–3", "One additional game ended in a tie."],
      [1903, "Pittsburgh Pirates", "5–3", "Boston played as the Americans in the first World Series."],
    ],
  },
  {
    id: "patriots", name: "New England Patriots", shortName: "Patriots", league: "NFL", sport: "Football",
    schedule: "https://www.patriots.com/schedule/",
    final: "Super Bowl", source: "https://www.patriots.com/press-room/super-bowls",
    home: "Gillette Stadium · Foxborough", href: "https://www.gillettestadium.com/directions/",
    photo: {
      caption: "Super Bowl LI, 2017",
      alt: "Tom Brady lifts the Lombardi Trophy as confetti falls after Super Bowl LI.",
      file: "Tom_Brady_with_Vince_Lombardi_trophy.jpg",
      credit: "Brian Allen, Voice of America", license: "Public domain",
    },
    titles: [
      [2018, "Los Angeles Rams", "13–3", "Super Bowl LIII · February 3, 2019"],
      [2016, "Atlanta Falcons", "34–28 OT", "Super Bowl LI · February 5, 2017"],
      [2014, "Seattle Seahawks", "28–24", "Super Bowl XLIX · February 1, 2015"],
      [2004, "Philadelphia Eagles", "24–21", "Super Bowl XXXIX · February 6, 2005"],
      [2003, "Carolina Panthers", "32–29", "Super Bowl XXXVIII · February 1, 2004"],
      [2001, "St. Louis Rams", "20–17", "Super Bowl XXXVI · February 3, 2002"],
    ],
  },
  {
    id: "bruins", name: "Boston Bruins", shortName: "Bruins", league: "NHL", sport: "Hockey",
    schedule: "https://www.nhl.com/bruins/schedule",
    final: "Stanley Cup Final", source: "https://www.nhl.com/bruins/team/bruins-history/team-photos",
    ...garden,
    photo: {
      caption: "Bruins victory parade, 2011",
      alt: "The Stanley Cup held aloft at the Bruins’ championship parade.",
      file: "2011_Boston_Bruins_Stanley_Cup_parade_(5846757684).jpg",
      credit: "Sarah Connors", license: "2.0",
    },
    titles: [
      [2011, "Vancouver Canucks", "4–3"],
      [1972, "New York Rangers", "4–2"],
      [1970, "St. Louis Blues", "4–0"],
      [1941, "Detroit Red Wings", "4–0"],
      [1939, "Toronto Maple Leafs", "4–1"],
      [1929, "New York Rangers", "2–0"],
    ],
  },
];

export const titleCount = teams.reduce((sum, team) => sum + team.titles.length, 0);

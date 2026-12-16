import { teams, type Team } from "./championships";

export type SportName = Team["sport"] | "Soccer" | "Rugby" | "Lacrosse" | "Ultimate";

export interface LocalTeam {
  id: string;
  name: string;
  sport: SportName;
  league: string;
  home: string;
  schedule: string;
  women?: boolean;
  linkLabel?: string;
}

// Check season-specific venues against the linked club schedules before each season.
// The lacrosse leagues tour, so a homecoming venue isn't a permanent home field.
export const localTeams: LocalTeam[] = [
  {
    id: "legacy", name: "Boston Legacy FC", sport: "Soccer", league: "NWSL", women: true,
    home: "Centreville Bank Stadium, Pawtucket, RI (2027)",
    schedule: "https://bostonlegacyfc.com/pages/schedule",
  },
  {
    id: "fleet", name: "Boston Fleet", sport: "Hockey", league: "PWHL", women: true,
    home: "Agganis Arena & TD Garden, Boston",
    schedule: "https://www.thepwhl.com/en/teams/boston-fleet/schedule",
  },
  {
    id: "banshees", name: "Boston Banshees", sport: "Rugby", league: "WER", women: true,
    home: "Veterans Memorial Stadium, Quincy",
    schedule: "https://www.womenseliterugby.us/schedule-boston-banshees",
  },
  {
    id: "guard", name: "Boston Guard", sport: "Lacrosse", league: "WLL", women: true,
    home: "Touring league · Boston stop at Harvard Stadium",
    schedule: "https://www.thewll.com/schedule",
  },
  {
    id: "hunters", name: "Boston Hunters", sport: "Baseball", league: "WPBL", women: true,
    home: "Check the team page for game locations",
    schedule: "https://www.womensprobaseballleague.com/teams/boston/", linkLabel: "Team page",
  },
  {
    id: "beantown", name: "Beantown RFC", sport: "Rugby", league: "Club", women: true,
    home: "Greater Boston · Fields vary by match",
    schedule: "https://beantownrugby.com/schedule/",
  },
  {
    id: "brute-squad", name: "Boston Brute Squad", sport: "Ultimate", league: "USA Ultimate", women: true,
    home: "National tournament circuit",
    schedule: "https://usaultimate.org/club/teams/boston-brute-squad/", linkLabel: "Team page",
  },
  {
    id: "revolution", name: "New England Revolution", sport: "Soccer", league: "MLS",
    home: "Gillette Stadium, Foxborough",
    schedule: "https://www.revolutionsoccer.net/schedule/",
  },
  {
    id: "free-jacks", name: "New England Free Jacks", sport: "Rugby", league: "MLR",
    home: "Veterans Memorial Stadium, Quincy",
    schedule: "https://freejacks.com/2027-schedule/",
  },
  {
    id: "cannons", name: "Boston Cannons", sport: "Lacrosse", league: "PLL",
    home: "Touring league · Boston stop at Harvard Stadium",
    schedule: "https://www.premierlacrosseleague.com/schedule?team=CAN&view=list",
  },
  {
    id: "glory", name: "Boston Glory", sport: "Ultimate", league: "UFA",
    home: "Hormel Stadium, Medford",
    schedule: "https://www.watchufa.com/glory/schedule",
  },
  ...teams,
];

import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import ChampionsPage from "@/app/champions/page";
import { teams, titleCount } from "@/lib/championships";
import { otherChampions } from "@/lib/otherChampions";

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));

it("lists every championship of the four featured teams once, separately from other honors", () => {
  expect(titleCount).toBe(39);
  expect(teams.map(team => team.titles.length)).toEqual([18, 9, 6, 6]);
  for (const { titles } of teams) {
    const years = titles.map(([year]) => year);
    expect(years).toEqual([...new Set(years)].sort((a, b) => b - a));
  }
  const archive = otherChampions.flatMap(entry => entry.years.map(year => [entry.team, entry.competition, year].join("/")));
  expect(new Set(archive).size).toBe(archive.length);
  expect(archive).toContain("Boston Braves/World Series/1914");
  expect(archive).toContain("Boston Pride/Isobel Cup/2022");
});

it("switches team, photo, years, result and source together, with wraparound", () => {
  render(<ChampionsPage />);
  expect(screen.getByRole("heading", { name: "City of Champions" })).toBeVisible();
  const years = () => within(screen.getByRole("group", { name: "Championship years" }));
  expect(years().getAllByRole("button")).toHaveLength(18);
  click("1957");
  expect(screen.getByText("vs. St. Louis Hawks")).toBeVisible();
  click("Previous team");
  expect(screen.getByText("vs. Vancouver Canucks")).toBeVisible();
  expect(screen.getByRole("img", { name: /Stanley Cup/ })).toHaveAttribute("src", "/images/champions/bruins.jpg");
  click("Next team");
  expect(screen.getByText("vs. Dallas Mavericks")).toBeVisible();
  click(/Boston Red Sox/);
  expect(years().getAllByRole("button")).toHaveLength(9);
  click("1903");
  expect(screen.getByText("5–3")).toBeVisible();
  expect(screen.getByText("vs. Pittsburgh Pirates")).toBeVisible();
  expect(screen.getByRole("link", { name: /Fenway Park/ })).toHaveAttribute("href", "/neighborhood/fenway-kenmore");
  expect(screen.getByRole("link", { name: "MLB records" })).toHaveAttribute("href", "https://www.mlb.com/postseason/history/1903");
});

it("distinguishes the football season from the Super Bowl date", () => {
  render(<ChampionsPage />);
  click(/New England Patriots/);
  click("2016");
  expect(screen.getByRole("heading", { name: "2016 NFL season" })).toBeVisible();
  expect(screen.getByText("Super Bowl LI · February 5, 2017")).toBeVisible();
  expect(screen.getByText("34–28 OT")).toBeVisible();
});

describe("Cheer for local teams", () => {
  beforeEach(() => localStorage.clear());

  function directory() {
    return within(screen.getByRole("region", { name: "Cheer for local teams" }));
  }

  it("highlights the women’s clubs and links to the official schedules", () => {
    render(<ChampionsPage />);
    expect(screen.getByRole("link", { name: "Cheer for local teams" })).toHaveAttribute("href", "#local-teams");
    const clubs = directory();
    expect(clubs.getAllByRole("listitem")).toHaveLength(7);
    for (const [name, sport, host] of [
      ["Boston Legacy FC", "Soccer", "bostonlegacyfc.com"],
      ["Boston Fleet", "Hockey", "www.thepwhl.com"],
      ["Boston Banshees", "Rugby", "www.womenseliterugby.us"],
      ["Boston Guard", "Lacrosse", "www.thewll.com"],
    ]) {
      const link = clubs.getByRole("link", { name: name + " schedule" });
      expect(link.closest("li")).toHaveTextContent("Women’s " + sport);
      expect(new URL(link.getAttribute("href")!).host).toBe(host);
    }
    click("All teams");
    expect(clubs.getAllByRole("listitem")).toHaveLength(15);
    expect(clubs.getByRole("link", { name: "New England Free Jacks schedule" })).toBeVisible();
    expect(clubs.getByRole("link", { name: "Boston Cannons schedule" })).toBeVisible();
    expect(clubs.queryByText("Boston Renegades")).not.toBeInTheDocument();
  });

  it("retains selected teams between visits and lets people remove the last one", () => {
    const first = render(<ChampionsPage />);
    click("Cheer for Boston Guard");
    click("All teams");
    click("Cheer for Boston Bruins");
    first.unmount();

    render(<ChampionsPage />);
    click(/^My teams/);
    expect(directory().getAllByRole("listitem")).toHaveLength(2);
    expect(directory().getByRole("button", { name: "Cheer for Boston Guard" })).toHaveAttribute("aria-pressed", "true");
    click("Cheer for Boston Guard");
    expect(directory().getByRole("button", { name: "Cheer for Boston Bruins" })).toHaveFocus();
    click("Cheer for Boston Bruins");
    expect(directory().queryByRole("listitem")).not.toBeInTheDocument();
    expect(directory().getByRole("button", { name: "Browse all teams" })).toHaveFocus();
    click("Browse all teams");
    expect(directory().getByRole("button", { name: "All teams" })).toHaveFocus();
    expect(directory().getByRole("button", { name: "Cheer for Boston Guard" })).toHaveAttribute("aria-pressed", "false");
  });
});

describe("More local champions", () => {
  function archive() {
    return within(screen.getByRole("region", { name: "More local champions" }));
  }

  it("pairs each story with its own photograph, source and sport, including wraparound", () => {
    render(<ChampionsPage />);
    const section = archive();
    expect(section.getByRole("heading", { name: "The Miracle Braves" })).toBeVisible();
    expect(section.getByRole("link", { name: /original 1914 World Series program/ })).toHaveAttribute(
      "href", "https://commons.wikimedia.org/wiki/File:1914_Braves.png"
    );
    click("Previous archive story");
    expect(section.getByRole("button", { name: "1874 Red Stockings" })).toHaveAttribute("aria-pressed", "true");
    click("Previous archive story");
    expect(section.getByRole("img", { name: /Free Jacks scrum/ })).toBeVisible();
    click("Next archive story");
    expect(section.getByRole("img", { name: /1874 team portrait/ })).toBeVisible();
    click("2022 Pride");
    expect(section.getByRole("link", { name: "PWHL history" })).toHaveAttribute("href", expect.stringContaining("www.thepwhl.com/"));
    click("Hockey records");
    const link = section.getByRole("link", { name: "Boston Pride · Isobel Cup source" });
    expect(link).toBeVisible();
    expect(link).toHaveTextContent("2016, 2021, 2022");
    expect(link.closest("details")!.querySelector("summary")).toHaveFocus();
  });

  it("keeps every competition, source and year in its sport’s expandable record book", () => {
    render(<ChampionsPage />);
    const book = archive().getByRole("region", { name: "Honors by sport" });
    const sports = book.querySelectorAll("details");
    expect(sports).toHaveLength(new Set(otherChampions.map(item => item.sport)).size);
    sports.forEach(sport => fireEvent.click(sport.querySelector("summary")!));
    const links = within(book).getAllByRole("link");
    expect(links).toHaveLength(otherChampions.length);
    for (const entry of otherChampions) {
      const link = links.find(a => a.getAttribute("aria-label") === entry.team + " · " + entry.competition + " source")!;
      expect(link.closest("details")!.querySelector("summary")).toHaveTextContent(entry.sport);
      expect(link).toHaveAttribute("href", entry.source);
      expect(link).toHaveTextContent(entry.years.join(", "));
    }
  });
});

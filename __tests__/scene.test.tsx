import "@testing-library/jest-dom";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import TheScene from "@/components/scene/TheScene";
import { thriftShops } from "@/lib/cityThrift";
import { localGuides, scenePhoto } from "@/lib/sceneGuides";
import { ogCategories } from "@/lib/bostonOGs";
import type { GuideFeed } from "@/components/scene/GuideUpdates";

const show = (today = "2026-12-15") => render(<TheScene today={today} explore="/sign-in" />);
const directory = () => within(screen.getByRole("region", { name: "Citywide listings" }));
const click = (name: string) => fireEvent.click(directory().getByRole("button", { name }));
const savedButton = () => screen.getByRole("button", { name: /^Saved/ });
const guides = () => directory().getByRole("combobox", { name: "Choose a local guide" });
const categories = () => directory().getByRole("combobox", { name: "Choose a Boston OGs category" });

function select(trigger: HTMLElement, name: string) {
  fireEvent.click(trigger);
  fireEvent.click(screen.getByRole("option", { name }));
  expect(trigger).toHaveTextContent(name);
  expect(trigger).toHaveAttribute("aria-expanded", "false");
}

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", "/scene");
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; };
});

it("keeps the site navigation before the main content landmark", () => {
  show();
  const main = screen.getByRole("main");
  const banner = screen.getByRole("banner");
  expect(main).not.toContainElement(banner);
  expect(banner.nextElementSibling).toBe(main);
  expect(within(main).getByRole("region", { name: "Featured picks" })).toBeVisible();
});

it("finds a free weekend event, shows its next date and clears an empty search", () => {
  show();
  click("This weekend");
  click("Free");
  click("Markets");
  expect(directory().getByText("SoWa Vintage Market")).toBeVisible();
  expect(directory().queryByText("SoWa Christmas Market")).not.toBeInTheDocument();
  expect(directory().queryByText("Saturday Night Skate")).not.toBeInTheDocument();
  fireEvent.change(directory().getByRole("searchbox"), { target: { value: "Harrison" } });
  expect(directory().getAllByRole("listitem")).toHaveLength(1);
  fireEvent.click(directory().getByText("SoWa Vintage Market"));
  const dialog = within(screen.getByRole("dialog"));
  expect(dialog.getByText("Sunday, December 20, 2026")).toBeVisible();
  expect(dialog.getByRole("link", { name: "Event website" })).toHaveAttribute("href","https://www.sowaboston.com/sowa-vintage-market/");
  fireEvent.click(dialog.getByRole("button", { name: "Close details" }));
  fireEvent.change(directory().getByRole("searchbox"), { target: { value: "not a venue" } });
  click("Clear filters");
  expect(directory().getByRole("searchbox")).toHaveFocus();
  expect(directory().getByText("SoWa Christmas Market")).toBeVisible();
});

it("stops motion when the device preference changes during a visit", () => {
  const previous = window.matchMedia;
  const preference = Object.assign(new EventTarget(), { matches: false });
  window.matchMedia = jest.fn().mockReturnValue(preference);
  try {
    show();
    const ticker = screen.getByRole("group", { name: "Featured listings" });
    expect(ticker).toHaveAttribute("data-still", "false");
    preference.matches = true;
    act(() => { preference.dispatchEvent(new Event("change")); });
    expect(ticker).toHaveAttribute("data-still", "true");
    expect(screen.queryByRole("button", { name: /Pause animations/ })).not.toBeInTheDocument();
  } finally {
    window.matchMedia = previous;
  }
});

it("keeps each ticker pick keyboard accessible once and restores focus after details", () => {
  show();
  const rail = screen.getByRole("group", { name: "Featured listings" });
  const picks = within(rail).getAllByRole("button");
  expect(picks).toHaveLength(9);
  expect(picks.every(button => button.tabIndex === 0)).toBe(true);
  expect(rail.querySelectorAll('[aria-hidden="true"] button:not([tabindex="-1"])')).toHaveLength(0);
  picks[0].focus();
  fireEvent.click(picks[0]);
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Close details" }));
  expect(picks[0]).toHaveFocus();
});

it("opens a poster and keeps saved events and stores together across reloads", () => {
  const page = show();
  fireEvent.click(screen.getByRole("button", { name: "Open Emo Night Brooklyn" }));
  const dialog = within(screen.getByRole("dialog"));
  expect(dialog.getByText(/8 PM · 18\+/)).toBeVisible();
  fireEvent.click(dialog.getByRole("button", { name: "Save" }));
  fireEvent.click(dialog.getByRole("button", { name: "Close details" }));
  click("Thrift stores");
  expect(directory().getAllByRole("listitem")).toHaveLength(thriftShops.length);
  click("Vintage");
  expect(directory().queryByText("Goodwill")).not.toBeInTheDocument();
  fireEvent.click(directory().getByText("Vivant Vintage"));
  expect(screen.getByRole("link", { name: /151 Harvard/ })).toHaveAttribute("href", expect.stringContaining("google.com/maps"));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Save" }));
  page.unmount();
  show();
  expect(savedButton()).toHaveAttribute("aria-pressed", "false");
  fireEvent.click(savedButton());
  expect(savedButton()).toHaveAttribute("aria-pressed", "true");
  expect(directory().getAllByRole("listitem")).toHaveLength(2);
  click("Unsave Vivant Vintage");
  expect(directory().getByRole("button", { name: "Unsave Emo Night Brooklyn" })).toHaveFocus();
  click("Unsave Emo Night Brooklyn");
  expect(directory().getByText("No saved picks yet")).toBeVisible();
  expect(directory().getByRole("button", { name: "Browse events" })).toHaveFocus();
});

it("returns focus to the saved view if a listing is removed while its dialog is open", () => {
  show();
  click("Save Emo Night Brooklyn");
  fireEvent.click(savedButton());
  const listing = directory().getByText("Emo Night Brooklyn").closest("button")!;
  listing.focus();
  fireEvent.click(listing);
  const dialog = within(screen.getByRole("dialog"));
  fireEvent.click(dialog.getByRole("button", { name: "Saved" }));
  fireEvent.click(dialog.getByRole("button", { name: "Close details" }));
  expect(directory().getByRole("button", { name: "Browse events" })).toHaveFocus();
});

it("retires expired posters and keeps the shopping guide available between event updates", () => {
  show("2028-01-01");
  expect(screen.queryByText(/Emo Night Brooklyn/)).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Boston events calendar/ })).toHaveAttribute("href", "https://www.boston.gov/events");
  click("Thrift stores");
  expect(directory().getByText("Planet Records")).toBeVisible();
});

it("opens North End tips from the hero and finds a bakery across guides", () => {
  show();
  fireEvent.click(within(screen.getByRole("region", { name: "Featured picks" })).getByRole("button", { name: "Local picks" }));
  expect(window.location.hash).toBe("#local-picks");
  const guide = within(directory().getByRole("article", { name: "North End" }));
  expect(guide.getByRole("link", { name: "Modern Pastry" })).toHaveAttribute("href", "https://modernpastry.com/");
  expect(guide.getByText(/Mike’s.*ricotta cannoli.*Bring cash/)).toBeVisible();
  expect(guide.getByText(/Bova’s is open 24\/7/)).toBeVisible();
  select(guides(), "Boston OGs");
  expect(directory().getByRole("link", { name: "Regina Pizzeria" })).toBeVisible();
  fireEvent.change(directory().getByRole("searchbox"), { target: { value: "Bova's Bakery" } });
  expect(directory().getAllByRole("listitem")).toHaveLength(1);
  fireEvent.click(directory().getByText("Bova’s Bakery"));
  expect(within(screen.getByRole("dialog")).getByRole("link", { name: "Visit website" }))
    .toHaveAttribute("href", "https://bovabakeryboston.net/faqs/");
});

it("opens a shared Coolidge Corner walk in order and shares saved shops with the directory", () => {
  window.history.replaceState(null, "", "/scene#coolidge-corner");
  const page = show();
  const guide = within(directory().getByRole("article", { name: "Coolidge Corner" }));
  const route = new URL(guide.getByRole("link", { name: "Walking directions" }).getAttribute("href")!);
  expect(route.searchParams.get("travelmode")).toBe("walking");
  expect(route.searchParams.get("origin")).toBe("335 Harvard St, Brookline, MA");
  expect(route.searchParams.get("waypoints")).toBe("301 Harvard St, Brookline, MA|279 Harvard St, Brookline, MA");
  expect(route.searchParams.get("destination")).toBe("290 Harvard St, Brookline, MA");
  click("Save Brookline Booksmith");
  click("Save Coolidge Corner Theatre");
  click("Thrift stores");
  expect(window.location.hash).toBe("");
  expect(directory().getByRole("button", { name: "Unsave Brookline Booksmith" })).toHaveAttribute("aria-pressed", "true");
  page.unmount();
  show();
  fireEvent.click(savedButton());
  expect(directory().getAllByRole("listitem")).toHaveLength(2);
  expect(directory().getByText("Coolidge Corner Theatre")).toBeVisible();
  expect(directory().getByText("Brookline Booksmith")).toBeVisible();
});

it("links to the full Freedom Trail and opens the complete vintage filter", () => {
  show();
  click("Local picks");
  select(guides(), "Freedom Trail");
  expect(window.location.hash).toBe("#freedom-trail");
  expect(directory().getByRole("link", { name: "Official Freedom Trail map" }))
    .toHaveAttribute("href", "https://www.thefreedomtrail.org/visit/maps");
  expect(directory().getAllByRole("listitem")).toHaveLength(4);
  select(guides(), "Vintage shops");
  expect(directory().getByText("High Energy Vintage")).toBeVisible();
  const vintage = thriftShops.filter(shop => shop.kind === "Vintage");
  click(`All ${vintage.length} vintage shops`);
  expect(directory().getByRole("button", { name: "Vintage" })).toHaveAttribute("aria-pressed", "true");
  expect(directory().getAllByRole("listitem")).toHaveLength(vintage.length);
  expect(directory().getByText("Retrospect Vintage")).toBeVisible();
});

it("filters city awards, keeps live-only search hits and falls back to the publisher when a feed is empty", async () => {
  const feed: GuideFeed = {
    sources: Promise.resolve({
      legacy: [
        { name: "Neighborhood Bakery", neighborhood: "North End", year: 2025 },
        { name: "Corner Music", neighborhood: "East Boston", year: 2026 },
        { name: "Regina Pizzeria", neighborhood: "North End", year: 2026 },
        { name: "Mike’s Donuts", neighborhood: "Mission Hill", year: 2024 },
      ],
      markets: [], films: [], brattle: [],
      trail: Array.from({ length: 7 }, (_, i) => ({ name: "Trail site " + (i + 1), url: "https://example.org/" + i })),
    }),
    links: { legacy: "https://www.boston.gov/", films: "https://coolidge.org/", trail: "https://www.thefreedomtrail.org/",
      markets: "https://calendar.google.com/", brattle: "https://brattlefilm.org/" },
  };
  render(<TheScene today="2026-12-15" explore="/sign-in" feed={feed} />);
  click("Local picks");
  const news = await screen.findByRole("complementary", { name: "Legacy businesses" });
  expect(news).toHaveTextContent("Neighborhood Bakery");
  expect(news).not.toHaveTextContent("Corner Music");
  select(guides(), "Boston OGs");
  fireEvent.click(directory().getByRole("button", { name: /Legacy businesses/ }));
  fireEvent.change(directory().getByRole("combobox", { name: "Legacy business neighborhood" }), { target: { value: "East Boston" } });
  expect(directory().getByRole("link", { name: /Corner Music/ })).toBeVisible();
  expect(directory().queryByRole("link", { name: /Neighborhood Bakery/ })).not.toBeInTheDocument();
  const category = directory().getByRole("combobox", { name: "Legacy business category" });
  fireEvent.change(category, { target: { value: "Bakeries & cafés" } });
  expect(directory().getByText(/No award winners/)).toBeVisible();
  click("Show all businesses");
  expect(category).toHaveFocus();
  expect(directory().getByRole("link", { name: /Corner Music/ })).toBeVisible();
  fireEvent.change(category, { target: { value: "Bakeries & cafés" } });
  expect(directory().getByRole("link", { name: /Mike’s Donuts/ })).toBeVisible();
  expect(directory().queryByRole("link", { name: /Corner Music/ })).not.toBeInTheDocument();
  select(guides(), "Freedom Trail");
  fireEvent.click(directory().getByRole("button", { name: /Sites in trail order/ }));
  click("Next listings");
  expect(directory().getByRole("link", { name: /Trail site 7/ })).toBeVisible();
  expect(directory().getByRole("link", { name: /Trail site 7/ })).toHaveFocus();
  select(guides(), "Coolidge Corner");
  expect(directory().getByRole("link", { name: /Check Coolidge/ })).toHaveAttribute("href", feed.links.films);
  const search = directory().getByRole("searchbox");
  fireEvent.change(search, { target: { value: "Neighborhood Bakery" } });
  expect(directory().getByRole("link", { name: /Neighborhood Bakery/ })).toBeVisible();
  expect(directory().queryByText(/No match/)).not.toBeInTheDocument();
  fireEvent.change(search, { target: { value: "no hits here" } });
  expect(directory().getByText("No matches found")).toBeVisible();
  click("Clear filters");
  expect(directory().getByRole("article", { name: "Coolidge Corner" })).toBeVisible();
});

it("groups walks and citywide guides, keeping the current guide when Escape dismisses the menu", () => {
  show();
  const tabs = within(directory().getByRole("group", { name: "Browse listings" }));
  expect(tabs.getAllByRole("button").map(button => button.textContent)).toEqual(["Events", "Local picks", "Thrift stores"]);
  click("Local picks");
  const trigger = guides();
  fireEvent.click(trigger);
  const walks = within(screen.getByRole("group", { name: "Neighborhood walks" }));
  const city = within(screen.getByRole("group", { name: "Citywide guides" }));
  expect(walks.getAllByRole("option")).toHaveLength(6);
  expect(walks.getByRole("option", { selected: true })).toHaveTextContent("North End");
  expect(city.getAllByRole("option")).toHaveLength(3);
  for (const name of ["Freedom Trail", "Boston OGs", "Vintage shops"]) {
    expect(city.getByRole("option", { name })).toBeVisible();
  }
  fireEvent.keyDown(trigger, { key: "b" });
  expect(trigger).toHaveAttribute("aria-activedescendant", city.getByRole("option", { name: "Boston OGs" }).id);
  fireEvent.keyDown(trigger, { key: "Escape" });
  expect(trigger).toHaveFocus();
  expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  expect(window.location.hash).toBe("#local-picks");
  expect(directory().getByRole("article", { name: "North End" })).toBeVisible();
});

it("lets keyboard users jump from food to arts in Boston OGs", () => {
  window.history.replaceState(null, "", "/scene#boston-ogs");
  show();
  const trigger = categories();
  fireEvent.keyDown(trigger, { key: "Enter" });
  const food = within(screen.getByRole("group", { name: "Food & drink" }));
  const arts = within(screen.getByRole("group", { name: "Arts & culture" }));
  expect(food.getAllByRole("option")).toHaveLength(4);
  expect(food.getByRole("option", { selected: true })).toHaveTextContent("Pizza");
  expect(arts.getByRole("option", { name: "Books & records" })).toBeVisible();
  fireEvent.keyDown(trigger, { key: "l" });
  expect(trigger).toHaveAttribute("aria-activedescendant", arts.getByRole("option", { name: "Live music" }).id);
  fireEvent.keyDown(trigger, { key: "Enter" });
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(window.location.hash).toBe("#boston-ogs/live-music");
  expect(directory().getByRole("link", { name: "Wally’s Café Jazz Club" })).toBeVisible();
});

it("opens every neighborhood walk, searches without accents and includes vintage shops beyond the walks", () => {
  show();
  click("Local picks");
  for (const guide of localGuides) {
    select(guides(), guide.label);
    const article = within(directory().getByRole("article", { name: guide.label }));
    expect(article.getByRole("img").getAttribute("src")).toContain(encodeURIComponent(scenePhoto(guide.photo)));
    expect(article.getByRole("link", { name: guide.reading.label })).toHaveAttribute("href", guide.reading.url);
    expect(article.getAllByRole("listitem")).toHaveLength(guide.id === "boston-ogs" ? ogCategories[0].stops.length : guide.stops.length);
  }
  fireEvent.change(directory().getByRole("searchbox"), { target: { value: "pho le" } });
  expect(directory().getByText("Phở Lê")).toBeVisible();
  fireEvent.change(directory().getByRole("searchbox"), { target: { value: "Vintage shops" } });
  expect(directory().getAllByRole("listitem")).toHaveLength(thriftShops.filter(shop => shop.kind === "Vintage").length);
  expect(directory().getByText("Vintage Taste")).toBeVisible();
});

it("opens a shared Boston OGs category and swaps the tips, reading and photo together", () => {
  window.history.replaceState(null, "", "/scene#boston-ogs/live-music");
  show();
  const ogs = within(directory().getByRole("article", { name: "Boston OGs" }));
  expect(ogs.getByRole("link", { name: "Wally’s Café Jazz Club" })).toBeVisible();
  expect(ogs.queryByText("Regina Pizzeria")).not.toBeInTheDocument();
  for (const section of ogCategories) {
    select(categories(), section.label);
    fireEvent.click(categories());
    expect(screen.getByRole("option", { selected: true })).toHaveTextContent(section.label);
    fireEvent.keyDown(categories(), { key: "Escape" });
    expect(ogs.getByRole("img").getAttribute("src")).toContain(encodeURIComponent(scenePhoto(section.photo)));
    expect(ogs.getByRole("link", { name: section.reading.label })).toHaveAttribute("href", section.reading.url);
    expect(ogs.getAllByRole("listitem")).toHaveLength(section.stops.length);
    for (const stop of section.stops) {
      expect(ogs.getByRole("link", { name: stop.name })).toHaveAttribute("href", stop.url);
    }
  }
  expect(window.location.hash).toBe("#boston-ogs/books-records");
  click("Thrift stores");
  expect(window.location.hash).toBe("");
});

it("shares bookmarks and search results between OGs categories and neighborhood walks", () => {
  show();
  click("Local picks");
  select(guides(), "Boston OGs");
  select(categories(), "Bakeries");
  click("Save Modern Pastry");
  select(guides(), "North End");
  expect(directory().getByRole("button", { name: "Unsave Modern Pastry" })).toHaveAttribute("aria-pressed", "true");
  const search = directory().getByRole("searchbox");
  fireEvent.change(search, { target: { value: "Modern Pastry" } });
  expect(directory().getAllByRole("listitem")).toHaveLength(1);
  fireEvent.change(search, { target: { value: "Boston OGs bakeries" } });
  expect(directory().getAllByRole("listitem")).toHaveLength(3);
  fireEvent.click(savedButton());
  expect(directory().getAllByRole("listitem")).toHaveLength(1);
});

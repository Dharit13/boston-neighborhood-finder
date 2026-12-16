import "@testing-library/jest-dom";
import { existsSync } from "node:fs";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import WhereToGo from "@/components/where/WhereToGo";
import type { CityHallEvent } from "@/lib/cityHallEvents";
import { whereCategories } from "@/lib/whereCategories";
import { wherePlaces } from "@/lib/wherePlaces";

const sources = {
  events: "https://www.boston.gov/events",
  downtown: "https://www.boston.gov/events?downtown",
  plaza: "https://www.boston.gov/departments/arts-and-culture/city-hall-plaza-events-and-programs",
  galleries: "https://www.boston.gov/departments/arts-and-culture/city-hall-galleries",
};

async function open(hash = "", listings: CityHallEvent[] = []) {
  window.history.replaceState({}, "", "/where-to-go" + hash);
  const events = Promise.resolve(listings);
  const view = render(<WhereToGo events={events} today="2026-12-15" sources={sources} />);
  await act(async () => { await events; });
  return view;
}

function navigate(id: string) {
  window.history.replaceState({}, "", "/where-to-go#" + id);
  fireEvent(window, new HashChangeEvent("hashchange"));
}

function search(value: string) {
  fireEvent.change(screen.getByRole("searchbox"), { target: { value } });
}

beforeEach(() => localStorage.clear());

it("opens the bookmarked venue without matching other cafés using its beans", async () => {
  await open("#place-george-howell-godfrey");
  expect(screen.getByRole("searchbox")).toHaveValue("George Howell Coffee");
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(screen.getByRole("button", { name: "Save George Howell Coffee" })).toBeVisible();
  search("coffee");
  expect(screen.getAllByRole("article").length).toBeGreaterThan(1);
});

it("keeps the mobile picker grouped the same way as the desktop categories", async () => {
  await open();
  const picker = screen.getByRole("combobox", { name: "Choose a category" });
  fireEvent.click(picker);
  const menu = within(screen.getByRole("listbox"));
  for (const group of ["Explore", "Food & drink", "Going out"]) {
    const section = within(menu.getByRole("group", { name: group }));
    expect(section.getAllByRole("option").map(option => option.textContent))
      .toEqual(whereCategories.filter(item => item.group === group).map(item => item.label));
  }
  fireEvent.click(menu.getByRole("option", { name: "Concert venues" }));
  expect(window.location.hash).toBe("#concerts");
  expect(picker).toHaveAttribute("aria-expanded", "false");
});

it("opens on Boston views and follows category links to run club meeting details", async () => {
  await open();
  const categories = within(screen.getByRole("navigation", { name: "Where to go categories" }));
  expect(categories.getByRole("link", { name: "Boston views" })).toHaveAttribute("aria-current", "location");
  expect(screen.getAllByRole("article")[0]).toHaveTextContent("Christian Science Plaza Reflecting Pool");
  expect(categories.getByRole("link", { name: "Run clubs" })).toHaveAttribute("href", "#run-clubs");
  navigate("run-clubs");
  expect(screen.getByRole("heading", { name: "Frontrunners Boston" })).toBeVisible();
  expect(screen.getByText(/3.6, 5.2 or 7.2 miles/)).toBeVisible();
  expect(screen.getByRole("link", { name: "Crew updates" })).toHaveAttribute("href", "https://www.pioneersrc.com/pages/events");
  expect(screen.queryByRole("heading", { name: "Fan Pier Park" })).not.toBeInTheDocument();
});

it("searches across categories, accepts local spellings and returns to the linked category", async () => {
  await open("#coffee");
  search("reflection pool");
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(screen.getByRole("article")).toHaveTextContent("Christian Science Plaza Reflecting Pool");
  search("fabrica Cambridge");
  expect(screen.getByRole("article")).toHaveTextContent("La Fábrica");
  search("Grill 23");
  expect(screen.getByRole("article")).toHaveTextContent("Grill 23 & Bar");
  search("xyznonexistent");
  expect(screen.getByText(/No matches/)).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
  expect(screen.getByRole("heading", { name: "Coffee shops" })).toBeVisible();
});

it("returns to category browsing on history navigation during a saved search", async () => {
  await open("#coffee");
  fireEvent.click(screen.getByRole("button", { name: "Saved" }));
  search("bakery");
  navigate("run-clubs");
  expect(screen.getByRole("heading", { name: "Run clubs" })).toBeVisible();
  expect(screen.getByRole("searchbox")).toHaveValue("");
  expect(screen.getByRole("button", { name: "Saved" })).toHaveAttribute("aria-pressed", "false");
});

it("keeps a single bookmark for a bowling alley with an arcade across categories and reloads", async () => {
  const view = await open("#bowling");
  fireEvent.click(screen.getByRole("button", { name: "Save Boston Bowl" }));
  navigate("arcades");
  expect(screen.getByRole("button", { name: "Unsave Boston Bowl" })).toHaveAttribute("aria-pressed", "true");
  const bowl = screen.getByRole("heading", { name: "Boston Bowl" }).closest("article")!;
  expect(within(bowl).getByRole("link", { name: "Arcade games" })).toHaveAttribute("href", "https://bostonbowl.com/arcade/");
  view.unmount();
  await open();
  fireEvent.click(screen.getByRole("button", { name: "Saved 1" }));
  expect(screen.getByRole("article")).toHaveTextContent("Boston Bowl");
  fireEvent.click(screen.getByRole("button", { name: "Unsave Boston Bowl" }));
  expect(screen.getByText(/Use the bookmark/)).toBeVisible();
  expect(screen.getByRole("button", { name: "Back to Boston views" })).toHaveFocus();
});

it("shows local event dates, drops expired bookmarks and keeps official links when listings run out", async () => {
  const view = await open("#city-hall", [
    { name: "Reception", date: "2026-12-17", time: "5:00 PM–7:00 PM", venue: "Boston City Hall", url: "https://www.boston.gov/calendar/reception" },
    { name: "Winter show", date: "2026-12-07", endDate: "2027-02-26", venue: "Gallery 3", url: sources.galleries },
  ]);
  expect(screen.getByText("Dec 17, 2026")).toBeVisible();
  expect(screen.getByText("5:00 PM–7:00 PM")).toBeVisible();
  expect(screen.getByText("Through Feb 26, 2027")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Save Reception" }));
  expect(screen.getByRole("button", { name: "Saved 1" })).toBeVisible();
  view.unmount();
  await open("#city-hall");
  expect(screen.getByRole("status")).toHaveTextContent("No current listings");
  expect(screen.getByRole("link", { name: "City calendar" })).toHaveAttribute("href", sources.downtown);
  expect(screen.getByRole("link", { name: "Plaza events" })).toHaveAttribute("href", sources.plaza);
  expect(screen.getByRole("link", { name: "Gallery hours" })).toHaveAttribute("href", sources.galleries);
  fireEvent.click(screen.getByRole("button", { name: "Saved" }));
  expect(screen.queryByRole("article")).not.toBeInTheDocument();
});

it("uses unique bookmark IDs, secure sources and a local photo for every category", () => {
  expect(new Set(wherePlaces.map(place => place.id)).size).toBe(wherePlaces.length);
  const categories = new Set(whereCategories.map(item => item.id));
  expect(categories.size).toBe(whereCategories.length);
  for (const id of categories) {
    expect(existsSync("public/images/where/" + id + ".webp")).toBe(true);
    if (id !== "city-hall") expect(wherePlaces.some(place => place.category === id)).toBe(true);
  }
  for (const place of wherePlaces) {
    expect(new URL(place.url).protocol).toBe("https:");
    if (place.source) expect(new URL(place.source).protocol).toBe("https:");
    for (const id of place.also ?? []) {
      expect(categories.has(id)).toBe(true);
      expect(id).not.toBe(place.category);
    }
  }
});

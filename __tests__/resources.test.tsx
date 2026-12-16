import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { FoodGuide, LocalNews, ResourceDirectory } from "@/components/resources/Resources";
import { resources } from "@/lib/bostonResources";

beforeEach(() => localStorage.clear());

it("opens the Greenway schedule and switches to the city's farmers markets", () => {
  render(<FoodGuide />);
  expect(screen.getByRole("link", { name: "Food halls & courts" })).toHaveAttribute("href", "/food-halls");
  expect(screen.getByRole("img")).toHaveAccessibleName(/Boston Public Market/);
  fireEvent.click(screen.getByRole("button", { name: "Food trucks" }));
  expect(screen.getByRole("link", { name: "Food truck schedule" }))
    .toHaveAttribute("href", "https://www.rosekennedygreenway.org/food");
  fireEvent.click(screen.getByRole("button", { name: "Farmers markets" }));
  expect(screen.getByRole("link", { name: "Farmers markets" }))
    .toHaveAttribute("href", expect.stringContaining("boston.gov/departments/food-access/boston-farmers-markets"));
  expect(screen.getByRole("img")).toHaveAccessibleName(/Copley Square/);
});

it("switches news sources, shows local times and provides a fallback link", () => {
  render(<LocalNews stories={{
    WBUR: [{ title: "Boston transit update", publishedAt: "2026-12-16T01:20:00Z", url: "https://www.wbur.org/news/example", source: "WBUR" }],
    "City Hall": [],
  }} />);
  expect(screen.getByText("Dec 15, 8:20 PM")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "City Hall" }));
  expect(screen.getByText(/Recent headlines are unavailable/)).toBeVisible();
  expect(screen.getByRole("link", { name: "All city announcements" })).toHaveAttribute("href", "https://www.boston.gov/news");
  expect(screen.queryByText("Boston transit update")).not.toBeInTheDocument();
});

it("searches across topics, restores the selected category and handles no matches", () => {
  render(<ResourceDirectory />);
  expect(screen.getByRole("heading", { name: "Trash & recycling" })).toBeVisible();
  const search = screen.getByRole("searchbox");
  fireEvent.change(search, { target: { value: "MBTA alerts" } });
  expect(screen.getByRole("link", { name: /MBTA service alerts/ })).toHaveAttribute("href", "https://www.mbta.com/alerts");
  fireEvent.change(search, { target: { value: "zzzz" } });
  expect(screen.getByText("No resources found")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
  expect(search).toHaveFocus();
  expect(screen.getByRole("button", { name: "City services" })).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(screen.getByRole("button", { name: "Community" }));
  expect(screen.getByRole("heading", { name: "Housing help" })).toBeVisible();
});

it("links citywide activities to the matching section of Where to go", () => {
  render(<ResourceDirectory />);
  fireEvent.click(screen.getByRole("button", { name: "Where to go" }));
  expect(screen.getByRole("link", { name: /City Hall events/ })).toHaveAttribute("href", "/where-to-go#city-hall");
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "reflection pool" } });
  expect(screen.getByRole("link", { name: /Boston views/ })).toHaveAttribute("href", "/where-to-go#views");
});

it("saves links on this device and can remove the last bookmark", () => {
  const view = render(<ResourceDirectory />);
  fireEvent.click(screen.getByRole("button", { name: "Save Street cleaning" }));
  view.unmount();
  render(<ResourceDirectory />);
  fireEvent.click(screen.getByRole("button", { name: "Saved 1" }));
  expect(within(screen.getByRole("list")).getAllByRole("link")).toHaveLength(1);
  fireEvent.click(screen.getByRole("button", { name: "Remove Street cleaning" }));
  expect(screen.getByText("No saved links yet")).toBeVisible();
  expect(screen.getByRole("button", { name: "Saved" })).toHaveFocus();
  fireEvent.click(screen.getByRole("button", { name: "Browse city services" }));
  expect(screen.getByRole("button", { name: "City services" })).toHaveFocus();
});

it("keeps one secure destination per bookmark", () => {
  expect(new Set(resources.map(item => item.url)).size).toBe(resources.length);
  for (const resource of resources) {
    expect(new URL(resource.url, "https://boston.example").protocol).toBe("https:");
  }
});

it("finds the local care directory from a search for emergency rooms", () => {
  render(<ResourceDirectory />);
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "emergency room" } });
  expect(screen.getByRole("link", { name: /Hospitals & urgent care/ })).toHaveAttribute("href", "/care");
});

it("finds a hall by dish and saves the link to that specific venue", () => {
  render(<ResourceDirectory />);
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "food court fried chicken" } });
  fireEvent.click(screen.getByRole("button", { name: "Save High Street Place" }));
  fireEvent.click(screen.getByRole("button", { name: "Saved 1" }));
  expect(screen.getByRole("link", { name: /High Street Place/ })).toHaveAttribute("href", "/food-halls#high-street-place");
});

import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import HallDirectory from "@/components/food-halls/HallDirectory";
import { foodHalls } from "@/lib/foodHalls";
import { MBTA_STOPS } from "@/lib/mbtaStops";

function navigate(id: string) {
  window.history.replaceState({}, "", "/food-halls#" + id);
  fireEvent(window, new HashChangeEvent("hashchange"));
}

beforeEach(() => window.history.replaceState({}, "", "/food-halls"));

it("starts with High Street Place, then follows shareable links to a different hall", () => {
  render(<HallDirectory />);
  const menu = within(screen.getByRole("article"));
  expect(menu.getByRole("heading", { name: "High Street Place" })).toBeVisible();
  expect(menu.getByText("Haley Jane’s")).toBeVisible();
  expect(menu.getByRole("link", { name: /South Station/ })).toHaveAttribute("href", "https://www.mbta.com/stops/place-sstat");
  expect(menu.getByRole("link", { name: "Directions" })).toHaveAttribute("href", expect.stringContaining("100%20High%20St"));
  navigate("the-alley");
  expect(menu.getByRole("link", { name: /State/ })).toHaveAttribute("href", "https://www.mbta.com/stops/place-state");
  expect(menu.getByRole("img", { name: "Orange Line" })).toBeVisible();
  expect(menu.getByRole("img", { name: "Blue Line" })).toBeVisible();
  expect(menu.queryByText("Haley Jane’s")).not.toBeInTheDocument();
});

it("combines the openings filter with dish search and resets after no matches", () => {
  render(<HallDirectory />);
  const list = within(screen.getByRole("navigation"));
  fireEvent.click(screen.getByRole("button", { name: "2026 openings" }));
  expect(list.getAllByRole("link")).toHaveLength(3);
  expect(list.getByRole("link", { name: /Eastern Edge/ })).toHaveAttribute("href", "#eastern-edge");
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "souffle" } });
  expect(list.getAllByRole("link")).toHaveLength(1);
  expect(screen.getByRole("heading", { name: "Novo Marketplace" })).toBeVisible();
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "boston clam chowder" } });
  expect(screen.getByRole("status")).toHaveTextContent("No matching food halls");
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(screen.getByRole("searchbox")).toHaveFocus();
  expect(within(screen.getByRole("navigation")).getAllByRole("link")).toHaveLength(foodHalls.length);
});

it("waits for vendor matches before declaring a search empty", async () => {
  render(<HallDirectory vendors={Promise.resolve({ "high-street-place": ["Another counter"] })} />);
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "another counter" } });
  expect(screen.getByRole("status")).toHaveTextContent(/Checking vendor/);
  expect(await screen.findByText("Another counter")).toBeVisible();
});

it("keeps built-in dishes searchable when a vendor feed fails", async () => {
  render(<HallDirectory vendors={Promise.reject(new Error("Offline"))} />);
  const search = screen.getByRole("searchbox");
  fireEvent.change(search, { target: { value: "another counter" } });
  expect(await screen.findByText(/Vendor menus are unavailable/)).toBeVisible();
  fireEvent.change(search, { target: { value: "souffle" } });
  expect(screen.getByRole("heading", { name: "Novo Marketplace" })).toBeVisible();
});

it("lets keyboard users go directly from a selected hall to its menu", async () => {
  render(<HallDirectory />);
  const hall = screen.getByRole("link", { name: /Bow Market/ });
  hall.focus();
  fireEvent.click(hall, { detail: 0 });
  const menu = await screen.findByRole("article", { name: "Bow Market" });
  expect(menu).toHaveFocus();
  expect(hall).toHaveAttribute("aria-controls", menu.id);
});

it("follows a hall link even when the previous search or area would hide it", () => {
  render(<HallDirectory />);
  fireEvent.click(screen.getByRole("button", { name: "Boston" }));
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "High Street" } });
  navigate("bow-market");
  expect(screen.getByRole("heading", { name: "Bow Market" })).toBeVisible();
  expect(screen.getByRole("searchbox")).toHaveValue("");
});

it("can open an out-of-town hall directly and use transit directions without a stop", () => {
  navigate("99-asian-supermarket");
  render(<HallDirectory />);
  expect(screen.getByRole("link", { name: "Transit directions" })).toHaveAttribute("href", expect.stringContaining("travelmode=transit"));
  fireEvent.click(screen.getByRole("button", { name: "Boston" }));
  expect(screen.queryByRole("link", { name: /Malden/ })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Beyond Boston" }));
  expect(within(screen.getByRole("navigation")).getByRole("link", { name: /Malden/ })).toHaveAttribute("aria-current", "location");
});

it("renders the optional vendor preview only for the relevant hall", async () => {
  render(<HallDirectory vendors={Promise.resolve({ "high-street-place": ["A counter", "Another counter"] })} />);
  fireEvent.click(await screen.findByText("Vendor preview"));
  expect(screen.getByText("A counter · Another counter")).toBeVisible();
  navigate("bow-market");
  expect(screen.queryByText("Vendor preview")).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Food & drink" })).toHaveAttribute("href", "https://www.bowmarketsomerville.com/");
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "another counter" } });
  expect(screen.getByText("A counter · Another counter")).toBeVisible();
});

it("has unique links, secure venue sources and valid MBTA stops", () => {
  expect(new Set(foodHalls.map(h => h.id)).size).toEqual(foodHalls.length);
  for (const hall of foodHalls) {
    if (hall.stop) expect(MBTA_STOPS[hall.stop]?.lines.length).toBeGreaterThan(0);
    for (const url of [hall.url, hall.visit, hall.opened?.source]) {
      if (url) expect(new URL(url).protocol).toBe("https:");
    }
  }
});

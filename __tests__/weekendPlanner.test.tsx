import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import WeekendPlanner from "@/components/weekend/WeekendPlanner";
import { weekendRoutes } from "@/lib/weekendRoutes";

jest.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

const dates = ["2026-12-19", "2026-12-26", "2027-01-02"];
const planner = () => <WeekendPlanner dates={dates} routes={weekendRoutes} today="2026-12-15" />;

beforeEach(() => {
  window.history.replaceState(null, "", "/weekend");
  localStorage.clear();
});

function choose(control: string, label: string | RegExp) {
  fireEvent.click(screen.getByRole("combobox", { name: control }));
  fireEvent.click(screen.getByRole("option", { name: label }));
}

it("switches days, recalculates the itinerary, and reopens saved plans through their exact links", () => {
  const view = render(planner());
  expect(screen.getAllByRole("listitem")).toHaveLength(8);
  choose("Saturday interest", "Harbor views");
  expect(window.location.search).toContain("sat=seaport&sun=north-end");
  view.rerender(planner());
  choose("Sunday interest", "Art & books");
  view.rerender(planner());
  choose("Daily budget per person", "Under $30");
  view.rerender(planner());
  choose("Daily pace", "3 stops");
  view.rerender(planner());
  choose("Choose a weekend", /Dec 26/);
  view.rerender(planner());
  expect(screen.getAllByRole("listitem")).toHaveLength(6);
  expect(screen.getByRole("heading", { name: "ICA waterfront steps" })).toBeInTheDocument();
  expect(screen.getByText("Sunday · Dec 27")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /Save Seaport & Harvard Square/ }));
  const [saved] = JSON.parse(localStorage.getItem("greater-boston:plans") ?? "[]");
  expect(saved.href).toEqual(window.location.pathname + window.location.search);
  expect(saved.category).toBe("Weekend plan");
  choose("Saturday interest", "Freedom Trail");
  view.rerender(planner());
  expect(screen.getByRole("heading", { name: "Downtown" })).toBeInTheDocument();
  window.history.replaceState(null, "", saved.href);
  view.rerender(planner());
  expect(screen.getByRole("button", { name: /Unsave Seaport & Harvard Square/ })).toHaveAttribute("aria-pressed", "true");
});

it("provides a shareable URL even if clipboard access fails", async () => {
  render(planner());
  fireEvent.click(screen.getByRole("button", { name: "Copy plan link" }));
  await waitFor(() => expect(screen.getByRole("textbox", { name: "Copy this plan URL" })).toBeInTheDocument());
  expect(screen.getByRole("textbox")).toHaveValue(new URL("/weekend?date=2026-12-19&sat=north-end&sun=seaport&budget=regular&pace=full", window.location.origin).href);
});

it("shows the original dates and a way to pick a new weekend for an older itinerary", () => {
  window.history.replaceState(null, "", "/weekend?date=2026-09-05&sat=brookline&sun=fenway");
  render(planner());
  expect(screen.getByText(/earlier weekend/)).toBeInTheDocument();
  expect(screen.getByText("Saturday · Sep 5")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Book tickets" })).toHaveAttribute("href", "https://tnew.gardnermuseum.org/events");
});

it("keeps a saved weekend current through Sunday even after new plans roll forward", () => {
  window.history.replaceState(null, "", "/weekend?date=2026-12-12");
  render(<WeekendPlanner dates={dates} routes={weekendRoutes} today="2026-12-13" />);
  expect(screen.queryByText(/earlier weekend/)).not.toBeInTheDocument();
  expect(screen.getByText("Sunday · Dec 13")).toBeInTheDocument();
});

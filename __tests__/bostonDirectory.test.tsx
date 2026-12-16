import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import BostonDirectory from "@/components/saved/BostonDirectory";
import { bostonCatalog } from "@/lib/bostonCatalog";

jest.mock("server-only", () => ({}), { virtual: true });
const catalog = bostonCatalog("2026-12-15");

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, "", "/search");
});

it("applies shareable filters, saves a result and removes it in My Boston", () => {
  const view = render(<BostonDirectory catalog={catalog} />);
  fireEvent.change(screen.getByRole("searchbox"), {target:{value:"coffee in downtown crossing"}});
  fireEvent.change(screen.getByRole("combobox"), {target:{value:"Food & drink"}});
  expect(new URLSearchParams(location.search).get("q")).toBe("coffee in downtown crossing");
  expect(new URLSearchParams(location.search).get("type")).toBe("Food & drink");
  fireEvent.click(screen.getByRole("button", { name: "Save George Howell Coffee" }));
  expect(localStorage.getItem("greater-boston:where-to-go")).toContain("george-howell-godfrey");
  view.unmount();
  render(<BostonDirectory catalog={catalog} savedOnly />);
  expect(screen.getByRole("link", { name: /George Howell/ })).toHaveAttribute("href", "/where-to-go#place-george-howell-godfrey");
  fireEvent.click(screen.getByRole("button", { name: "Unsave George Howell Coffee" }));
  expect(screen.getByRole("heading", {name: "Save your first pick"})).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Search Boston" })).toHaveFocus();
});

it("keeps expired city listings identifiable and rejects unexpected URL schemes", () => {
  localStorage.setItem("greater-boston:where-to-go", JSON.stringify([
    "Winter show|2026-12-07|https://www.boston.gov/events/winter-show|10am",
    "Bad link|2026-12-07|javascript:alert(1)|10am",
  ]));
  render(<BostonDirectory catalog={catalog} savedOnly />);
  expect(screen.getByRole("link", { name: /Winter show/ })).toHaveAttribute("href", "https://www.boston.gov/events/winter-show");
  expect(screen.queryByText(/Bad link/)).toBeNull();
});

it("recovers from empty results and displays active search suggestions", () => {
  render(<BostonDirectory catalog={catalog} initialQuery="nothing-like-this" />);
  expect(screen.getByRole("heading", {name:"No matches yet"})).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", {name:"Show everything"}));
  for (const name of ["Coffee", "Free events", "Red Line", "Museums", "Ivy League", "Urgent care"]) {
    fireEvent.click(screen.getByRole("button", {name}));
    expect(screen.getAllByRole("listitem").length).toBeGreaterThan(0);
  }
});

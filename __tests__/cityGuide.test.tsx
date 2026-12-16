import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import CityGuide from "@/components/guide/CityGuide";
import { museums } from "@/lib/museumGuide";

function open(hash = "", today = "2026-12-15") {
  window.history.replaceState({}, "", "/guide" + hash);
  return render(<CityGuide today={today} explore="/dashboard"><p>Current headlines</p></CityGuide>);
}

it("connects cover photos to their guides and shows the dated opening with directions", () => {
  open();
  expect(screen.getByRole("heading", { name: /Harvard Book Store.*Lakon Paris/ })).toBeVisible();
  expect(screen.getByRole("link", { name: "33 Union St" })).toHaveAttribute("href", expect.stringContaining("33%20Union%20St"));
  expect(screen.getByText("Free on Dec 16")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
  expect(screen.getByRole("link", { name: /Charles River Boston Duck Tours/ })).toHaveAttribute("href", "#tours");
});

it("removes the one-day deal and prioritizes current stories once the openings are old", () => {
  open("", "2027-04-01");
  expect(screen.queryByText("Free on Dec 16")).not.toBeInTheDocument();
  const archive = screen.getByRole("region", { name: "Past openings" });
  expect(screen.getByText("Current headlines").compareDocumentPosition(archive)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
});

it("distinguishes BPL discounts from free evenings and non-library admission", () => {
  open("#passes");
  expect(screen.getByRole("link", { name: "Check available dates" })).toHaveAttribute("href", "https://bpl.libcal.com/passes");
  expect(screen.getByRole("link", { name: /Free BPL coupon for up to 4/ })).toHaveAttribute("href", "https://bpl.libcal.com/passes/5478304b3d42");
  expect(screen.getByRole("link", { name: /Discount BPL · \$5 per adult/ })).toHaveAttribute("href", "https://bpl.libcal.com/passes/3f1a0abfb37f");
  fireEvent.click(screen.getByRole("button", { name: "Free only" }));
  expect(screen.queryByText("Discount")).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Thursday nights.*scheduled Thursdays/ })).toHaveAttribute("href", expect.stringContaining("gardnermuseum.org"));
  fireEvent.click(screen.getByRole("button", { name: "No library card" }));
  expect(screen.queryByRole("link", { name: /BPL coupon/ })).not.toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Harvard Art Museums" })).toBeVisible();
});

it("puts a linked museum first without dropping any other museum", () => {
  open("#north-end");
  expect(screen.getByRole("region", { name: "North End Historical Museum" })).toHaveFocus();
  const venues = within(screen.getByRole("region", { name: "Museum admission" })).getAllByRole("article");
  expect(venues).toHaveLength(museums.length);
  expect(venues[0]).toHaveTextContent("North End Historical Museum");
  expect(venues[0]).toHaveTextContent("Children 12 and under");
});

it("moves keyboard focus to the new guide section and announces filtered results", () => {
  open();
  window.history.replaceState({}, "", "/guide#tours");
  fireEvent(window, new HashChangeEvent("hashchange"));
  expect(screen.getByRole("region", { name: "Tours" })).toHaveFocus();
  fireEvent.click(screen.getByRole("button", { name: "Skip it" }));
  expect(screen.getByRole("status")).toHaveTextContent("1 tour");
  window.history.replaceState({}, "", "/guide#museums");
  fireEvent(window, new HashChangeEvent("hashchange"));
  fireEvent.click(screen.getByRole("button", { name: "BPL passes" }));
  const listed = within(screen.getByRole("region", { name: "Museum admission" })).getAllByRole("article");
  expect(screen.getByRole("status")).toHaveTextContent(listed.length + " venues");
});

it("compares the duck boat with other trips and explains the trolley verdict", () => {
  open("#tours");
  expect(screen.getByText(/20 minutes are on the river/)).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Skip it" }));
  expect(screen.getByRole("heading", { name: "Old Town Trolley day pass" })).toBeVisible();
  expect(screen.getByText(/20–30 minutes apart/)).toBeVisible();
  expect(screen.queryByRole("heading", { name: "Boston Duck Tours" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Worth it" }));
  expect(screen.getByRole("link", { name: "Check free BPL tour passes" })).toHaveAttribute("href", "https://bpl.libcal.com/passes/572fd99e65a3");
});

import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import SiteHeader from "@/components/SiteHeader";

it("lets keyboard users bypass the shared navigation on a guide", () => {
  render(<><SiteHeader pathname="/guide" explore="/dashboard" /><main>Guide</main></>);
  fireEvent.click(screen.getByRole("button", { name: "Skip to main content" }));
  expect(screen.getByRole("main")).toHaveFocus();
});

it("keeps five main destinations and opens one section at a time", () => {
  render(<SiteHeader pathname="/data" explore="/dashboard" />);
  const home = screen.getByRole("link", { name: "Greater Boston" });
  expect(home).toHaveAttribute("href", "/");
  expect(home).toHaveTextContent(/^Greater Boston$/);
  expect(home.querySelector("img")).toHaveAttribute("src", "/icon.svg");
  const nav = within(screen.getByRole("navigation", { name: "Main" }));
  expect(nav.getAllByRole("link").map(item => item.textContent)).toEqual(["Boston Today", "City Guide"]);
  expect(screen.getByRole("link", { name: "Search Boston" })).toHaveAttribute("href", "/search");
  expect(screen.getByRole("link", { name: "My Boston" })).toHaveAttribute("href", "/my-boston");
  fireEvent.click(nav.getByRole("button", { name: "Local services" }));
  expect(nav.getByRole("link", { name: "City Data" })).toHaveAttribute("aria-current", "page");
  expect(nav.getAllByRole("button")).toHaveLength(3);
  const areas = nav.getByRole("button", { name: "Neighborhoods" });
  fireEvent.click(areas);
  expect(nav.getByRole("link", { name: "Moving to Boston" })).toHaveAttribute("href", "/moving");
  expect(nav.getByRole("link", { name: "Explore" })).toHaveAttribute("href", "/dashboard");
  expect(nav.getByRole("link", { name: "Matchmaker" })).toHaveAttribute("href", "/matchmaker");
  expect(nav.getByRole("link", { name: "Shortlist & Map" })).toHaveAttribute("href", "/results");
  fireEvent.click(nav.getByRole("button", { name: "Things to do" }));
  expect(nav.getByRole("link", { name: "Plan my weekend" })).toHaveAttribute("href", "/weekend");
  expect(areas).toHaveAttribute("aria-expanded", "false");
  expect(nav.getAllByRole("link").slice(-4).map(link => link.getAttribute("href")))
    .toEqual(["/where-to-go", "/food-halls", "/champions", "/scene"]);
  fireEvent.pointerDown(document.body);
  expect(nav.queryByRole("link", { name: "The Scene" })).not.toBeInTheDocument();
});

it("retains the guest link, active service and keyboard focus through both menu levels", () => {
  render(<SiteHeader pathname="/education" explore="/sign-in" />);
  const menu = screen.getByRole("button", { name: "Open navigation" });
  fireEvent.click(menu);
  fireEvent.click(screen.getByRole("button", { name: "Neighborhoods" }));
  expect(screen.getByRole("link", { name: "Explore" })).toHaveAttribute("href", "/sign-in");
  const services = screen.getByRole("button", { name: "Local services" });
  expect(services).toHaveAttribute("aria-current", "location");
  fireEvent.click(services);
  expect(screen.getByRole("link", { name: "Education" })).toHaveAttribute("aria-current", "page");
  const transit = screen.getByRole("link", { name: "MBTA.com" });
  expect(transit).toHaveAttribute("target", "_blank");
  fireEvent.keyDown(transit, { key: "Escape" });
  expect(services).toHaveFocus();
  expect(services).toHaveAttribute("aria-expanded", "false");
  fireEvent.keyDown(services, { key: "Escape" });
  expect(menu).toHaveFocus();
  expect(menu).toHaveAttribute("aria-expanded", "false");
});

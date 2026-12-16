import "@testing-library/jest-dom";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen, within } from "@testing-library/react";
import CityData from "@/components/data/CityData";
import snapshot from "@/lib/citySeries.json";

beforeEach(() => window.history.replaceState({}, "", "/data"));

it("keeps one chart year in the tab order and navigates from the selected year", () => {
  render(<CityData />);
  const years = within(screen.getByRole("group", { name: "Select a year" })).getAllByRole("button");
  const stops = () => years.filter(button => button.tabIndex === 0);
  expect(stops()).toEqual([years.at(-1)]);
  fireEvent.keyDown(years.at(-1)!, { key: "ArrowLeft" });
  expect(years.at(-2)).toHaveFocus();
  expect(stops()).toEqual([years.at(-2)]);
  fireEvent.keyDown(years.at(-2)!, { key: "Home" });
  expect(years[0]).toHaveFocus();
  fireEvent.keyDown(years[0], { key: "End" });
  expect(years.at(-1)).toHaveFocus();
});

it("keeps the selected display and report picker when switching reports", () => {
  render(<CityData />);
  fireEvent.click(screen.getByRole("button", { name: "Table" }));
  const picker = screen.getByRole("combobox", { name: "Choose a report" });
  picker.focus();
  window.history.replaceState({}, "", "/data#fire");
  fireEvent(window, new HashChangeEvent("hashchange"));
  expect(screen.getByRole("combobox", { name: "Choose a report" })).toHaveFocus();
  expect(screen.getByRole("table")).toHaveTextContent("60,096");
});

it("opens every imported report locally and keeps the guide, charts and return links intact", () => {
  render(<CityData />);
  const nav = within(screen.getByRole("navigation", { name: "Public data topics" }));
  const slugs = nav.getAllByRole("link").map(link => link.getAttribute("href")!.slice(1));
  expect(slugs.sort()).toEqual(Object.keys(snapshot.series).sort());
  expect(slugs).toHaveLength(8);
  for (const slug of slugs) {
    const dir = join(process.cwd(), "public", "briefings", slug);
    const html = readFileSync(join(dir, "index.html"), "utf8");
    expect(html).toContain('href="/data#' + slug + '"');
    expect(html).toContain('href="/guide"');
    expect(html).toContain('src="/briefings/chart.js"');
    expect(html).toContain('src="../assets/report-controls.js"');
    const page = new DOMParser().parseFromString(html, "text/html");
    expect(page.querySelector("a")?.getAttribute("href")).toBe("#report");
    expect(page.querySelectorAll("main")).toHaveLength(1);
    const main = page.querySelector("main#report");
    expect(main?.querySelector("h1")).toBeTruthy();
    expect(main?.querySelectorAll(".tab-panel")).toHaveLength(page.querySelectorAll(".tab-btn").length);
    expect(html).toContain('href="/report-theme.css"');
    expect(html).toContain('popovertarget="report-index"');
    expect(html).toContain("Sources and coverage");
    const years = snapshot.series[slug as keyof typeof snapshot.series].years;
    expect(html).toContain("Complete years " + years[0] + "–" + years.at(-1));
    expect(html).not.toContain("<iframe");
    expect(readFileSync(join(dir, "data.js"), "utf8").length).toBeGreaterThan(100);
  }
});

it("shows the selected year, handles the initial year and exports the underlying figures", () => {
  render(<CityData />);
  expect(screen.getByText("276,093")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: /^2016,/ }));
  expect(screen.getByText("210,483")).toBeVisible();
  expect(screen.getByText("First year in series")).toBeVisible();
  fireEvent.focus(screen.getByRole("button", { name: /^2024,/ }));
  expect(screen.getByText("306,756")).toBeVisible();
  expect(decodeURIComponent(screen.getByRole("link", { name: "CSV" }).getAttribute("href")!)).toContain("2025,276093");
});

it("restores a deep-linked report, including payroll units, and resets years on topic changes", () => {
  window.history.replaceState({}, "", "/data#earnings");
  render(<CityData />);
  expect(screen.getByText("$2.46B")).toBeVisible();
  expect(screen.getByRole("link", { name: "Open full report" })).toHaveAttribute("href", "/briefings/earnings/index.html");
  window.history.replaceState({}, "", "/data#fire");
  fireEvent(window, new HashChangeEvent("hashchange"));
  expect(screen.getByText("60,096")).toBeVisible();
  expect(screen.getByText("fire department responses in 2024")).toBeVisible();
  expect(screen.queryByRole("button", { name: /^2025,/ })).not.toBeInTheDocument();
});

it("keeps supporting measures in sync and exports the same four columns of data", () => {
  render(<CityData />);
  expect(screen.getByText("96,796")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: /^2016,/ }));
  expect(screen.getByText("55,889")).toBeVisible();
  expect(screen.queryByText("96,796")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Table" }));
  const table = within(screen.getByRole("table"));
  expect(table.getAllByRole("row")).toHaveLength(11);
  expect(table.getByText("96,796")).toBeVisible();
  expect(decodeURIComponent(screen.getByRole("link", { name: "CSV" }).getAttribute("href")!))
    .toContain("2025,276093,96796,65615,24725");
  fireEvent.click(screen.getByRole("button", { name: "Chart" }));
  expect(screen.getByRole("button", { name: /^2016,/ })).toHaveAttribute("aria-pressed", "true");
});

it("changes the plotted measure without losing the selected year or mixing units", () => {
  window.history.replaceState({}, "", "/data#food-safety");
  render(<CityData />);
  fireEvent.click(screen.getByRole("button", { name: /Failure rate/ }));
  // A scroll can move a different data point under a stationary pointer.
  fireEvent.pointerEnter(screen.getByRole("button", { name: /^2012,/ }), { pointerType: "mouse" });
  expect(screen.getByRole("button", { name: /^2025, 40.3%/ })).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(screen.getByRole("button", { name: /^2012,/ }));
  expect(screen.getByRole("status")).toHaveTextContent("25.1%");
  fireEvent.click(screen.getByRole("button", { name: "Show total" }));
  expect(screen.getByText("14,773")).toBeVisible();
});

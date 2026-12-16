import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import CareDirectory from "@/components/care/CareDirectory";
import { directions, findCare, phoneHref, sites } from "@/lib/careDirectory";
import neighborhoods from "@/public/data/neighborhoods.json";
import coordinates from "@/lib/careCoordinates.json";

// Leaflet runs in a browser. Keep its asynchronous loading status separate from
// the directory controls and result count exercised here.
jest.mock("next/dynamic", () => () => () => null);

function directory(near = "") {
  window.history.replaceState(null, "", "/care");
  render(<CareDirectory areas={neighborhoods} initialArea={near} />);
  return within(screen.getByRole("list", { name: "Care locations" }));
}

it("keeps the selected locations distinct, with provider links, phone numbers and local coordinates", () => {
  expect(new Set(sites.map(site => site.address)).size).toBe(sites.length);
  expect(Object.keys(coordinates).sort()).toEqual(sites.map(site => site.address).sort());
  for (const site of sites) {
    expect(site.url).toMatch(/^https:\/\//);
    expect(phoneHref(site)).toMatch(/^tel:\+1\d{10}$/);
    expect(site.point![0]).toBeGreaterThan(42.1);
    expect(site.point![0]).toBeLessThan(42.6);
    expect(site.point![1]).toBeGreaterThan(-71.4);
    expect(site.point![1]).toBeLessThan(-70.8);
  }
});

it("keeps urgent care out of emergency searches, even when the clinic has Hospital in its name", () => {
  expect(findCare("er", "all")).toEqual(findCare("", "hospital"));
  expect(findCare("Medford", "hospital")).toHaveLength(0);
  expect(findCare("Medford", "urgent")[0].note).toContain("no emergency department");
  expect(findCare("MGH", "all")[0].name).toBe("Massachusetts General Hospital");
  expect(findCare("Boston Children's", "all")[0].audience).toBe("Children");
  expect(findCare("pediatric", "urgent").map(site => site.area).sort()).toEqual(["Dedham", "Woburn"]);
});

it("uses the emergency arrival address for directions, independent of the mapped hospital campus", () => {
  const site = findCare("Melrose", "hospital")[0];
  expect(new URL(directions(site)).searchParams.get("destination")).toBe("70 Rowe St, Melrose, MA 02176");
  expect(phoneHref(site)).toBe("tel:+17819793000");
});

it("orders by straight-line miles from every guide neighborhood, including both care types", () => {
  for (const area of neighborhoods) {
    const ordered = findCare("", "all", area);
    expect(ordered).toHaveLength(sites.length);
    expect(ordered.every((site, i) => site.miles !== undefined && (!i || site.miles >= ordered[i - 1].miles!))).toBe(true);
  }
  const list = directory("back-bay");
  expect(list.getAllByRole("heading")[0]).toHaveTextContent("AFC Urgent Care Back Bay");
  expect(screen.getByRole("status")).toHaveTextContent("center of Back Bay");
});

it("lets visitors filter, search by ZIP, check the clinic and reset a search with no results", () => {
  const list = directory();
  fireEvent.click(screen.getByRole("button", { name: "Urgent care" }));
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "02210" } });
  expect(list.getByRole("heading")).toHaveTextContent("South Boston Health Seaport Urgent Care");
  expect(list.getByRole("link", { name: /Call South Boston/ })).toHaveAttribute("href", "tel:+16174647620");
  expect(list.getByRole("link", { name: "Hours & visits" })).toHaveAttribute("href", "https://seaporturgentcare.org/");
  fireEvent.click(screen.getByRole("button", { name: "Hospitals" }));
  expect(screen.getByText("No matching locations")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Show all locations" }));
  expect(screen.getByRole("searchbox")).toHaveFocus();
  expect(screen.getByRole("status")).toHaveTextContent(sites.length + " locations");
});

it("saves only the chosen neighborhood in the URL and shows additional results on demand", () => {
  const list = directory();
  const firstCount = list.getAllByRole("listitem").length;
  fireEvent.click(screen.getByRole("button", { name: /Show \d+ more/ }));
  expect(list.getAllByRole("listitem").length).toBeGreaterThan(firstCount);
  expect(within(list.getAllByRole("heading")[firstCount]).getByRole("link")).toHaveFocus();
  fireEvent.click(screen.getByRole("combobox"));
  fireEvent.click(screen.getByRole("option", { name: "Chinatown / Leather District" }));
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "Tufts" } });
  expect(window.location.search).toBe("?near=chinatown-leather-district");
  expect(list.getAllByRole("heading")[0]).toHaveTextContent("Tufts Medical Center");
  fireEvent.click(screen.getByRole("button", { name: "Reset" }));
  expect(window.location.search).toBe("");
});

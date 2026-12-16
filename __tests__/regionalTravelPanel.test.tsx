import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import RegionalTravel from "@/components/neighborhood/RegionalTravel";
import { regionalTravel } from "@/lib/regionalTravel";
import neighborhoods from "@/public/data/neighborhoods.json";

it("links to each official destination and maps the route from the neighborhood center", () => {
  const { centroid } = neighborhoods.find(n => n.id === "cambridge-inman")!;
  const destinations = regionalTravel(centroid);
  render(<RegionalTravel center={centroid} />);
  const panel = within(screen.getByRole("region", { name: "Airport & rail" }));
  expect(panel.getByText(/straight-line distances from the neighborhood center/i)).toBeVisible();
  expect(panel.getByText(/purple line/i)).toBeVisible();
  expect(panel.getByText(/your flight/i)).toBeVisible();

  const rows = panel.getAllByRole("listitem");
  expect(rows).toHaveLength(3);
  for (const [i, stop] of [destinations.airport, destinations.amtrak, destinations.commuterRail].entries()) {
    const row = within(rows[i]);
    expect(row.getByRole("heading")).toHaveTextContent(stop.name.replace(/^Logan /, ""));
    expect(row.getByText(stop.miles < 0.1 ? "<0.1 mi" : `${stop.miles.toFixed(1)} mi`)).toBeVisible();
    expect(row.getByRole("link", { name: /^(Airport|Station) info for/i })).toHaveAttribute("href", stop.url);
    const link = row.getByRole("link", { name: /directions/i });
    const { searchParams } = new URL(link.getAttribute("href")!);
    expect(searchParams.get("origin")).toBe(`${centroid.lat},${centroid.lng}`);
    expect(searchParams.get("destination")).toBe(`${stop.lat},${stop.lng}`);
  }
});

it("shows a short distance instead of zero at a commuter rail station", () => {
  const { commuterRail } = regionalTravel(neighborhoods[0].centroid);
  render(<RegionalTravel center={commuterRail} />);
  expect(screen.getAllByRole("listitem")[2]).toHaveTextContent("<0.1 mi");
});

it("keeps all lines at a busy commuter rail station available on demand", () => {
  const { centroid } = neighborhoods.find(n => n.id === "back-bay")!;
  const { commuterRail } = regionalTravel(centroid);
  render(<RegionalTravel center={centroid} />);
  const summary = screen.getByText(`Purple Line · ${commuterRail.routes.length} routes`);
  const lines = screen.getByText(commuterRail.routes.join(" · "));
  expect(lines).not.toBeVisible();
  fireEvent.click(summary);
  expect(lines).toBeVisible();
});

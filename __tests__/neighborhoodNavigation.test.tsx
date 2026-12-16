import "@testing-library/jest-dom";
import { render, screen, within } from "@testing-library/react";
import NeighborhoodDetailPage from "@/app/neighborhood/[id]/page";

jest.mock("@/components/results/MbtaAlertsPanel", () => () => null);

it.each([
  ["beacon-hill", "02", "Back Bay", "back-bay", "South End", "south-end"],
  ["back-bay", "01", "Chinatown / Leather District", "chinatown-leather-district", "Beacon Hill", "beacon-hill"],
  ["chinatown-leather-district", "44", "Downtown Crossing", "downtown-crossing", "Back Bay", "back-bay"],
])("puts both destinations before the guide content for %s, including wraparound", async (
  id, index, previous, previousId, next, nextId,
) => {
  render(await NeighborhoodDetailPage({ params: Promise.resolve({ id }) }));
  const nav = screen.getByRole("navigation", { name: "Neighborhood guides" });
  expect(screen.getByRole("main").firstElementChild).toBe(nav);
  const previousLink = within(nav).getByRole("link", { name: `Previous neighborhood, ${previous}` });
  const nextLink = within(nav).getByRole("link", { name: `Next neighborhood, ${next}` });
  expect(previousLink).toHaveAttribute("href", `/neighborhood/${previousId}`);
  expect(nextLink).toHaveAttribute("href", `/neighborhood/${nextId}`);
  expect(within(nav).getByRole("link", { name: /All neighborhoods/ })).toHaveAttribute("href", "/dashboard");
  expect(nav).toHaveTextContent(`${index} / 44`);
  expect(screen.getByText("Estimated 1BR rent")).toBeVisible();
  expect(screen.getByText(/midpoint of each rent range/i)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Airport & rail" })).toHaveAttribute("href", "#airport-rail");
  expect(screen.getByRole("link", { name: "Nearby care" })).toHaveAttribute("href", `/care?near=${id}`);
  expect(document.getElementById("airport-rail")).toContainElement(screen.getByRole("region", { name: "Airport & rail" }));
  const footer = within(screen.getByRole("main").querySelector("footer")!);
  expect(footer.getByRole("link", { name: /Previous Neighborhood/ })).toHaveAttribute("href", previousLink.getAttribute("href"));
  expect(footer.getByRole("link", { name: /Next Neighborhood/ })).toHaveAttribute("href", nextLink.getAttribute("href"));
});

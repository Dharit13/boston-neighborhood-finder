import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import ResultsPage from "@/app/results/page";
import data from "@/public/data/neighborhoods.json";

const mockSearchParams = new URLSearchParams();
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
  useSearchParams: () => mockSearchParams,
}));
jest.mock("next/dynamic", () => () => function MapStub(props: { selectedId: string }) {
  return <div data-testid="map" data-neighborhood={props.selectedId} />;
});
jest.mock("@/components/results/ChatPanel", () => () => null);
jest.mock("@/components/results/NewsPanel", () => () => null);
jest.mock("@/components/results/MbtaAlertsPanel", () => () => null);
jest.mock("@/components/ui/TransitDepartureBadge", () => () => null);

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; };
});

const originalFetch = global.fetch;
beforeEach(() => {
  sessionStorage.clear();
  mockSearchParams.delete("spot");
  global.fetch = jest.fn(async (url) => ({
    ok: true,
    json: async () => url === "/data/neighborhoods.json" ? data : {},
  })) as unknown as typeof fetch;
});
afterEach(() => {
  global.fetch = originalFetch;
  window.history.replaceState(null, "", "/");
});

it("puts Previous and Next above the cards and keeps the card, guide and maps together in rank order", async () => {
  render(<ResultsPage />);
  const nav = await screen.findByRole("navigation", { name: "Shortlist neighborhoods" });
  const cards = screen.getAllByRole("article");
  expect(cards.length).toBeGreaterThan(1);
  expect(nav.parentElement?.firstElementChild).toBe(nav);
  expect(nav.compareDocumentPosition(cards[0]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

  const checkMatch = (index: number) => {
    const name = within(cards[index]).getByRole("heading").textContent;
    const href = within(cards[index]).getAllByRole("link")[0].getAttribute("href")!;
    expect(within(nav).getByRole("link")).toHaveAttribute("href", href);
    expect(nav).toHaveTextContent(name!);
    expect(cards[index]).toHaveAttribute("aria-current", "true");
    for (const map of screen.getAllByTestId("map")) {
      expect(map).toHaveAttribute("data-neighborhood", href.split("/").pop());
    }
  };

  checkMatch(0);
  fireEvent.click(within(nav).getByRole("button", { name: /^Previous neighborhood/ }));
  checkMatch(cards.length - 1);
  fireEvent.click(within(nav).getByRole("button", { name: /^Next neighborhood/ }));
  checkMatch(0);
  fireEvent.click(within(nav).getByRole("button", { name: /^Next neighborhood/ }));
  checkMatch(1);
});

it("keeps cards stable until the visitor opens the summary and falls back to the actual scores", async () => {
  render(<ResultsPage />);
  const cards = await screen.findAllByRole("article");
  expect(global.fetch).not.toHaveBeenCalledWith("/api/ai-overview", expect.anything());
  const summary = screen.getByText("Shortlist summary");
  const details = summary.closest("details")!;
  expect(details.open).toBe(false);
  fireEvent.click(summary);
  expect(await within(details).findByText(/estimated rent/i)).toHaveTextContent(within(cards[0]).getByRole("heading").textContent!);
  expect(global.fetch).toHaveBeenCalledWith("/api/ai-overview", expect.anything());
});

it("provides a direct shortcut to a comparison from the second selected card", async () => {
  render(<ResultsPage />);
  const cards = await screen.findAllByRole("article");
  for (const card of cards.slice(0, 2)) fireEvent.click(within(card).getByRole("button", { name: /^Compare / }));
  const shortcut = screen.getByRole("button", { name: "Compare 2 neighborhoods" });
  fireEvent.click(shortcut);
  expect(screen.getByRole("region", { name: "Neighborhood comparison" })).toHaveFocus();
  fireEvent.click(screen.getByRole("button", { name: "Clear all" }));
  expect(screen.queryByRole("region", { name: "Neighborhood comparison" })).toBeNull();
});

it("switches to the map and back without losing the selected match", async () => {
  render(<ResultsPage />);
  const nav = await screen.findByRole("navigation", { name: "Shortlist neighborhoods" });
  const toggle = screen.getByRole("button", { name: "Map" });
  expect(toggle.getAttribute("aria-controls")?.split(" ")).toContain(screen.getByRole("complementary", { name: "Neighborhood map" }).id);
  fireEvent.click(toggle);
  fireEvent.click(within(nav).getByRole("button", { name: /^Next neighborhood/ }));
  const second = within(nav).getByRole("link").getAttribute("href")!;
  expect(screen.getByTestId("map")).toHaveAttribute("data-neighborhood", second.split("/").pop());
  fireEvent.click(screen.getByRole("button", { name: "List" }));
  expect(screen.getAllByRole("article")[1]).toHaveAttribute("aria-current", "true");
  expect(screen.getByRole("button", { name: "Map" })).toBeInTheDocument();
});

it("keeps neighborhood navigation in the fixed header of a linked profile", async () => {
  mockSearchParams.set("spot", "beacon-hill");
  render(<ResultsPage />);
  const profile = await screen.findByRole("dialog", { name: "Beacon Hill neighborhood guide" });
  expect(within(profile).getByRole("region", { name: "Airport & rail" })).toBeVisible();
  expect(within(profile).getByRole("button", { name: "Close neighborhood guide" })).toHaveFocus();
  const nav = within(profile).getByRole("navigation", { name: "Neighborhood profiles" });
  expect(within(nav).getByRole("link")).toHaveAttribute("href", "/neighborhood/beacon-hill");
  expect(within(nav).getByRole("button", { name: /^Previous neighborhood/ })).toBeEnabled();
  const next = within(nav).getByRole("button", { name: /^Next neighborhood/ });
  const destination = data.find(item => item.name === next.title)!;
  window.history.replaceState(null, "", "/results?spot=beacon-hill&view=map");
  fireEvent.click(next);
  expect(new URLSearchParams(window.location.search).get("spot")).toBe(destination.id);
  fireEvent.click(within(profile).getByRole("button", { name: "Close neighborhood guide" }));
  expect(window.location.search).toBe("?view=map");
});

it("offers a retry after an empty response and labels example matches", async () => {
  (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true, json: async () => [] });
  render(<ResultsPage />);
  expect(await screen.findByRole("alert")).toHaveTextContent(/neighborhoods/i);
  fireEvent.click(screen.getByRole("button", { name: /try again/i }));
  expect(await screen.findByRole("heading", { name: /sample shortlist/i })).toBeVisible();
  expect(screen.getByRole("textbox", { name: /office or campus/i })).toBeVisible();
  expect(screen.getByRole("button", { name: /Back Bay/ })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("button", { name: "Filters" })).toBeVisible();
});

it.each([["balanced", false], ["save", false], ["spend", true]] as const)(
  "only stretches beyond the rent cap for Location First (%s)", async (budgetPriority, stretch) => {
    sessionStorage.setItem("wizardInput", JSON.stringify({
      ageGroup: "26-29", monthlyIncome: 7200, roommates: 0, livingArrangement: "alone",
      apartmentSize: "1br", maxRent: 3000, budgetPriority, officeDays: 0,
      officeAddress: null, mbtaPreference: [], selectedVibes: [], hobbies: [],
      sliders: { nightlifeVsQuiet: 3, urbanVsSuburban: 3, trendyVsFamily: 3, communityVsPrivacy: 3, budgetVsConvenience: 3 },
      avoidCollegeArea: false, needsParking: false,
    }));
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true, json: async () => data.filter(n => n.id === "back-bay") });
    render(<ResultsPage />);
    if (stretch) {
      expect(await screen.findByRole("article")).toHaveTextContent("Back Bay");
      expect(screen.getByRole("button", { name: "Compare Back Bay" })).toHaveAttribute("aria-pressed", "false");
    } else {
      expect(await screen.findByRole("link", { name: /edit housing/i })).toHaveAttribute("href", "/matchmaker?step=1");
      expect(screen.queryByRole("article")).not.toBeInTheDocument();
    }
  }
);

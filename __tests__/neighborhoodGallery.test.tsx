import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import NeighborhoodGallery from "@/components/gallery/NeighborhoodGallery";
import { galleryCards } from "@/lib/galleryData";

jest.mock("server-only", () => ({}), { virtual: true });
jest.mock("@/components/UserMenu", () => ({ AccountMenu: () => null }));
jest.mock("@/app/sign-in/SignInButtons", () => ({
  __esModule: true,
  default: ({ nextPath }: { nextPath: string }) => <span>Destination {nextPath}</span>,
}));

const cards = galleryCards.slice(0, 3);
const spotlight = () => screen.getByRole("region", { name: "Featured neighborhood" });
const featuredName = () => within(spotlight()).getByRole("heading", { level: 1 });
const row = (name: string) => within(screen.getByRole("heading", { name, level: 3 }).closest("article")!);
const toggleFilters = () => fireEvent.click(screen.getByRole("button", { name: /^Filters/ }));

beforeEach(() => {
  localStorage.clear();
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
});

it.each([
  { view: "public", props: { guest: { next: "/" } } },
  { view: "dashboard", props: { email: "person@example.com" } },
])("keeps Champions and The Scene last in the $view gallery navigation", ({ props }) => {
  render(<NeighborhoodGallery cards={cards} {...props} />);
  const nav = screen.getByRole("navigation", { name: "Gallery" });
  const items = Array.from(nav.querySelectorAll("a, button"));
  expect(items.slice(-4).map(item => item.getAttribute("href"))).toEqual(["/where-to-go", "/food-halls", "/champions", "/scene"]);
  const services = within(within(nav).getByRole("group", { name: "Local services" }));
  expect(services.getAllByRole("link").map(link => link.getAttribute("href"))).toEqual(["/resources", "/care", "/education"]);
});

it("lets a guest search, recover from no results and open a sign-in prompt for a specific guide", () => {
  render(<NeighborhoodGallery cards={cards} guest={{ next: "/" }} />);
  const gallery = within(screen.getByRole("navigation", { name: "Gallery" }));
  expect(gallery.getByRole("link", { name: "City of Champions" })).toHaveAttribute("href", "/champions");
  expect(gallery.getByRole("link", { name: "The Scene" })).toHaveAttribute("href", "/scene");
  const search = screen.getByRole("searchbox");
  fireEvent.change(search, { target: { value: "unmatched place" } });
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Neighborhoods");
  expect(screen.queryByRole("button", { name: "Preview Back Bay" })).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Open guide" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(search).toHaveFocus();
  expect(featuredName()).toHaveTextContent("Beacon Hill");
  fireEvent.change(search, { target: { value: "north end" } });
  expect(featuredName()).toHaveTextContent("North End");
  const preview = screen.getByRole("button", { name: "Preview North End" });
  preview.focus();
  fireEvent.click(preview);
  expect(screen.getByRole("dialog")).toHaveTextContent("Destination /neighborhood/north-end");
  screen.getByRole("button", { name: "Close" }).focus();
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(preview).toHaveFocus();
  expect(search).toHaveValue("north end");
});

it("opens the selected neighborhood preview on arrival from a public link", () => {
  render(<NeighborhoodGallery cards={cards} guest={{ next: "/neighborhood/north-end" }} />);
  expect(featuredName()).toHaveTextContent("North End");
  fireEvent.click(within(spotlight()).getByRole("button", { name: "Open guide" }));
  expect(screen.getByRole("dialog")).toHaveTextContent("Destination /neighborhood/north-end");
});

it("keeps the requested destination for sign-in and starts matching at the wizard", () => {
  render(<NeighborhoodGallery cards={cards} guest={{ next: "/results" }} />);
  expect(screen.getByRole("dialog", { name: "Shortlist & Map" })).toHaveTextContent("Destination /results");
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
  expect(screen.getByRole("dialog")).toHaveTextContent("Destination /results");
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  fireEvent.click(screen.getByRole("button", { name: /Find my match/i }));
  expect(screen.getByRole("dialog")).toHaveTextContent("Destination /matchmaker");
});

it("opens sign-in for a requested matchmaker step and keeps that step when reopening the prompt", () => {
  render(<NeighborhoodGallery cards={cards} guest={{ next: "/matchmaker?step=2" }} />);
  const dialog = screen.getByRole("dialog", { name: "Find my match" });
  expect(dialog).toHaveTextContent("Destination /matchmaker?step=2");
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  fireEvent.click(screen.getByRole("button", { name: /Find my match/i }));
  expect(screen.getByRole("dialog")).toHaveTextContent("Destination /matchmaker?step=2");
});

it("persists saved places locally and lets the visitor remove them", () => {
  const view = render(<NeighborhoodGallery cards={cards} guest={{ next: "/" }} />);
  fireEvent.click(row("Back Bay").getByRole("button", { name: "Save Back Bay" }));
  view.unmount();
  render(<NeighborhoodGallery cards={cards} guest={{ next: "/" }} />);
  fireEvent.click(screen.getByRole("button", { name: /^Saved/ }));
  expect(featuredName()).toHaveTextContent("Back Bay");
  expect(screen.queryByRole("button", { name: "Preview North End" })).not.toBeInTheDocument();
  fireEvent.click(row("Back Bay").getByRole("button", { name: "Unsave Back Bay" }));
  expect(screen.getByText("No saved neighborhoods yet")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Explore neighborhoods" })).toHaveFocus();
  expect(screen.queryByRole("button", { name: "Open guide" })).not.toBeInTheDocument();
});

it("does not steal slash from a text editor and focuses the search field from the keyboard shortcut", () => {
  render(<><textarea aria-label="Note" /><NeighborhoodGallery cards={cards} /></>);
  const note = screen.getByRole("textbox");
  note.focus();
  fireEvent.keyDown(note, { key: "/" });
  expect(note).toHaveFocus();
  fireEvent.keyDown(document.body, { key: "/" });
  expect(screen.getByRole("searchbox")).toHaveFocus();
});

it("links straight to the guide and matchmaker on the dashboard", () => {
  render(<NeighborhoodGallery cards={cards} email="person@example.com" />);
  expect(screen.getByRole("link", { name: "View Back Bay" })).toHaveAttribute("href", "/neighborhood/back-bay");
  expect(screen.getByRole("link", { name: /Find my match/i })).toHaveAttribute("href", "/matchmaker");
  const home = screen.getByRole("link", { name: "Greater Boston" });
  expect(home).toHaveAttribute("href", "/");
  expect(home).toHaveTextContent(/^Greater Boston$/);
  expect(home.querySelector("img")).toHaveAttribute("src", "/icon.svg");
  fireEvent.click(screen.getByRole("button", { name: "Show Back Bay" }));
  expect(featuredName()).toHaveTextContent("Back Bay");
  expect(within(spotlight()).getByRole("link", { name: "Open guide" })).toHaveAttribute("href", "/neighborhood/back-bay");
});

it("shows the selected line’s stop even when the default stop belongs to another line", () => {
  render(<NeighborhoodGallery cards={cards} guest={{ next: "/" }} />);
  expect(row("North End").getByText("Haymarket")).toBeInTheDocument();
  toggleFilters();
  fireEvent.click(screen.getByRole("combobox", { name: "MBTA line" }));
  fireEvent.click(screen.getByRole("option", { name: "Blue Line" }));
  expect(row("North End").getByText("Aquarium")).toBeInTheDocument();
  expect(screen.queryByText("Haymarket")).not.toBeInTheDocument();
  expect(featuredName()).toHaveTextContent("Beacon Hill");
  toggleFilters();
  fireEvent.click(screen.getByRole("button", { name: "Next neighborhood" }));
  expect(featuredName()).toHaveTextContent("North End");
  fireEvent.click(within(spotlight()).getByRole("button", { name: "Open guide" }));
  expect(screen.getByRole("dialog")).toHaveTextContent("Destination /neighborhood/north-end");
  expect(within(screen.getByRole("dialog")).getAllByRole("link")[0]).toHaveTextContent("Aquarium");
});

it("toggles Saved off without requiring the desktop Explore tab", () => {
  render(<NeighborhoodGallery cards={cards} guest={{ next: "/" }} />);
  const savedButton = screen.getByRole("button", { name: /^Saved/ });
  fireEvent.click(savedButton);
  fireEvent.click(savedButton);
  expect(screen.getByRole("button", { name: "Preview Back Bay" })).toBeInTheDocument();
});

it("steps through the selected neighborhoods with buttons and arrow keys", () => {
  render(<NeighborhoodGallery cards={cards} guest={{ next: "/" }} />);
  expect(featuredName()).toHaveTextContent("Beacon Hill");
  fireEvent.click(screen.getByRole("button", { name: "Next neighborhood" }));
  expect(featuredName()).toHaveTextContent("Back Bay");
  fireEvent.click(screen.getByRole("button", { name: "Previous neighborhood" }));
  expect(featuredName()).toHaveTextContent("Beacon Hill");
  fireEvent.keyDown(spotlight(), { key: "ArrowLeft" });
  expect(featuredName()).toHaveTextContent("North End");
  fireEvent.keyDown(spotlight(), { key: "ArrowRight" });
  expect(featuredName()).toHaveTextContent("Beacon Hill");
  fireEvent.keyDown(screen.getByRole("searchbox"), { key: "ArrowRight" });
  expect(featuredName()).toHaveTextContent("Beacon Hill");
  expect(screen.getAllByRole("article")).toHaveLength(cards.length);
});

it("combines rent and sorting with the custom menus", () => {
  render(<NeighborhoodGallery cards={galleryCards} guest={{ next: "/" }} />);
  expect(screen.queryByRole("combobox", { name: "Sort neighborhoods" })).not.toBeInTheDocument();
  toggleFilters();
  fireEvent.click(screen.getByRole("combobox", { name: "Maximum monthly one-bedroom rent" }));
  fireEvent.click(screen.getByRole("option", { name: "$2,000 or less" }));
  fireEvent.click(screen.getByRole("combobox", { name: "Sort neighborhoods" }));
  fireEvent.click(screen.getByRole("option", { name: "Lowest rent" }));
  expect(screen.getAllByRole("article")[0]).toHaveTextContent("Milton");
  expect(featuredName()).toHaveTextContent("Milton");
  expect(screen.queryByRole("button", { name: "Preview Back Bay" })).not.toBeInTheDocument();
});

it("keeps both transfer badges on filtered stations and displays the searched stop", () => {
  const downtown = galleryCards.filter(c => ["financial-district", "downtown-crossing"].includes(c.id));
  render(<NeighborhoodGallery cards={downtown} guest={{ next: "/" }} />);
  const showOrange = () => {
    expect(row("Financial District").getByText("State")).toBeInTheDocument();
    expect(row("Financial District").getByLabelText("Orange Line")).toBeInTheDocument();
    expect(row("Financial District").getByLabelText("Blue Line")).toBeInTheDocument();
    expect(row("Downtown Crossing").getByLabelText("Red Line")).toBeInTheDocument();
    expect(row("Downtown Crossing").getByLabelText("Orange Line")).toBeInTheDocument();
  };
  showOrange();
  toggleFilters();
  fireEvent.click(screen.getByRole("combobox", { name: "MBTA line" }));
  fireEvent.click(screen.getByRole("option", { name: "Orange Line" }));
  showOrange();
  fireEvent.click(screen.getByRole("combobox", { name: "MBTA line" }));
  fireEvent.click(screen.getByRole("option", { name: "Green Line" }));
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "park street" } });
  expect(row("Downtown Crossing").getByText("Park Street")).toBeInTheDocument();
  expect(row("Downtown Crossing").getByLabelText("Red Line")).toBeInTheDocument();
  expect(row("Downtown Crossing").getByLabelText("Green Line")).toBeInTheDocument();
});

it("opens a preview with a direct MBTA link to the selected interchange and both lines", () => {
  const places = galleryCards.filter(card => card.id === "financial-district");
  render(<NeighborhoodGallery cards={places} guest={{ next: "/" }} />);
  fireEvent.click(screen.getByRole("button", { name: "Preview Financial District" }));
  const dialog = within(screen.getByRole("dialog"));
  const station = dialog.getByRole("link", { name: /State/ });
  expect(station).toHaveAttribute("href", "https://www.mbta.com/stops/place-state");
  expect(station).toHaveAccessibleName(/Orange Line.*Blue Line/);
  expect(dialog.getByRole("link", { name: /Downtown Crossing/ })).toHaveAccessibleName(/Red Line.*Orange Line/);
});

it("pages through six previews at a time and searches all neighborhoods from any page", () => {
  render(<NeighborhoodGallery cards={galleryCards} email="person@example.com" />);
  const page = () => within(screen.getByRole("navigation", { name: "Gallery pages" }));
  expect(screen.getAllByRole("article")).toHaveLength(6);
  expect(page().getByRole("button", { name: "Previous page" })).toBeDisabled();
  fireEvent.click(page().getByRole("button", { name: "Next page" }));
  expect(screen.getAllByRole("article")[0]).toHaveTextContent(galleryCards[6].name);
  expect(featuredName()).toHaveTextContent(galleryCards[6].name);
  fireEvent.click(screen.getByRole("button", { name: "Page 8" }));
  expect(screen.getAllByRole("article")).toHaveLength(2);
  expect(page().getByRole("button", { name: "Next page" })).toBeDisabled();
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "Beacon Hill" } });
  expect(screen.getByRole("link", { name: "View Beacon Hill" })).toBeInTheDocument();
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "" } });
  expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
  fireEvent.click(page().getByRole("button", { name: "Next page" }));
  toggleFilters();
  fireEvent.click(screen.getByRole("button", { name: "Walkable" }));
  expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "Financial District" } });
  expect(screen.getByRole("link", { name: "View Financial District" })).toBeInTheDocument();
  expect(featuredName()).toHaveTextContent("Financial District");
});

it("keeps the spotlight, index page and guest guide in sync across page boundaries", () => {
  render(<NeighborhoodGallery cards={galleryCards} guest={{ next: "/" }} />);
  fireEvent.click(screen.getByRole("button", { name: "Show Jamaica Plain" }));
  expect(featuredName()).toHaveTextContent("Jamaica Plain");
  fireEvent.click(screen.getByRole("button", { name: "Next neighborhood" }));
  expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
  expect(featuredName()).toHaveTextContent("South End");
  fireEvent.click(within(spotlight()).getByRole("button", { name: "Open guide" }));
  expect(screen.getByRole("dialog")).toHaveTextContent("Destination /neighborhood/south-end");
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  fireEvent.click(screen.getByRole("button", { name: "Previous neighborhood" }));
  expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
  expect(featuredName()).toHaveTextContent("Jamaica Plain");
});

it("opens the compact guide menu and returns focus to More on Escape", () => {
  render(<NeighborhoodGallery cards={cards} guest={{ next: "/" }} />);
  const nav = within(screen.getByRole("navigation", { name: "Gallery" }));
  const toggle = nav.getByRole("button", { name: "More" });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  const link = nav.getByRole("link", { name: "Resources" });
  expect(link).toHaveAttribute("href", "/resources");
  fireEvent.keyDown(link, { key: "Escape" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(toggle).toHaveFocus();
});

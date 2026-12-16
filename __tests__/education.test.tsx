import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import EducationDirectory from "@/components/education/EducationDirectory";
import CampusPhotos from "@/components/education/CampusPhotos";
import { colleges } from "@/lib/colleges";
import { offersGrade } from "@/lib/education";
import schools from "@/public/data/boston-schools.json";

function choose(control: string, option: string) {
  fireEvent.click(screen.getByRole("combobox", { name: control }));
  fireEvent.click(screen.getByRole("option", { name: option }));
}

it("keeps the selection to the communities covered by the neighborhood guides", () => {
  const cities = new Set(["Boston", "Brookline", "Cambridge", "Chelsea", "Everett", "Malden",
    "Medford", "Milton", "Newton", "Quincy", "Revere", "Somerville", "Waltham", "Watertown"]);
  expect(colleges).toHaveLength(24);
  expect(schools).toHaveLength(24);
  const places = [...colleges, ...schools];
  expect(new Set(places.map(place => place.city))).toEqual(cities);
  expect(new Set(places.map(place => place.name)).size).toBe(places.length);
  for (const place of places) {
    expect(place.lat).toBeGreaterThan(42.2);
    expect(place.lat).toBeLessThan(42.5);
    expect(place.lng).toBeGreaterThan(-71.3);
    expect(place.lng).toBeLessThan(-70.9);
    expect(place.url).toMatch(/^https:\/\//);
  }
});

it("shows just six campuses at a time and searches aliases across pages", () => {
  render(<EducationDirectory />);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6);
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByRole("status")).toHaveTextContent("7–12 of 24 campuses");
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "M.I.T." } });
  expect(screen.getByRole("status")).toHaveTextContent("1 campus");
  expect(screen.getByRole("link", { name: /^Visit Massachusetts Institute/ })).toHaveAttribute("href", "https://www.mit.edu/");
  expect(screen.getByRole("link", { name: /^Directions to Massachusetts Institute/ }).getAttribute("href")).toContain("77%20Massachusetts%20Avenue");
  choose("Sector", "Public");
  expect(screen.getByText("No matches found")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(screen.getByRole("searchbox")).toHaveFocus();
  expect(screen.getByRole("status")).toHaveTextContent("1–6 of 24 campuses");
});

it("orders campuses by statewide rank and keeps ranks when filtering or sorting by name", () => {
  render(<EducationDirectory />);
  const rows = () => screen.getAllByRole("listitem");
  expect(rows().slice(0, 3).map(row => within(row).getByRole("heading").textContent)).toEqual([
    "Harvard University", "Massachusetts Institute of Technology", "Boston University",
  ]);
  expect(rows()[4]).toHaveTextContent("#6 in MA");
  choose("City or town", "Boston");
  expect(rows()[0]).toHaveTextContent("#3 in MA");
  choose("Sort colleges", "Name A–Z");
  expect(rows()[0]).toHaveTextContent("Berklee College of Music");
  expect(rows()[0]).toHaveTextContent("#33 in MA");
  choose("Institution type", "Community college");
  expect(rows()).toHaveLength(2);
  rows().forEach(row => expect(row).toHaveTextContent("Not listed"));
});

it("identifies the only local Ivy and lets users search for distinctive programs", () => {
  render(<EducationDirectory />);
  expect(colleges.filter(place => place.maRank)).toHaveLength(21);
  for (const college of colleges) {
    expect(college.knownFor).toBeTruthy();
    expect(college.programUrl).toMatch(/^https:\/\//);
  }
  fireEvent.click(screen.getByRole("button", { name: "Ivy League" }));
  expect(screen.getByRole("status")).toHaveTextContent("1 campus");
  expect(screen.getByRole("heading", { name: "Harvard University" })).toBeVisible();
  expect(screen.getByRole("link", { name: "Ivy League" })).toHaveAttribute("href", expect.stringContaining("ivyleague.com"));
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "robotics" } });
  expect(screen.getByRole("link", { name: /robotics/ })).toHaveAttribute("href", expect.stringContaining("csail.mit.edu"));
  fireEvent.click(screen.getByRole("button", { name: /K–12 schools/ }));
  expect(screen.queryByRole("combobox", { name: "Sort colleges" })).not.toBeInTheDocument();
  expect(screen.queryByText("EduRank 2026")).not.toBeInTheDocument();
});

it("keeps the selected town while switching to grade and school sector filters", () => {
  render(<EducationDirectory />);
  choose("City or town", "Cambridge");
  choose("Institution type", "University");
  fireEvent.click(screen.getByRole("button", { name: /K–12 schools/ }));
  expect(screen.getByRole("combobox", { name: "City or town" })).toHaveTextContent("Cambridge");
  choose("Grade", "Grade 4");
  choose("Sector", "Public");
  expect(screen.getByRole("status")).toHaveTextContent("1 school location");
  expect(screen.getByRole("link", { name: "State profile for Graham and Parks School" }))
    .toHaveAttribute("href", "https://profiles.doe.mass.edu/profiles/general.aspx?orgcode=00490080");
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(screen.getByRole("status")).toHaveTextContent("1–6 of 24 school locations");
});

it("distinguishes preschool, kindergarten and non-contiguous grade ranges", () => {
  expect(offersGrade("Pre-K–5", "K")).toBe(true);
  expect(offersGrade("K–5", "Pre-K")).toBe(false);
  expect(offersGrade("Pre-K, 3–6", "2")).toBe(false);
  expect(offersGrade("Pre-K, 3–6", "6")).toBe(true);
});

it("cycles real campus photographs with their captions in both directions", () => {
  render(<CampusPhotos />);
  const photos = within(screen.getByRole("figure", { name: "Campus photographs" }));
  expect(photos.getByRole("img")).toHaveAccessibleName(/Gasson Hall/);
  fireEvent.click(photos.getByRole("button", { name: "Previous campus photo" }));
  expect(photos.getByRole("img")).toHaveAccessibleName(/Widener Library/);
  expect(photos.getByText("Harvard University")).toBeVisible();
  fireEvent.click(photos.getByRole("button", { name: "Next campus photo" }));
  expect(photos.getByText("Boston College")).toBeVisible();
});

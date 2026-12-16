import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import MovingPage from "@/app/moving/page";
import MovingChecklist from "@/components/moving/MovingChecklist";
import { movingPhases, movingTasks } from "@/lib/moving";

const key = "greater-boston:moving:v1";
beforeEach(() => localStorage.clear());

it("keeps a stable deep link, source and timeline section for every moving task", () => {
  render(<MovingChecklist />);
  expect(new Set(movingTasks.map(task => task.id)).size).toBe(movingTasks.length);
  for (const task of movingTasks) {
    expect(document.getElementById(task.id)).toHaveTextContent(task.title);
    expect(movingPhases.some(phase => phase.name === task.phase)).toBe(true);
    expect(document.getElementById(task.id)?.querySelector("a")).toHaveAttribute("href", task.url);
    expect(task.url).toMatch(/^https:\/\//);
    if (task.cityOnly) expect(document.getElementById(task.id)).toHaveTextContent("City of Boston");
  }
  for (const phase of movingPhases) {
    expect(document.getElementById(phase.id)).toHaveTextContent(phase.name);
    expect(document.querySelector(`a[href="#${phase.id}"]`)).toBeInTheDocument();
  }
});

it("remembers checked and skipped items, supports undo, and tracks only relevant tasks", () => {
  const view = render(<MovingChecklist />);
  const [a, b] = movingTasks;
  fireEvent.click(screen.getByRole("checkbox", { name: a.title }));
  fireEvent.click(screen.getByRole("button", { name: "Skip " + b.title }));
  expect(screen.getByRole("progressbar")).toHaveAttribute("value", "1");
  expect(screen.getByRole("progressbar")).toHaveAttribute("max", String(movingTasks.length - 1));
  view.unmount();
  render(<MovingChecklist />);
  expect(screen.getByRole("checkbox", { name: a.title })).toBeChecked();
  fireEvent.click(screen.getByRole("button", { name: "Restore " + b.title }));
  expect(screen.getByRole("checkbox", { name: b.title })).not.toBeChecked();
  fireEvent.click(screen.getByRole("checkbox", { name: a.title }));
  expect(screen.getByRole("progressbar")).toHaveAttribute("value", "0");
  expect(screen.getByRole("progressbar")).toHaveAttribute("max", String(movingTasks.length));
});

it("ignores stale data and stays usable when storage is unavailable", () => {
  localStorage.setItem(key, JSON.stringify({ unknown: "done", [movingTasks[0].id]: "stale" }));
  render(<MovingChecklist />);
  expect(screen.getByRole("progressbar")).toHaveAttribute("value", "0");
  const save = jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw Error(); });
  try {
    const check = screen.getByRole("checkbox", { name: movingTasks[0].title });
    fireEvent.click(check);
    expect(check).toBeChecked();
    expect(screen.getByText(/only until you leave/i)).toBeVisible();
  } finally {
    save.mockRestore();
  }
});

it("bookmarks the entire guide separately from checklist progress", () => {
  render(<MovingPage />);
  const save = screen.getByRole("button", { name: "Save Moving to Boston" });
  fireEvent.click(save);
  expect(save).toHaveAttribute("aria-pressed", "true");
  expect(JSON.parse(localStorage.getItem("greater-boston:collection") ?? "[]")).toContain("guide:moving");
  expect(screen.getByRole("progressbar")).toHaveAttribute("value", "0");
  expect(screen.getByRole("link", { name: "Go to checklist" })).toHaveAttribute("href", "#checklist");
});

it("syncs with another tab, handles a fully skipped list and restores tasks", () => {
  render(<MovingChecklist />);
  localStorage.setItem(key, JSON.stringify(Object.fromEntries(movingTasks.map(task => [task.id, "skipped"]))));
  fireEvent(window, new StorageEvent("storage", { key }));
  expect(screen.getByRole("status")).toHaveTextContent("All tasks skipped");
  fireEvent.click(screen.getByRole("button", { name: "Restore " + movingTasks[0].title }));
  fireEvent.click(screen.getByRole("checkbox", { name: movingTasks[0].title }));
  expect(screen.getByRole("status")).toHaveTextContent("All done!");
  localStorage.clear();
  fireEvent(window, new StorageEvent("storage"));
  expect(screen.getByRole("status")).toHaveTextContent("0 of " + movingTasks.length + " done");
});

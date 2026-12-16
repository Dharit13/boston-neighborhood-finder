import "@testing-library/jest-dom";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { existsSync } from "node:fs";
import Home from "@/app/page";
import { frameCount, ribbonFrame } from "@/components/home/ribbon";
import { photos } from "@/components/home/photos";
import { getUser } from "@/lib/supabase/server";
import { guideGroups } from "@/lib/guideLinks";
import neighborhoods from "@/public/data/neighborhoods.json";

jest.mock("@/lib/supabase/server", () => ({ getUser: jest.fn() }));
jest.mock("@/lib/supabase/client", () => ({ createClient: jest.fn() }));

beforeEach(() => {
  jest.useFakeTimers();
  window.matchMedia = jest.fn().mockReturnValue({
    matches: true, addEventListener: jest.fn(), removeEventListener: jest.fn(),
  });
  window.IntersectionObserver = jest.fn().mockImplementation(() => ({
    observe: jest.fn(), disconnect: jest.fn(),
  }));
});

afterEach(() => jest.useRealTimers());

it("fills every frame with a different local image and a photographer credit", () => {
  expect(new Set(photos.map(p => p.src)).size).toBe(frameCount);
  for (const { src, credit } of photos) {
    expect(existsSync("public" + src)).toBe(true);
    expect(credit.source).toMatch(/^https?:\/\//);
    expect(credit.author).toBeTruthy();
    expect(credit.licenseUrl).toMatch(/^https?:\/\//);
  }
});

it("wraps in both directions without folding a photo through the camera", () => {
  const values = (step: number) => ribbonFrame(step).transform.slice(9, -1).split(",").map(Number);
  for (let i = -frameCount; i < frameCount; i += .125) {
    const matrix = values(i);
    const wrapped = values(i + frameCount);
    expect(Math.max(...matrix.map((n, j) => Math.abs(n - wrapped[j])))).toBeLessThan(1e-6);
    expect(matrix.every(Number.isFinite)).toBe(true);
    const x = 100 * matrix[3], y = 120 * matrix[7];
    expect(Math.min(1 + x, 1 + y, 1 + x + y)).toBeGreaterThan(0);
  }
});

it("exposes each guide and keeps the gallery and matching paths separate", async () => {
  jest.mocked(getUser).mockResolvedValueOnce(null);
  render(await Home());
  expect(screen.getByRole("banner").closest("main")).toBeNull();
  expect(screen.getByRole("contentinfo").closest("main")).toBeNull();
  expect(screen.getByRole("link", { name: "Skip to city guides" })).toHaveAttribute("href", "#discover");
  const play = screen.getByRole("button", { name: "Play photo ribbon" });
  const ribbon = screen.getByRole("group", { name: /Boston photo ribbon/ });
  expect(play.compareDocumentPosition(ribbon) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Boston", level: 1 })).toBeVisible();
  expect(screen.getByRole("link", { name: /Find my match/ })).toHaveAttribute("href", "/matchmaker");
  expect(screen.getByRole("link", { name: /Explore all/ })).toHaveAttribute("href", "/sign-in");
  const links = within(screen.getByRole("navigation", { name: "All guides" }));
  for (const group of guideGroups) {
    for (const link of group.links) {
      expect(links.getByRole("link", { name: link.label })).toHaveAttribute("href", link.href);
    }
  }
});

it("links each photo to a real neighborhood, attraction or outing and labels the hovered photo", async () => {
  render(await Home());
  const strip = within(screen.getByRole("group", { name: /Boston photo ribbon/ }));
  expect(strip.getAllByRole("link")).toHaveLength(frameCount);
  const northEnd = strip.getByRole("link", { name: "North End" });
  expect(northEnd).toHaveAttribute("href", "/neighborhood/north-end");
  expect(strip.getByRole("link", { name: "New England Aquarium" })).toHaveAttribute("href", "/guide#aquarium");
  expect(strip.getByRole("link", { name: "Coffee" })).toHaveAttribute("href", "/where-to-go#coffee");
  fireEvent.pointerEnter(northEnd, { pointerType: "mouse" });
  expect(strip.getByText("North End")).toBeVisible();
  fireEvent.pointerLeave(northEnd);
  expect(strip.queryByText("North End")).toBeNull();
  const routes = neighborhoods.map(n => "/neighborhood/" + n.id);
  const guides = screen.getAllByRole("link").filter(a => a.getAttribute("href")?.startsWith("/neighborhood/"));
  expect(guides.length).toBeGreaterThanOrEqual(15);
  for (const link of guides) expect(routes).toContain(link.getAttribute("href"));
  const footer = within(screen.getByRole("group", { name: "Neighborhood guides" }));
  expect(footer.getAllByRole("link")).toHaveLength(12);
  expect(footer.getByRole("link", { name: "Davis Square" })).toHaveAttribute("href", "/neighborhood/somerville-davis");
  const cards = within(screen.getByRole("region", { name: "Explore the city" }));
  expect(cards.getByRole("link", { name: "Fenway" })).toHaveAttribute("href", "/neighborhood/fenway-kenmore");
  expect(cards.getByRole("link", { name: /City Guide/ })).toHaveAttribute("href", "/guide");
});

it("suppresses the click after dragging a photo but accepts the next tap", async () => {
  render(await Home());
  const strip = within(screen.getByRole("group", { name: /Boston photo ribbon/ }));
  const link = strip.getByRole("link", { name: "Seaport" });
  link.setPointerCapture = jest.fn();
  const open = jest.fn((event: MouseEvent) => event.preventDefault());
  link.addEventListener("click", open);
  function gesture(distance: number) {
    for (const [type, x] of [["pointerdown", 10], ["pointermove", 10 + distance], ["pointerup", 10 + distance]] as const) {
      const event = new MouseEvent(type, { bubbles: true, clientX: x });
      fireEvent(link, Object.assign(event, { pointerId: 1, isPrimary: true }));
    }
    fireEvent.click(link, { detail: 1 });
  }
  gesture(90);
  expect(open).not.toHaveBeenCalled();
  gesture(2);
  expect(open).toHaveBeenCalledTimes(1);
});

it("starts still with reduced motion and supports stepping, playing and pausing", async () => {
  jest.mocked(getUser).mockResolvedValueOnce({ id: "local-guest" } as NonNullable<Awaited<ReturnType<typeof getUser>>>);
  render(await Home());
  expect(screen.getByRole("link", { name: /Explore all/ })).toHaveAttribute("href", "/dashboard");
  const strip = screen.getByRole("group", { name: /Boston photo ribbon/ });
  const card = strip.querySelector("img")!.parentElement!;
  const tick = () => act(() => { jest.advanceTimersByTime(100); });
  tick();
  expect(card.style.transform).toBe(ribbonFrame(0).transform);
  fireEvent.keyDown(strip, { key: "ArrowLeft" });
  tick();
  expect(card.style.transform).toBe(ribbonFrame(-1).transform);
  fireEvent.keyDown(strip, { key: "ArrowRight" });
  tick();
  expect(card.style.transform).toBe(ribbonFrame(0).transform);
  fireEvent.click(screen.getByRole("button", { name: "Play photo ribbon" }));
  tick();
  expect(card.style.transform).not.toBe(ribbonFrame(0).transform);
  fireEvent.click(screen.getByRole("button", { name: "Pause photo ribbon" }));
  const paused = card.style.transform;
  tick();
  expect(card.style.transform).toBe(paused);
});

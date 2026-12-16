import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import snapshot from "@/lib/citySeries.json";

const read = (file: string) => readFileSync(join(process.cwd(), "public/briefings", file), "utf8");

// Exercise the published HTML and scripts. Only Chart.js rendering is replaced.
function openReport(slug: string) {
  const page = new DOMParser().parseFromString(read(slug + "/index.html"), "text/html");
  const charts = new Map();
  class Chart {
    static defaults = { font: {} };
    static getChart(canvas: HTMLCanvasElement) { return charts.get(canvas); }
    constructor(canvas: HTMLCanvasElement, config: object) {
      charts.set(canvas, { ...config, resize() {} });
    }
  }
  const scripts = Array.from(page.scripts, script => {
    const src = script.getAttribute("src");
    if (!src) return script.textContent;
    if (src === "/briefings/chart.js") return "";
    return read(src.startsWith("../") ? src.slice(3) : slug + "/" + src);
  });
  runInNewContext(scripts.join("\n"), {
    document: page, window: {}, Chart, MutationObserver, requestAnimationFrame: (fn: () => void) => fn(),
  });
  page.dispatchEvent(new Event("DOMContentLoaded"));
  return page;
}

it.each(Object.keys(snapshot.series))("provides tabs, sortable headers and chart values in %s", slug => {
  const page = openReport(slug);
  const tabs = page.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  expect(tabs.length).toBeGreaterThan(1);
  tabs[0].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft" }));
  expect(tabs[tabs.length - 1].getAttribute("aria-selected")).toBe("true");
  tabs[tabs.length - 1].dispatchEvent(new KeyboardEvent("keydown", { key: "Home" }));
  expect(tabs[0].getAttribute("aria-selected")).toBe("true");
  expect(page.querySelectorAll('[role="tabpanel"]:not([hidden])')).toHaveLength(1);
  const header = page.querySelector("table[data-sortable] thead th")!;
  header.querySelector("button")!.click();
  expect(header.getAttribute("aria-sort")).toBe("ascending");
  header.querySelector("button")!.click();
  expect(header.getAttribute("aria-sort")).toBe("descending");
  const charts = page.querySelectorAll("canvas");
  expect(charts.length).toBeGreaterThan(0);
  expect(page.querySelectorAll("canvas[role=img][aria-label]")).toHaveLength(charts.length);
  expect(page.querySelectorAll("details.chart-values table")).toHaveLength(charts.length);
  expect(page.querySelector("details.chart-values tbody tr td")?.textContent).toBeTruthy();
  page.querySelectorAll("input, select").forEach(control => expect(control.getAttribute("aria-label")).toBeTruthy());
});

it("keeps the food safety category selected after its buttons are recreated", () => {
  const page = openReport("food-safety");
  const buttons = page.querySelectorAll<HTMLButtonElement>("[data-place-cat]");
  const category = buttons[1].textContent;
  buttons[1].click();
  expect(page.querySelector('[data-place-cat][aria-pressed="true"]')?.textContent).toBe(category);
});

it("labels the payroll department selector before scripts load", () => {
  const page = new DOMParser().parseFromString(read("earnings/index.html"), "text/html");
  expect(page.getElementById("earnDept")?.getAttribute("aria-label")).toBe("Department for top earners");
});

it("resets payroll sorting when a new department has different columns", async () => {
  const page = openReport("earnings");
  const heading = page.getElementById("earnHead")!;
  const table = heading.closest("table")!;
  heading.querySelector<HTMLButtonElement>("th:last-child button")!.click();
  expect(table.dataset.sortDir).toBe("asc");
  const select = page.querySelector<HTMLSelectElement>("#earnDept")!;
  select.value = "Boston Fire Department";
  select.dispatchEvent(new Event("change"));
  await Promise.resolve();
  expect(table.dataset.sortCol).toBeUndefined();
  expect(heading.querySelector("th:last-child button")?.textContent).toBe("Total");
});

// Usage: node scripts/sync-city-data.mjs /path/to/boston_public_data_analysis
// Or rebuild just the series from the bundled reports with --local.
// Publish the original interactive reports with local navigation, headings,
// source notes, accessible controls, assets and a table sort guard.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const clone = process.argv[2];
if (!clone) {
  console.error("Usage: node scripts/sync-city-data.mjs <path-to-clone> | --local");
  process.exit(1);
}

const site = fileURLToPath(new URL("../", import.meta.url));
const snapshotFile = join(site, "lib/citySeries.json");
const local = clone === "--local";
const git = (...args) => execFileSync("git", args, { cwd: clone, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
// Resolve HEAD once so every output comes from the same revision, regardless of local edits.
const previous = local && JSON.parse(readFileSync(snapshotFile, "utf8"));
const [commit, timestamp] = local ? [previous.commit, previous.asOf]
  : git("log", "-1", "--format=%H%n%cI", "HEAD").trim().split("\n");
const read = path => local ? readFileSync(join(site, "public/briefings", path), "utf8") : git("show", commit + ":docs/" + path);
const fields = {
  "311": ["volume",
    ["sanitation", "Sanitation & streets"], ["parking", "Parking & vehicles"], ["road", "Road defects"]],
  crime: ["volume",
    ["service", "Non-crime service"], ["property", "Property incidents"], ["mv", "Crashes & traffic"]],
  fire: ["volume",
    ["service", "Service calls"], ["falseAlarms", "False alarms"], ["fires", "Fires"]],
  "food-safety": ["inspections",
    ["fails", "Failed inspections"], ["failRate", "Failure rate", "percent"], ["codedTakeout", "Takeout inspections"]],
  earnings: ["payrollNominal",
    ["headcount", "Employees paid"], ["median", "Median pay", "thousands"], ["payrollReal", "Payroll in 2024 dollars", "billions"]],
  "public-works": ["tickets",
    ["trash", "Trash storage"], ["weeds", "Overgrown weeds"], ["snow", "Sidewalk snow & ice"]],
  "building-permits": ["permits",
    ["valuation", "Declared value", "usd"], ["shortForm", "Short-form permits"], ["electrical", "Electrical permits"]],
  "vision-zero": ["crashes",
    ["mv", "Motor vehicle"], ["ped", "Pedestrian"], ["bike", "Bicycle"]],
};

function seriesFor(slug, data) {
  // Only read direct properties of the published object. District breakdowns
  // reuse names such as "service" and "property" with the same number of years.
  const source = ts.createSourceFile("data.js", data, ts.ScriptTarget.Latest);
  const object = source.statements[0]?.expression?.right;
  if (!object || !ts.isObjectLiteralExpression(object) || source.parseDiagnostics.length) {
    throw new Error("Invalid report data for " + slug);
  }
  function array(key) {
    const field = object.properties.find(p => p.name?.text === key);
    if (!field || !ts.isArrayLiteralExpression(field.initializer)) throw new Error(slug + " is missing " + key);
    return JSON.parse(field.initializer.getText(source));
  }
  const years = array("years").map(Number);
  if (!years.length || years.some((year, i) => !Number.isInteger(year) || year < 1900 || year <= years[i - 1])) {
    throw new Error("Invalid years for " + slug);
  }
  function annual(key) {
    const numbers = array(key);
    if (numbers.length !== years.length || !numbers.every(Number.isFinite)) {
      throw new Error("Invalid annual series for " + slug + "." + key);
    }
    return numbers;
  }
  const [primary, ...measures] = fields[slug];
  const indicators = measures.map(([key, label, unit = "count"]) => ({ label, unit, values: annual(key) }));
  return { years, values: annual(primary), indicators };
}

function prepareReport(slug, html, years) {
  const labels = {
    "311": "311 requests", "vision-zero": "Street safety", "food-safety": "Food safety",
    "building-permits": "Building permits", "public-works": "Public works",
    earnings: "City payroll", fire: "Fire department", crime: "Police reports",
  };
  const headings = {
    "311": "Boston 311 service requests", "vision-zero": "Street safety in Boston",
    "food-safety": "Food safety inspections", "building-permits": "Building permits and zoning appeals",
    "public-works": "Public works violations", earnings: "City of Boston payroll",
    fire: "Fire department responses", crime: "Boston police incident reports",
  };
  // A native popover supports keyboard navigation, Escape and outside clicks.
  const page = html
    .replace('<select id="earnDept">', '<select id="earnDept" aria-label="Department for top earners">')
    .replace(/<h1>[^<]+<\/h1>\s*<p class="subtitle">([\s\S]*?)<\/p>/, (_, original) => {
      const coverage = original.trim()
        .replace("2020 is COVID.", "The pandemic disrupted the 2020 figures.")
        .replace("We are busier. Boston is not burning more. ", "")
        .replace("A parallel NEW SYSTEM file starts October 2025 — do not add the two.",
          "The new system overlaps with the legacy records from October 2025. Adding them would count some requests twice.");
      return '<h1>' + headings[slug] + '</h1>\n  <div class="report-meta"><span>Complete years ' +
        years[0] + '–' + years.at(-1) + '</span><details><summary>Sources and coverage</summary>' +
        '<p class="subtitle">' + coverage + '</p></details></div>';
    })
    .replace(/<p class="tab-blurb">(?:Five|Six|Seven) findings\. Numbers a reader can take into a meeting\.<\/p>/, "")
    .replace("Numbers a reader can take into a meeting. Re-audited", "Payroll records reviewed")
    .replace("We are still busy. Boston is not more violent.", "Boston police recorded fewer incidents in 2025 than in 2016.")
    .replace("2020 is COVID: fewer reports, more shootings — do not use it as the before picture.", "Pandemic disruptions make 2020 a poor baseline.")
    .replace("D4 took the volume lead; B2 still owns the guns.", "District D4 recorded the most reports. See the district breakdown for shooting data.")
    .replace("We are busier. Boston is not burning more.", "Fire department responses rose as the number of fires fell.")
    .replace("The live Public Works event dump is Code Enforcement tickets, mostly trash storage.", "Most public works tickets concern trash storage.")
    .replace("The event clock for this briefing is unique Code Enforcement tickets", "This report counts individual code enforcement tickets")
    .replace("Collapsed food inspections were", "The city recorded")
    .replace("Five findings. The live Public Works event file is tickets, not repairs.", "The city records code enforcement tickets separately from repairs.")
    .replace('href="./"', 'href="/briefings/' + slug + '/index.html"')
    .replaceAll(/href="\.\.\/([\w-]+)\/"/g, 'href="/briefings/$1/index.html"')
    .replace(/<div class="nav">\s*<a href="\.\.\/">All analyses<\/a>([\s\S]*?)<\/div>/, (_, links) => {
      const options = Object.entries(labels).map(([id, title]) => {
        const href = "/briefings/" + id + "/index.html";
        if (!links.includes('href="' + href + '"')) throw new Error("Missing report link for " + id);
        return `<a href="${href}"${id === slug ? ' aria-current="page"' : ""}>${title}</a>`;
      });
      return `<nav class="nav" aria-label="Report navigation">
    <a href="/data#${slug}" aria-label="Boston City Data"><span>Boston </span>City Data</a>
    <a href="/guide">City Guide</a>
    <button type="button" popovertarget="report-index">Reports</button>
    <div id="report-index" popover>
      ${options.join("\n      ")}
    </div>
  </nav>`;
    })
    .replace(/src="https:\/\/cdn\.jsdelivr\.net\/npm\/chart\.js@[^"]+"/, 'src="/briefings/chart.js"')
    .replace('<div class="wrap">', '<div class="wrap">\n  <a class="skip-report" href="#report">Skip to report</a>')
    .replace("<h1>", '<main id="report" tabindex="-1">\n  <h1>')
    .replace(/<\/div>\s*(?=<script src="\/briefings\/chart\.js">)/, "  </main>\n</div>\n")
    .replace("</body>", '<script src="../assets/report-controls.js"></script>\n</body>')
    .replace("</head>", '<link rel="stylesheet" href="/report-theme.css">\n</head>');
  const required = ["/data#" + slug, "/guide", "/report-theme.css", "/briefings/chart.js", "../assets/report-controls.js", "#report",
    ...Object.keys(fields).map(id => "/briefings/" + id + "/index.html")];
  if (!page.includes('<main id="report"') || !page.includes("</main>") ||
      required.some(url => !page.includes('"' + url + '"')) || /<iframe\b|<script\b[^>]+src="https?:/i.test(page)) {
    throw new Error("Review changed report template for " + slug);
  }
  return page;
}

// Validate all source files first, so a missing field or renamed directory
// won't leave a mixture of old and new reports.
const outputs = new Map();
const series = {};
for (const slug of Object.keys(fields)) {
  const data = read(slug + "/data.js");
  series[slug] = seriesFor(slug, data);
  if (local) continue;
  outputs.set(slug + "/data.js", data);
  outputs.set(slug + "/index.html", prepareReport(slug, read(slug + "/index.html"), series[slug].years));
}
if (!local) {
  outputs.set("assets/style.css", read("assets/style.css"));
  // The upstream MutationObserver runs after the synchronous sort ends.
  // Skip DOM writes for already sorted rows to prevent a self-triggering loop.
  outputs.set("assets/ui.js", read("assets/ui.js").replace(
    "  rows.forEach((r) => tbody.appendChild(r.tr));",
    "  if (rows.some((r, i) => r.idx !== i)) rows.forEach((r) => tbody.appendChild(r.tr));",
  ));
}
for (const [file, bytes] of outputs) {
  const path = join(site, "public/briefings", file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, bytes);
}
const snapshot = { commit, asOf: timestamp.slice(0, 10), series };
writeFileSync(snapshotFile, JSON.stringify(snapshot, null, 2) + "\n");
console.log("Imported " + Object.keys(series).length + " reports from " + commit);

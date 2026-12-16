// Local enhancements load after the imported scripts. Keep these separate from
// upstream ui.js, which is replaced on every city data sync.
document.addEventListener("DOMContentLoaded", () => {
  const list = document.querySelector(".tabs");
  const tabs = Array.from(list.querySelectorAll(".tab-btn"));
  list.setAttribute("role", "tablist");
  list.setAttribute("aria-label", "Report sections");
  function select(active) {
    tabs.forEach(tab => {
      const selected = active === tab;
      tab.tabIndex = selected ? 0 : -1;
      tab.setAttribute("aria-selected", String(selected));
      document.getElementById(tab.dataset.tab).hidden = !selected;
    });
  }
  tabs.forEach((tab, index) => {
    const panel = document.getElementById(tab.dataset.tab);
    tab.id = "tab-" + panel.id;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panel.id);
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.tabIndex = 0;
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", event => {
      const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 :
        event.key === "ArrowRight" ? (index + 1) % tabs.length :
        event.key === "ArrowLeft" ? (index + tabs.length - 1) % tabs.length : -1;
      if (next < 0) return;
      event.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    });
  });
  select(list.querySelector(".active"));

  // Native buttons drive the imported sort handler through click bubbling.
  // Payroll rebuilds its header when the selected department changes.
  document.querySelectorAll("table[data-sortable] thead").forEach(head => {
    function addButtons() {
      head.querySelectorAll("th").forEach(header => {
        if (header.querySelector("button")) return;
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = header.textContent.trim() || "Category";
        button.setAttribute("aria-label", "Sort by " + button.textContent);
        header.scope = "col";
        header.replaceChildren(button);
      });
    }
    addButtons();
    if (head.id === "earnHead") {
      new MutationObserver(addButtons).observe(head, { childList: true });
      // A department can add or remove the Unit column. Start each new
      // ranking in its published order before the imported handler rebuilds it.
      document.getElementById("earnDept").addEventListener("change", () => {
        const table = head.closest("table");
        delete table.dataset.sortCol;
        delete table.dataset.sortDir;
      }, { capture: true });
    }
  });
  const labels = {
    deptQ: "Filter departments by name", earnQ: "Filter departments for top earners",
    hireQ: "Filter departments for hiring",
    otQ: "Filter departments for overtime",
  };
  Object.entries(labels).forEach(([id, label]) => document.getElementById(id)?.setAttribute("aria-label", label));

  // Selecting a category rebuilds all the food safety filter buttons.
  function markFilters() {
    document.querySelectorAll(".year-btn").forEach(button => {
      button.setAttribute("aria-pressed", String(button.classList.contains("active")));
    });
  }
  markFilters();
  document.querySelectorAll(".year-btns").forEach(group => {
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", group.id === "placeYearBtns" ? "Inspection year" : "Food category");
    group.addEventListener("click", event => {
      markFilters();
      if (event.target.hasAttribute("data-place-cat")) group.querySelector(".active")?.focus({ preventScroll: true });
    });
  });

  // Keep exact values available without decoding colors or hovering over a point.
  document.querySelectorAll(".chart-box canvas").forEach(canvas => {
    const box = canvas.parentElement;
    let heading = box.previousElementSibling;
    while (heading && !heading.matches("h2, h3")) heading = heading.previousElementSibling;
    const title = heading?.textContent.trim() || "Report chart";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", title);
    const chart = typeof Chart !== "undefined" && Chart.getChart(canvas);
    if (!chart) return;
    const { labels, datasets } = chart.data;
    const details = document.createElement("details");
    details.className = "chart-values";
    const summary = document.createElement("summary");
    summary.textContent = "View chart data";
    summary.setAttribute("aria-label", "View chart data for " + title);
    const table = document.createElement("table");
    table.setAttribute("aria-label", title);
    table.tabIndex = 0;
    function cell(row, tag, value, scope) {
      const element = document.createElement(tag);
      if (scope) element.scope = scope;
      element.textContent = value;
      row.append(element);
    }
    const header = table.createTHead().insertRow();
    cell(header, "th", labels.every(label => /^\d{4}$/.test(label)) ? "Year" : "Category", "col");
    datasets.forEach(series => cell(header, "th", series.label || "Value", "col"));
    const body = table.createTBody();
    labels.forEach((label, i) => {
      const row = body.insertRow();
      cell(row, "th", label, "row");
      datasets.forEach(series => {
        const value = series.data[i];
        cell(row, "td", value == null ? "—" : value.toLocaleString("en-US", { maximumFractionDigits: 12 }));
      });
    });
    details.append(summary, table);
    box.after(details);
  });
}, { once: true });

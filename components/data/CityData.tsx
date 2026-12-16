"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/gallery/Artwork";
import FilterSelect from "@/components/gallery/FilterSelect";
import { useGuideHash } from "@/components/guide/useGuideHash";
import { topics } from "@/lib/cityTopics";
import SaveButton from "@/components/saved/SaveButton";
import snapshot from "@/lib/citySeries.json";
import s from "./Data.module.css";

const { series } = snapshot;
type Topic = typeof topics[number];
type Measure = { label: string; unit: string; values: number[] };
const options = topics.map(({ id, title }) => ({ value: id, label: title }));
const number = new Intl.NumberFormat("en-US");
const percent = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1, signDisplay: "exceptZero" });

function format(value: number, unit: string, exact = false) {
  if (unit === "percent") return value.toFixed(1) + "%";
  if (unit === "billions") return "$" + value.toFixed(2) + "B";
  if (unit === "usd") return exact ? "$" + number.format(value) : "$" + (value / 1e9).toFixed(2) + "B";
  if (unit === "thousands") return "$" + number.format(Math.round(value * 1000));
  return number.format(value);
}

function change(values: number[], i: number, unit = "count") {
  if (!i) return null;
  if (unit === "percent") {
    const points = values[i] - values[i - 1];
    return (points > 0 ? "+" : "") + points.toFixed(1) + " pp";
  }
  return values[i - 1] ? percent.format(values[i] / values[i - 1] - 1) : null;
}

function asCSV(years: number[], measures: Measure[]) {
  const headers = measures.map(({ label, unit }) => {
    const key = label.toLowerCase().replace(/ & /g, " and ").replace(/[^a-z0-9]+/g, "_");
    return key + (unit === "count" ? "" : unit === "percent" ? "_percent" : "_usd");
  });
  const rows = years.map((year, i) => [year, ...measures.map(({ unit, values }) => {
    if (unit === "billions" || unit === "thousands") return Math.round(values[i] * (unit === "billions" ? 1e9 : 1000));
    return values[i];
  })]);
  return "data:text/csv;charset=utf-8," + encodeURIComponent([["year", ...headers], ...rows].map(row => row.join(",")).join("\r\n"));
}

function ReportIndex({ current, reveal }: { current: Topic; reveal: () => void }) {
  return (
    <nav className={s.index} aria-label="Public data topics">
      <div className={s.columns}><h2>All reports</h2><span>Annual change</span></div>
      {topics.map(topic => {
        const { years, values } = series[topic.id];
        const i = values.length - 1;
        const delta = change(values, i);
        const min = Math.min(...values);
        const range = Math.max(...values) - min || 1;
        const points = values.map((v, j) => [j * 74 / i, 23 - 20 * (v - min) / range].join(","));
        return (
          <a key={topic.id} href={"#" + topic.id} aria-current={topic === current ? "location" : undefined} onClick={reveal}
            aria-label={topic.title} title={years[i] + " vs " + years[i - 1] + " · " + delta}>
            <span>{topic.title}</span>
            <svg width="78" height="27" viewBox="-2 -1 78 27" aria-hidden="true">
              <polyline points={points.join(" ")} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
            <span>{delta}</span>
          </a>
        );
      })}
      <p>2025 vs 2024, except fire responses (2024 vs 2023).</p>
    </nav>
  );
}

// Rounded ticks leave some space above the highest recorded year.
function scale(values: number[]) {
  const smallest = Math.min(...values);
  const largest = Math.max(...values);
  const interval = (largest - smallest || largest || 1) / 4;
  const power = 10 ** Math.floor(Math.log10(interval));
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(n => n * power >= interval)! * power;
  const bottom = Math.floor(smallest / step);
  const top = Math.ceil(largest / step);
  const ticks = Array.from({ length: top - bottom + 1 }, (_, i) => (bottom + i) * step);
  const y = (v: number) => 100 * (top - v / step) / (top - bottom);
  return { ticks, y };
}

const shortNumber = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 });

function axis(value: number, unit: string) {
  if (unit === "percent") return number.format(value) + "%";
  if (unit === "billions") return "$" + number.format(value) + "B";
  if (unit === "thousands") return "$" + number.format(value) + "K";
  return (unit === "usd" ? "$" : "") + shortNumber.format(value);
}

type ChartProps = {
  years: number[]; measure: Measure; index: number; year: number; selectedYear: React.Ref<HTMLButtonElement>;
  select: (i: number) => void; preview: (i: number | null) => void;
};

function Chart({ years, measure, index, year: selected, selectedYear, select, preview }: ChartProps) {
  const { label, unit, values } = measure;
  const { ticks, y } = scale(values);
  const x = (i: number) => i * 100 / (years.length - 1);
  const points = values.map((v, i) => x(i) + "," + y(v)).join(" ");
  return (
    <div className={s.plot} role="group" aria-label="Select a year" onPointerLeave={() => preview(null)}>
      {ticks.map(value => <span key={value} className={s.gridline} style={{ top: y(value) + "%" }}>
        <span>{axis(value, unit)}</span>
      </span>)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="series-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity=".2" />
          <stop offset="100%" stopColor="currentColor" stopOpacity=".01" />
        </linearGradient></defs>
        <polygon points={"0,100 " + points + " 100,100"} fill="url(#series-fill)" />
        <polyline points={points} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      {years.map((year, i) => (
        <button key={year} ref={selected === i ? selectedYear : null} tabIndex={selected === i ? 0 : -1}
          data-active={index === i} aria-pressed={selected === i} aria-label={year + ", " + format(values[i], unit, true) + " " + label}
          style={{ left: x(i) + "%", width: x(1) + "%" }}
          onPointerMove={e => { if (e.pointerType === "mouse") preview(i); }}
          onClick={() => select(i)} onFocus={() => select(i)}
          onKeyDown={event => {
            const next = event.key === "Home" ? event.currentTarget.parentElement?.querySelector("button") :
              event.key === "End" ? event.currentTarget.parentElement?.lastElementChild :
              event.key === "ArrowRight" ? event.currentTarget.nextElementSibling :
              event.key === "ArrowLeft" ? event.currentTarget.previousElementSibling : null;
            if (next instanceof HTMLButtonElement) { event.preventDefault(); next.focus(); }
          }}>
          <i style={{ top: y(values[i]) + "%" }} />
          <small data-sparse={i !== years.length - 1 && (i % 2 === 1 || i === years.length - 2)}>{year}</small>
        </button>
      ))}
    </div>
  );
}

function Trend({ topic, reveal }: { topic: Topic; reveal: () => void }) {
  const { id, title, metric, note } = topic;
  const { years, values, indicators } = series[id];
  const [table, setTable] = useState(false);
  const total = { label: id === "earnings" ? "Nominal payroll" : metric, unit: id === "earnings" ? "billions" : "count", values };
  const measures = [total, ...indicators];

  return (
    <section className={s.trend} aria-label={title}>
      <div className={s.head}>
        <h2>{title}</h2>
        <div className={s.mobile}>
          <FilterSelect label="Choose a report" options={options} appearance="paper" value={id}
            onChange={slug => { reveal(); window.location.hash = slug; }} />
        </div>
        <div className={s.controls}>
          <div className={s.modes} role="group" aria-label="Display">
            <button aria-label="Chart" title="Chart" aria-pressed={!table} onClick={() => { reveal(); setTable(false); }}>
              <Icon name="chart" size={18} /><span>Chart</span>
            </button>
            <button aria-label="Table" title="Table" aria-pressed={table} onClick={() => { reveal(); setTable(true); }}>
              <Icon name="list" size={18} /><span>Table</span>
            </button>
          </div>
          <a className={s.csv} aria-label="CSV" title="Download all annual figures" download={"boston-" + id + ".csv"}
            href={asCSV(years, measures)}>CSV <Icon name="south" size={16} /></a>
        </div>
      </div>
      <ReportBody key={id} topic={topic} table={table} measures={measures} reveal={reveal} />
      <div className={s.note}>
        <p>{note}</p>
        <div className={s.reportLinks}>
          <a href={"/briefings/" + id + "/index.html"}>Open full report <Icon name="right" size={18} /></a>
          <SaveButton item={{ id: "data:" + id, title, href: "/data#" + id, category: "City Data" }}/>
        </div>
      </div>
    </section>
  );
}

function ReportBody({ topic, table, measures, reveal }: {
  topic: Topic; table: boolean; measures: Measure[]; reveal: () => void;
}) {
  const { id, title, metric } = topic;
  const { years, indicators } = series[id];
  const [year, setYear] = useState(years.length - 1);
  const [hover, setHover] = useState<number | null>(null);
  const [detail, setDetail] = useState<Measure | null>(null);
  const selectedYear = useRef<HTMLButtonElement>(null);
  const index = hover ?? year;
  const measure = detail ?? measures[0];
  const delta = change(measure.values, index, measure.unit);

  return table ? (
    <div className={s.table} tabIndex={0} role="region" aria-label={title + " by year"}>
      <table>
        <thead><tr><th scope="col">Year</th>{measures.map(field => <th scope="col" key={field.label}>{field.label}</th>)}</tr></thead>
        <tbody>{years.map((y, i) => (
          <tr key={y} data-active={i === year}><th scope="row">{y}</th>
            {measures.map(field => <td key={field.label}>{format(field.values[i], field.unit, true)}</td>)}
          </tr>
        )).reverse()}</tbody>
      </table>
    </div>
  ) : <>
    <div className={s.measure} role="status" aria-atomic="true">
      <strong>{format(measure.values[index], measure.unit)}</strong>
      <div>
        <span>{detail ? detail.label : metric} in {years[index]}</span>
        <span>{delta ? <><b>{delta}</b> vs {years[index - 1]}</> : "First year in series"}</span>
      </div>
      {detail && <button aria-label="Show total" onClick={() => { setDetail(null); selectedYear.current?.focus(); }}><Icon name="left" size={16} />Total</button>}
    </div>
    <Chart years={years} year={year} selectedYear={selectedYear} index={index} measure={measure} preview={setHover}
      select={i => { setHover(null); setYear(i); }} />
    <div className={s.figures} role="group" aria-label={"Supporting figures for " + years[index]}>
      {indicators.map(item => (
        <button key={item.label} aria-pressed={detail === item} onClick={() => {
          reveal();
          setHover(null);
          setDetail(detail === item ? null : item);
        }}>
          <span>{item.label} <Icon name="chart" size={15} /></span>
          <strong>{format(item.values[index], item.unit)}</strong>
        </button>
      ))}
    </div>
  </>;
}

export default function CityData() {
  const hash = useGuideHash();
  const current = topics.find(topic => topic.id === hash) ?? topics[0];
  const reports = useRef<HTMLDivElement>(null);
  function reveal() {
    const content = reports.current;
    if (content && content.getBoundingClientRect().top < parseFloat(getComputedStyle(content).scrollMarginTop)) {
      content.scrollIntoView({ block: "start" });
    }
  }
  return (
    <div className={s.content} ref={reports}>
      <Trend topic={current} reveal={reveal} />
      <ReportIndex current={current} reveal={reveal} />
    </div>
  );
}

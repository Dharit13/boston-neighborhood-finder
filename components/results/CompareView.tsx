import { MBTA_LINE_NAME } from "@/lib/mbtaLines";
import styles from "./ShortlistNavigation.module.css";
import type { ScoredNeighborhood, UserInput } from "@/lib/types";

interface Props {
  items: ScoredNeighborhood[];
  livingArrangement: UserInput["livingArrangement"];
  onRemove: (id: string) => void;
  onClear?: () => void;
}

function CellHighlight({
  values,
  index,
  higherIsBetter,
}: {
  values: (number | null)[];
  index: number;
  higherIsBetter: boolean;
}) {
  const nums = values.filter((v): v is number => v !== null);
  if (new Set(nums).size < 2) return null;
  const best = higherIsBetter ? Math.max(...nums) : Math.min(...nums);
  if (values[index] === best) {
    return (
      <span className="ml-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#EDF4F8] text-[#1B4965]">
        Best
      </span>
    );
  }
  return null;
}

export default function CompareView({
  items,
  livingArrangement,
  onRemove,
  onClear,
}: Props) {
  if (items.length < 2) return null;

  const rentLabel =
    livingArrangement === "own-room" || livingArrangement === "shared-room"
      ? "Rent (share)"
      : "Monthly Rent";

  const rows: {
    label: string;
    values: (string | number)[];
    rawValues?: (number | null)[];
    higherIsBetter?: boolean;
  }[] = [
    {
      label: "Match Score",
      values: items.map((i) => `${Math.round(i.matchScore)}%`),
      rawValues: items.map((i) => i.matchScore),
      higherIsBetter: true,
    },
    {
      label: rentLabel,
      values: items.map((i) => `$${i.perPersonRent.toLocaleString()}/mo`),
      rawValues: items.map((i) => i.perPersonRent),
      higherIsBetter: false,
    },
    {
      label: "% of Pay",
      values: items.map((i) => `${i.rentPercent}%`),
      rawValues: items.map((i) => i.rentPercent),
      higherIsBetter: false,
    },
    {
      label: "T Commute",
      values: items.map((i) =>
        i.commuteMinutes !== null ? `~${i.commuteMinutes} min` : "—"
      ),
      rawValues: items.map((i) => i.commuteMinutes),
      higherIsBetter: false,
    },
    {
      label: "Safety",
      values: items.map((i) => `${i.scores.safety}/100`),
      rawValues: items.map((i) => i.scores.safety),
      higherIsBetter: true,
    },
    {
      label: "Walk Score",
      values: items.map((i) => `${i.neighborhood.walkScore}`),
      rawValues: items.map((i) => i.neighborhood.walkScore),
      higherIsBetter: true,
    },
    {
      label: "Transit Score",
      values: items.map((i) => `${i.neighborhood.transitScore}`),
      rawValues: items.map((i) => i.neighborhood.transitScore),
      higherIsBetter: true,
    },
    {
      label: "MBTA Lines",
      values: items.map(
        (i) =>
          i.neighborhood.mbtaLines.map((l) => MBTA_LINE_NAME[l]).join(", ") || "—"
      ),
    },
  ];

  return (
    <section className="rounded-xl border border-[#E8E8E5] bg-[#F7F7F5] p-3 sm:p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <h2 className="text-base font-bold text-[#1D1F21]">
          Compare neighborhoods ({items.length})
        </h2>
        {onClear && (
          <button
            type="button"
            onClick={onClear}
            className="shrink-0 min-h-9 text-sm font-semibold text-[#5C6166] hover:text-[#1D1F21]"
          >
            Clear all
          </button>
        )}
      </div>

      <div id="comparison-table" className="overflow-x-auto" role="region" aria-label="Neighborhood comparison" tabIndex={0}>
        <table aria-label="Compare neighborhoods" data-count={items.length}
          className={`${styles.comparison} w-full text-sm border-collapse`}>
          <thead>
            <tr className="border-b border-[#E8E8E5]">
              <th scope="col" className="text-left py-2 pr-4 text-xs font-semibold text-[#5C6166] w-32">
                Metric
              </th>
              {items.map((item) => (
                <th
                  key={item.neighborhood.id}
                  scope="col"
                  className="text-left py-2 px-3 min-w-[145px]"
                >
                  <div className="flex items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/images/neighborhoods/${item.neighborhood.id}.jpg`}
                      alt=""
                      className="neighborhood-photo w-7 h-7 rounded-md object-cover flex-shrink-0"
                    />
                    <span className="text-sm font-semibold text-[#1D1F21]">
                      {item.neighborhood.name}
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${item.neighborhood.name} from comparison`}
                      onClick={() => onRemove(item.neighborhood.id)}
                      className="text-[#5C6166] hover:text-[#B42318] ml-auto min-w-8 min-h-8 text-lg"
                    >
                      &times;
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E8E5] text-sm">
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="py-2 pr-4 text-left font-medium text-[#5C6166]">
                  {row.label}
                </th>
                {row.values.map((value, idx) => (
                  <td
                    key={idx}
                    className="py-2 px-3 font-semibold text-[#1D1F21]"
                  >
                    {value}
                    {row.rawValues && row.higherIsBetter !== undefined && (
                      <CellHighlight
                        values={row.rawValues}
                        index={idx}
                        higherIsBetter={row.higherIsBetter}
                      />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

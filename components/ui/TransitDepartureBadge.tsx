import type { MbtaLine } from "@/lib/types";
import { MBTA_LINE_HEX, MBTA_LINE_NAME } from "@/lib/mbtaTransit";

interface BadgeProps {
  line: MbtaLine;
  stationName: string;
  walkMinutes?: number;
  compact?: boolean;
  actionLabel?: string;
  /** If true, renders as an external <a> linking directly to the official MBTA line schedule */
  linkToMbta?: boolean;
}

/** Official MBTA schedule URL for a given transit line */
export function getMbtaOfficialUrl(line?: MbtaLine): string {
  switch (line) {
    case "red":
      return "https://www.mbta.com/schedules/Red/line";
    case "orange":
      return "https://www.mbta.com/schedules/Orange/line";
    case "green":
      return "https://www.mbta.com/schedules/Green/line";
    case "blue":
      return "https://www.mbta.com/schedules/Blue/line";
    case "silver":
      return "https://www.mbta.com/schedules/silver";
    case "bus":
      return "https://www.mbta.com/schedules/bus";
    case "ferry":
      return "https://www.mbta.com/schedules/ferry";
    default:
      return "https://www.mbta.com/schedules/subway";
  }
}

const SHORT_LINE_CODE: Record<MbtaLine, string> = {
  red: "RL",
  orange: "OL",
  green: "GL",
  blue: "BL",
  silver: "SL",
  bus: "BUS",
  ferry: "FRY",
};

/**
 * Clean Swiss / Halvor-aesthetic MBTA transit indicator:
 * Official line-colored pill dot + subtle live radar pulse + station name + walk time
 * (replaces cartoon train clipart so transit pills match the architectural UI).
 */
export default function TransitDepartureBadge({
  line,
  stationName,
  walkMinutes,
  compact = false,
  actionLabel,
  linkToMbta = false,
}: BadgeProps) {
  const hex = MBTA_LINE_HEX[line] || "#111111";
  const pillColor = line === "bus" ? "#D97706" : hex;

  const inner = (
    <>
      {/* Official MBTA Line Color Pill with Subtle Live Departure Pulse */}
      <span
        className="relative inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-tight text-white flex-shrink-0"
        style={{ backgroundColor: pillColor }}
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
        </span>
        {SHORT_LINE_CODE[line]}
      </span>

      {actionLabel && (
        <span className="text-[10px] font-mono uppercase tracking-wider text-[#767676]">
          {actionLabel}
        </span>
      )}

      <span className="font-medium text-[#111111] truncate max-w-[155px]">
        {stationName}
      </span>

      {walkMinutes !== undefined && (
        <span className="text-[#767676] flex-shrink-0">
          · ~{walkMinutes}m walk
        </span>
      )}

      {linkToMbta && (
        <span className="text-[#767676] text-[10px] flex-shrink-0">↗</span>
      )}
    </>
  );

  const baseClass = `inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white ${
    compact ? "px-2 py-0.5 text-[11px]" : "px-3 py-1 text-xs"
  }`;

  if (linkToMbta) {
    return (
      <a
        href={getMbtaOfficialUrl(line)}
        target="_blank"
        rel="noopener noreferrer"
        title={`View official ${MBTA_LINE_NAME[line]} schedule on MBTA.com`}
        className={`${baseClass} hover:border-[#111111] transition-colors`}
      >
        {inner}
      </a>
    );
  }

  return (
    <span
      title={`${MBTA_LINE_NAME[line]} — ${stationName}${
        walkMinutes ? ` (~${walkMinutes} min walk)` : ""
      }`}
      className={baseClass}
    >
      {inner}
    </span>
  );
}

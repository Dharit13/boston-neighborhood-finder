import type { MbtaLine } from "@/lib/types";
import LineBadges from "./LineBadges";

/** Official MBTA schedule URL for a given transit line */
export function getMbtaOfficialUrl(line?: MbtaLine): string {
  switch (line) {
    case "red":
      return "https://www.mbta.com/schedules/Red/line";
    case "mattapan":
      return "https://www.mbta.com/schedules/Mattapan/line";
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

interface BadgeProps {
  lines: MbtaLine[];
  stationName: string;
  walkMinutes?: number;
  compact?: boolean;
  actionLabel?: string;
}

export default function TransitDepartureBadge({
  lines,
  stationName,
  walkMinutes,
  compact = false,
  actionLabel,
}: BadgeProps) {
  return (
    <span className={`inline-flex min-w-0 items-center gap-1.5 rounded-full border border-[#e5e5e5] bg-white ${
      compact ? "px-2 py-1 text-xs" : "px-3 py-1.5 text-[13px]"
    }`}>
      <LineBadges lines={lines} />
      {actionLabel && <span className="text-[10px] uppercase tracking-wider text-[#666]">{actionLabel}</span>}
      <span className="font-medium text-[#111] truncate" title={stationName}>{stationName}</span>
      {walkMinutes !== undefined && (
        <span className="text-[#666] shrink-0">· ~{walkMinutes}m walk</span>
      )}
    </span>
  );
}

import { lineTextColor, MBTA_LINE_HEX, MBTA_LINE_NAME } from "@/lib/mbtaLines";
import type { MbtaLine } from "@/lib/types";
import styles from "./LineBadges.module.css";

const codes: Record<MbtaLine, string> = {
  red: "RL", orange: "OL", green: "GL", blue: "BL", silver: "SL",
  mattapan: "M", bus: "BUS", ferry: "F",
};

export default function LineBadges({ lines }: { lines: MbtaLine[] }) {
  return (
    <span className={styles.badges}>
      {lines.map(line => (
        <span key={line} role="img" className={styles.badge} data-line={line}
          aria-label={MBTA_LINE_NAME[line]} title={MBTA_LINE_NAME[line]}
          style={{ backgroundColor: MBTA_LINE_HEX[line], color: lineTextColor(line) }}>
          {codes[line]}
        </span>
      ))}
    </span>
  );
}

import Image from "next/image";
import styles from "./Brand.module.css";

const symbols = {
  care: <path d="M20.6 11a5.6 5.6 0 0 0-8.6-7 5.6 5.6 0 0 0-8.6 7M3 14h4l2-4 3.4 7 2.1-5H22M7.4 17 12 21l5.2-5" />,
  phone: <path d="M6 3H4a2 2 0 0 0-2 2c0 8.9 8.1 17 17 17a2 2 0 0 0 2-2v-3.1a1 1 0 0 0-.7-1l-4.1-1.1a1 1 0 0 0-1 .3l-2 2a15 15 0 0 1-6.3-6.3l2-2a1 1 0 0 0 .3-1L8.1 3.7a1 1 0 0 0-1-.7Z" />,
  compass: <><circle cx="12" cy="12" r="9.5"/><path d="m16.6 7.4-2.8 6.4-6.4 2.8 2.8-6.4z"/></>,
  chart: <path d="M3 3v18h18M8 16v-5m5 5V5m5 11V8" />,
  newspaper: <path d="M6 5H2v14a2 2 0 0 0 4 0V3h16v16a2 2 0 0 1-2 2H4m6-14h8m-8 4h3v5h-3zm7 0h1m-1 5h1" />,
  graduation: <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v5c3 3 9 3 12 0v-5m4-2v7" />,
  list: <path d="M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13" />,
  map: <path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3V5Zm7-3v17m6-14v17" />,
  ticket: <path d="M4 5h16a2 2 0 0 1 2 2v2.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2.5a2.5 2.5 0 0 0 0-5V7a2 2 0 0 1 2-2ZM15 5v2m0 4v2m0 4v2" />,
  trophy: <path d="M6 3h12v5a6 6 0 0 1-12 0V3ZM6 5H2v1a5 5 0 0 0 5 5m11-6h4v1a5 5 0 0 1-5 5m-5 3v3m-4 4h8m-7 0v-1a3 3 0 0 1 6 0v1" />,
  sliders: <><path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/></>,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></>,
  left: <path d="M20 12H4m7-7-7 7 7 7"/>,
  right: <path d="M4 12h16m-7-7 7 7-7 7"/>,
  south: <path d="M12 4v16m-7-7 7 7 7-7"/>,
  search: <><circle cx="10.5" cy="10.5" r="6.8" /><path d="m16 16 5 5" /></>,
  bookmark: <path d="M6 5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4z" />,
  arrow: <path d="M5.5 18.5 18 6M6 6h12v12" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  down: <path d="m6 9 6 6 6-6" />,
  all: <><rect x="3" y="3" width="7" height="7" rx="1.6" /><rect x="14" y="3" width="7" height="7" rx="1.6" /><rect x="3" y="14" width="7" height="7" rx="1.6" /><rect x="14" y="14" width="7" height="7" rx="1.6" /></>,
  value: <><path d="M3 4.5V12l8.8 8.7a1.7 1.7 0 0 0 2.4 0l6.5-6.5a1.7 1.7 0 0 0 0-2.4L12 3H4.5A1.5 1.5 0 0 0 3 4.5Z" /><circle cx="8" cy="8" r="1.3" /></>,
  quiet: <><path d="M20 3C17 7 5 3 4 13a6.2 6.2 0 0 0 7 7C21 19 21 8 20 3Z" /><path d="M3 21 14 11" /></>,
  transit: <><rect x="5" y="2.5" width="14" height="16" rx="3" /><path d="M5 11h14M12 3v8M9 18.5l-3 3m9-3 3 3M9 15h.1m5.9 0h.1" /></>,
  nightlife: <><path d="M3 4h18l-9 10L3 4Zm9 10v6m-5 0h10M7 8h10" /></>,
  urban: <><circle cx="14" cy="4" r="1.6" /><path d="m8 21 3-7 2-6 3 4 4 1m-8-5-5 2-2 4m6 0 5 3 1 5" /></>,
  safest: <><path d="m12 2 8 3v6c0 6-5 9-8 11-3-2-8-5-8-11V5z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
  sort: <path d="M8 20V4L4 8m4-4 4 4m4-4v16l-4-4m4 4 4-4" />,
};

export function Icon({ name, size = 18, filled = false }: {
  name: keyof typeof symbols; size?: number; filled?: boolean;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"}
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {symbols[name]}
    </svg>
  );
}

export function Brand() {
  return (
    <span className={styles.wordmark}>
      <Image src="/icon.svg" width={40} height={40} alt="" unoptimized loading="eager" />
      <span className={styles.name}>Greater <span>Boston</span></span>
    </span>
  );
}

import React from "react";

export type VenueCategory =
  | "museum"
  | "food-hall"
  | "theater"
  | "cinema"
  | "arena"
  | "hotel";

interface BrandSpec {
  match: RegExp;
  url: string;
  bg: string;
  fg: string;
  border?: string;
  render: () => React.ReactNode;
}

const BRAND_SPECS: BrandSpec[] = [
  // === BOUTIQUE STUDIOS & GYMS ===
  {
    match: /solidcore/i,
    url: "https://solidcore.co/ma/boston/",
    bg: "#0B132B",
    fg: "#FFFFFF",
    render: () => (
      <span className="font-mono text-base font-bold tracking-tighter text-[#60A5FA]">
        [s]
      </span>
    ),
  },
  {
    match: /handle\s*bar/i,
    url: "https://thehandlebarstudios.com/",
    bg: "#111111",
    fg: "#FFFFFF",
    render: () => (
      <div className="flex flex-col items-center leading-none">
        <span className="text-[15px] font-black tracking-tighter">HB</span>
        <span className="text-[7px] font-mono tracking-[0.2em] text-white/70 mt-0.5">
          RIDE
        </span>
      </div>
    ),
  },
  {
    match: /equinox/i,
    url: "https://www.equinox.com/clubs/boston",
    bg: "#0A0A0A",
    fg: "#FFFFFF",
    render: () => (
      <span className="text-[10px] font-bold tracking-[0.22em]">EQX</span>
    ),
  },
  {
    match: /barry'?s/i,
    url: "https://www.barrys.com/studio/boston-back-bay/",
    bg: "#B91C1C",
    fg: "#FFFFFF",
    render: () => (
      <div className="flex flex-col items-center leading-none">
        <span className="text-xs">★</span>
        <span className="text-[8px] font-black tracking-widest mt-0.5">
          BARRY&apos;S
        </span>
      </div>
    ),
  },
  {
    match: /b\/spoke/i,
    url: "https://bspokestudios.com/",
    bg: "#18181B",
    fg: "#FFFFFF",
    render: () => (
      <span className="text-sm font-black tracking-tight">B/S</span>
    ),
  },
  {
    match: /rev'?d/i,
    url: "https://revdindoorcycling.com/",
    bg: "#1E1B4B",
    fg: "#FFFFFF",
    render: () => (
      <span className="text-[11px] font-black italic tracking-tight">
        REV&apos;D
      </span>
    ),
  },
  {
    match: /soul\s*cycle/i,
    url: "https://www.soul-cycle.com/",
    bg: "#FACC15",
    fg: "#111111",
    render: () => (
      <span className="text-[11px] font-black tracking-tight">SOUL</span>
    ),
  },
  {
    match: /orangetheory/i,
    url: "https://www.orangetheory.com/",
    bg: "#EA580C",
    fg: "#FFFFFF",
    render: () => (
      <span className="text-xs font-black tracking-tight">OTF</span>
    ),
  },
  {
    match: /bouldering\s*project|bbp/i,
    url: "https://boulderingproject.com/location/boston/",
    bg: "#1E293B",
    fg: "#FBBF24",
    render: () => (
      <div className="flex flex-col items-center leading-none">
        <span className="text-xs font-black">▲</span>
        <span className="text-[9px] font-bold tracking-wider mt-0.5">BBP</span>
      </div>
    ),
  },
  {
    match: /central\s*rock|rock\s*spot/i,
    url: "https://centralrockgym.com/",
    bg: "#991B1B",
    fg: "#FFFFFF",
    render: () => (
      <div className="flex flex-col items-center leading-none">
        <span className="text-xs font-black">▲</span>
        <span className="text-[9px] font-bold tracking-wider mt-0.5">CRG</span>
      </div>
    ),
  },
  {
    match: /healthworks/i,
    url: "https://healthworksfitness.com/",
    bg: "#4C1D95",
    fg: "#FFFFFF",
    render: () => (
      <span className="text-xs font-extrabold tracking-tight">HW</span>
    ),
  },
  {
    match: /republic\s*fitness/i,
    url: "https://republicbos.com/",
    bg: "#0F172A",
    fg: "#38BDF8",
    render: () => (
      <span className="text-xs font-black tracking-wider">RF</span>
    ),
  },
  {
    match: /pure\s*barre/i,
    url: "https://www.purebarre.com/",
    bg: "#DC2626",
    fg: "#FFFFFF",
    render: () => (
      <span className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold lowercase">
        p
      </span>
    ),
  },
  {
    match: /corepower/i,
    url: "https://www.corepoweryoga.com/",
    bg: "#D97706",
    fg: "#FFFFFF",
    render: () => (
      <span className="text-xs font-extrabold tracking-tight">CPY</span>
    ),
  },
  {
    match: /planet\s*fitness/i,
    url: "https://www.planetfitness.com/",
    bg: "#581C87",
    fg: "#FACC15",
    render: () => (
      <span className="text-sm font-black lowercase tracking-tight">pf</span>
    ),
  },
  {
    match: /crunch/i,
    url: "https://www.crunch.com/",
    bg: "#9F1239",
    fg: "#FDE047",
    render: () => (
      <span className="text-[10px] font-black uppercase tracking-tight">
        CRUNCH
      </span>
    ),
  },
  {
    match: /ymca/i,
    url: "https://ymcaboston.org/",
    bg: "#0369A1",
    fg: "#FFFFFF",
    render: () => <span className="text-base font-black">Y</span>,
  },
  {
    match: /beacon\s*hill\s*athletic/i,
    url: "https://www.bhac.com/",
    bg: "#1E3A8A",
    fg: "#FFFFFF",
    render: () => (
      <span className="text-[11px] font-extrabold tracking-tight">BHAC</span>
    ),
  },
  {
    match: /lynx/i,
    url: "https://lynxfitnessclub.com/",
    bg: "#171717",
    fg: "#F59E0B",
    render: () => (
      <span className="text-[10px] font-black tracking-widest">LYNX</span>
    ),
  },
  {
    match: /everybodyfights/i,
    url: "https://www.everybodyfights.com/",
    bg: "#111111",
    fg: "#FACC15",
    render: () => (
      <span className="text-[11px] font-black tracking-tight">EBF</span>
    ),
  },
  {
    match: /lifetime|life\s*time/i,
    url: "https://www.lifetime.life/",
    bg: "#1C1917",
    fg: "#FFFFFF",
    render: () => (
      <span className="text-xs font-bold tracking-[0.18em]">LT</span>
    ),
  },

  // === GROCERY STORES & SPECIALTY MARKETS ===
  {
    match: /trader\s*joe/i,
    url: "https://www.traderjoes.com/",
    bg: "#991B1B",
    fg: "#FFFBEB",
    render: () => (
      <span className="font-serif italic text-base font-bold">TJ&apos;s</span>
    ),
  },
  {
    match: /whole\s*foods/i,
    url: "https://www.wholefoodsmarket.com/",
    bg: "#065F46",
    fg: "#FFFFFF",
    render: () => (
      <div className="w-10 h-10 rounded-full border border-white/50 flex flex-col items-center justify-center leading-none">
        <span className="text-[9px] font-extrabold tracking-tight">WHOLE</span>
        <span className="text-[7px] tracking-wider opacity-90">FOODS</span>
      </div>
    ),
  },
  {
    match: /eataly/i,
    url: "https://www.eataly.com/us_en/stores/boston",
    bg: "#FFFFFF",
    fg: "#15803D",
    border: "#E5E5E5",
    render: () => (
      <div className="flex flex-col items-center leading-none">
        <span className="text-[10px] font-black tracking-widest text-[#15803D]">
          EATALY
        </span>
        <span className="w-6 h-0.5 bg-[#DC2626] mt-1 rounded-full" />
      </div>
    ),
  },
  {
    match: /market\s*basket/i,
    url: "https://www.shopmarketbasket.com/",
    bg: "#DC2626",
    fg: "#FFFFFF",
    render: () => (
      <span className="text-xs font-black tracking-tight px-1.5 py-0.5 rounded bg-[#1E3A8A]">
        MB
      </span>
    ),
  },
  {
    match: /h\s*mart/i,
    url: "https://www.hmart.com/",
    bg: "#DC2626",
    fg: "#FFFFFF",
    render: () => (
      <div className="flex flex-col items-center leading-none">
        <span className="text-base font-black">H</span>
        <span className="text-[7px] font-bold tracking-widest">MART</span>
      </div>
    ),
  },
  {
    match: /star\s*market/i,
    url: "https://www.starmarket.com/",
    bg: "#0F766E",
    fg: "#FFFFFF",
    render: () => (
      <div className="flex flex-col items-center leading-none">
        <span className="text-xs">★</span>
        <span className="text-[8px] font-extrabold tracking-wider mt-0.5">
          STAR
        </span>
      </div>
    ),
  },
  {
    match: /stop\s*&\s*shop/i,
    url: "https://stopandshop.com/",
    bg: "#7E22CE",
    fg: "#FFFFFF",
    render: () => (
      <div className="flex items-center gap-1">
        <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
      </div>
    ),
  },
  {
    match: /wegmans/i,
    url: "https://www.wegmans.com/",
    bg: "#1C1917",
    fg: "#FBBF24",
    render: () => (
      <span className="font-serif italic text-base font-bold">W</span>
    ),
  },
  {
    match: /roche\s*bros|brothers\s*marketplace/i,
    url: "https://www.rochebros.com/",
    bg: "#14532D",
    fg: "#FFFFFF",
    render: () => (
      <span className="font-serif text-sm font-bold">RB</span>
    ),
  },
  {
    match: /deluca/i,
    url: "https://delucasmarket.com/",
    bg: "#7F1D1D",
    fg: "#FEF3C7",
    render: () => (
      <span className="font-serif text-xs font-bold">DeLuca</span>
    ),
  },
  {
    match: /formaggio/i,
    url: "https://www.formaggiokitchen.com/",
    bg: "#292524",
    fg: "#FDE68A",
    render: () => (
      <span className="font-serif italic text-sm font-bold">FK</span>
    ),
  },
  {
    match: /99\s*ranch|c-mart|jia\s*ho|hong\s*kong\s*supermarket/i,
    url: "https://www.99ranch.com/",
    bg: "#B91C1C",
    fg: "#FEF08A",
    render: () => <span className="text-xs font-black">99</span>,
  },
];

export interface ParsedPlace {
  name: string;
  locationNote: string | null;
  walkTime: string | null;
  url: string;
}

export function parsePlaceEntry(
  raw: string,
  fallbackKind: "gym" | "grocery"
): ParsedPlace {
  const walkMatch = raw.match(/^(.*?)\s*\((~?\d+\s*min\s*walk)\)\s*$/i);
  const withoutWalk = walkMatch ? walkMatch[1].trim() : raw.trim();
  const walkTime = walkMatch ? walkMatch[2] : null;

  const parts = withoutWalk.split("·").map((s) => s.trim());
  const name = parts[0] || withoutWalk;
  const locationNote = parts.length > 1 ? parts.slice(1).join(" · ") : null;

  const spec = BRAND_SPECS.find((b) => b.match.test(name));
  const fallbackSearch = encodeURIComponent(
    `${name} ${locationNote ?? ""} Boston MA`.trim()
  );
  const url =
    spec?.url ??
    `https://www.google.com/maps/search/?api=1&query=${fallbackSearch}`;

  void fallbackKind;
  return { name, locationNote, walkTime, url };
}

function getInitials(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "GB";
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function BrandLogoBox({
  name,
  kind,
  size = "md",
}: {
  name: string;
  kind: "gym" | "grocery";
  size?: "md" | "lg";
}) {
  const dimClass =
    size === "lg"
      ? "w-[60px] h-[60px] rounded-[18px]"
      : "w-14 h-14 rounded-2xl";
  const spec = BRAND_SPECS.find((b) => b.match.test(name));
  if (spec) {
    return (
      <div
        className={`${dimClass} flex items-center justify-center flex-shrink-0 shadow-[0_4px_12px_rgba(0,0,0,0.08)] group-hover:scale-105 transition-transform duration-200`}
        style={{
          backgroundColor: spec.bg,
          color: spec.fg,
          border: spec.border ? `1px solid ${spec.border}` : undefined,
        }}
      >
        {spec.render()}
      </div>
    );
  }

  return (
    <div
      className={`${dimClass} flex items-center justify-center flex-shrink-0 text-xs font-bold tracking-tight shadow-[0_4px_12px_rgba(0,0,0,0.08)] group-hover:scale-105 transition-transform duration-200 ${
        kind === "gym"
          ? "bg-[#1D1D1F] text-white"
          : "bg-[#14532D] text-white"
      }`}
    >
      {getInitials(name)}
    </div>
  );
}

const CATEGORY_META: Record<
  VenueCategory,
  { label: string; bg: string; fg: string; glyph: string }
> = {
  museum: {
    label: "Museum",
    bg: "#F5F3FF",
    fg: "#5B21B6",
    glyph: "🏛",
  },
  "food-hall": {
    label: "Food Hall & Dining",
    bg: "#FFF7ED",
    fg: "#9A3412",
    glyph: "🍽",
  },
  theater: {
    label: "Live Stage & Music",
    bg: "#FDF2F8",
    fg: "#9D174D",
    glyph: "🎭",
  },
  cinema: {
    label: "Cinema",
    bg: "#EFF6FF",
    fg: "#1E40AF",
    glyph: "🎬",
  },
  arena: {
    label: "Arena & Stadium",
    bg: "#ECFDF5",
    fg: "#065F46",
    glyph: "🏟",
  },
  hotel: {
    label: "Landmark Hotel",
    bg: "#F8FAFC",
    fg: "#0F172A",
    glyph: "🛎",
  },
};

export function getVenueCategoryLabel(category: VenueCategory): string {
  return CATEGORY_META[category].label;
}

export function VenueLogoBox({
  name,
  category,
}: {
  name: string;
  category: VenueCategory;
}) {
  const meta = CATEGORY_META[category];
  return (
    <div
      className="w-13 h-13 rounded-2xl flex flex-col items-center justify-center flex-shrink-0 border border-black/[0.06]"
      style={{ backgroundColor: meta.bg, color: meta.fg }}
    >
      <span className="text-xs font-extrabold tracking-tight">
        {getInitials(name)}
      </span>
      <span className="text-[8px] font-mono uppercase tracking-wider opacity-75 mt-0.5">
        {category === "food-hall" ? "HALL" : category.slice(0, 4)}
      </span>
    </div>
  );
}

export function BuildingMonogramBox({ name }: { name: string }) {
  return (
    <div className="w-13 h-13 rounded-2xl bg-[#F4F4F2] border border-[#E5E5E5] text-[#111111] flex flex-col items-center justify-center flex-shrink-0">
      <span className="text-xs font-bold tracking-tight">
        {getInitials(name)}
      </span>
      <span className="text-[8px] font-mono uppercase tracking-wider text-[#767676] mt-0.5">
        RES
      </span>
    </div>
  );
}

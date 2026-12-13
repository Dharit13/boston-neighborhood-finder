import { useState } from "react";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import type { UserInput, OfficeDays, MbtaLine } from "@/lib/types";
import { GOOGLE_MAPS_LIBRARIES } from "@/lib/googleMapsLoader";

interface Props {
  input: UserInput;
  onChange: (partial: Partial<UserInput>) => void;
}

const BOSTON_BOUNDS: google.maps.LatLngBoundsLiteral = {
  north: 42.45,
  south: 42.2,
  east: -70.9,
  west: -71.2,
};

const DISPLAY_OPTIONS: { value: OfficeDays; label: string; sub: string }[] = [
  { value: 0, label: "Fully Remote", sub: "Work from home & local cafes" },
  { value: 2, label: "Hybrid · 1–2 days", sub: "Campus or flexible office" },
  { value: 3, label: "3–4 days / week", sub: "Transit convenience counts" },
  { value: 5, label: "5 days on-site", sub: "Keep the daily T ride short" },
];

const POPULAR_DESTINATIONS = [
  "Kendall Square / MIT",
  "Back Bay / Prudential",
  "Financial District",
  "Seaport District",
  "Northeastern University",
  "Boston University",
  "Longwood Medical Area",
  "Harvard Square",
];

const MBTA_LINES: { value: MbtaLine; label: string; color: string }[] = [
  { value: "red", label: "Red Line", color: "#da291c" },
  { value: "green", label: "Green Line", color: "#00843d" },
  { value: "orange", label: "Orange Line", color: "#ed8b00" },
  { value: "blue", label: "Blue Line", color: "#003da5" },
  { value: "silver", label: "Silver Line", color: "#64748b" },
  { value: "bus", label: "Bus", color: "#d97706" },
  { value: "ferry", label: "Ferry", color: "#0284c7" },
];

export default function StepCommute({ input, onChange }: Props) {
  const hasMapsKey = Boolean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);

  const { isLoaded: placesLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    libraries: GOOGLE_MAPS_LIBRARIES,
  });

  const [autocomplete, setAutocomplete] =
    useState<google.maps.places.Autocomplete | null>(null);

  const handlePlaceChanged = () => {
    if (!autocomplete) return;
    const place = autocomplete.getPlace();
    const address = place.formatted_address || place.name || "";
    if (address) onChange({ officeAddress: address });
  };

  const toggleMbtaLine = (line: MbtaLine) => {
    const current = input.mbtaPreference;
    if (current.includes(line)) {
      onChange({ mbtaPreference: current.filter((l) => l !== line) });
    } else {
      onChange({ mbtaPreference: [...current, line] });
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#1D1F21]">
          Daily commute &amp; T routing
        </h2>
        <p className="text-sm text-[#5C6166] mt-1">
          Add an office or campus and we&apos;ll calculate walk times to your
          boarding station, exact line transfers, and exit stop.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {DISPLAY_OPTIONS.map((opt) => {
          const active = input.officeDays === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ officeDays: opt.value })}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                active
                  ? "border-[#1B4965] bg-[#EDF4F8] ring-1 ring-[#1B4965]"
                  : "border-[#E8E8E5] bg-white hover:border-[#C5C7C9]"
              }`}
            >
              <div className="text-sm font-semibold text-[#1D1F21]">
                {opt.label}
              </div>
              <div className="text-xs text-[#5C6166] mt-0.5">{opt.sub}</div>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl bg-white border border-[#E8E8E5] p-4 space-y-3">
        <div className="flex items-baseline justify-between">
          <label
            htmlFor="office-address"
            className="text-xs font-semibold text-[#5C6166]"
          >
            Office or campus destination{" "}
            {input.officeDays <= 2 && (
              <span className="text-[#8A8F94] font-normal">(optional)</span>
            )}
          </label>
          {input.officeAddress && (
            <button
              type="button"
              onClick={() => onChange({ officeAddress: null })}
              className="text-[11px] font-semibold text-[#1B4965] hover:underline"
            >
              Clear
            </button>
          )}
        </div>

        {hasMapsKey && placesLoaded ? (
          <Autocomplete
            onLoad={setAutocomplete}
            onPlaceChanged={handlePlaceChanged}
            options={{
              componentRestrictions: { country: "us" },
              fields: ["formatted_address", "name", "geometry"],
              types: ["address"],
              bounds: BOSTON_BOUNDS,
              strictBounds: false,
            }}
          >
            <input
              id="office-address"
              type="text"
              value={input.officeAddress || ""}
              onChange={(e) =>
                onChange({ officeAddress: e.target.value || null })
              }
              placeholder="Enter an office, hospital, university, or street address…"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F4F4F2] border border-[#E8E8E5] text-sm font-medium text-[#1D1F21] placeholder:text-[#8A8F94] focus:outline-none focus:border-[#1B4965] focus:bg-white"
            />
          </Autocomplete>
        ) : (
          <input
            id="office-address"
            type="text"
            value={input.officeAddress || ""}
            onChange={(e) =>
              onChange({ officeAddress: e.target.value || null })
            }
            placeholder="Enter an office, hospital, university, or street address…"
            className="w-full px-3.5 py-2.5 rounded-lg bg-[#F4F4F2] border border-[#E8E8E5] text-sm font-medium text-[#1D1F21] placeholder:text-[#8A8F94] focus:outline-none focus:border-[#1B4965] focus:bg-white"
          />
        )}

        <div className="flex flex-wrap gap-1.5">
          {POPULAR_DESTINATIONS.map((spot) => {
            const active = input.officeAddress === spot;
            return (
              <button
                key={spot}
                type="button"
                onClick={() =>
                  onChange({
                    officeAddress: spot,
                    officeDays: input.officeDays === 0 ? 3 : input.officeDays,
                  })
                }
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                  active
                    ? "bg-[#1B4965] text-white"
                    : "bg-[#F4F4F2] text-[#5C6166] hover:text-[#1D1F21]"
                }`}
              >
                {spot}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between mb-2">
          <label className="text-xs font-semibold text-[#5C6166]">
            Preferred MBTA lines
          </label>
          <a
            href="https://www.mbta.com/schedules/subway"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#111111] underline underline-offset-4 hover:opacity-70"
          >
            Official MBTA Map ↗
          </a>
        </div>
        <div className="flex flex-wrap gap-2">
          {MBTA_LINES.map((line) => {
            const selected = input.mbtaPreference.includes(line.value);
            return (
              <button
                key={line.value}
                type="button"
                onClick={() => toggleMbtaLine(line.value)}
                style={
                  selected
                    ? {
                        backgroundColor: line.color,
                        borderColor: line.color,
                        color: "#ffffff",
                      }
                    : undefined
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 border transition-all ${
                  selected
                    ? "shadow-xs"
                    : "border-[#E8E8E5] bg-white text-[#1D1F21] hover:border-[#C5C7C9]"
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{
                    backgroundColor: selected ? "#ffffff" : line.color,
                  }}
                />
                {line.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

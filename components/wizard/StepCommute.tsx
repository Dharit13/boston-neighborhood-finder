import { useState, type ReactElement } from "react";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import type { UserInput, OfficeDays } from "@/lib/types";
import { Icon } from "@/components/gallery/Artwork";
import LineBadges from "@/components/ui/LineBadges";
import styles from "./Wizard.module.css";
import { MBTA_LINE_OPTIONS } from "@/lib/mbtaLines";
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
  "Downtown Crossing",
  "Seaport District",
  "Northeastern University",
  "Boston University",
  "Longwood Medical Area",
  "Harvard Square",
];

function AddressSearch({ children, onChange }: { children: ReactElement; onChange: Props["onChange"] }) {
  const { isLoaded: placesLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    libraries: GOOGLE_MAPS_LIBRARIES,
  });

  const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);

  function handlePlaceChanged() {
    const place = autocomplete?.getPlace();
    const address = place?.formatted_address || place?.name;
    if (address) onChange({ officeAddress: address });
  }

  if (!placesLoaded) return children;
  return (
    <Autocomplete onLoad={setAutocomplete} onPlaceChanged={handlePlaceChanged}
      options={{ componentRestrictions: { country: "us" }, fields: ["formatted_address", "name", "geometry"],
        types: ["address"], bounds: BOSTON_BOUNDS, strictBounds: false }}>
      {children}
    </Autocomplete>
  );
}

export default function StepCommute({ input, onChange }: Props) {
  const addressField = (
    <input id="office-address" type="text" value={input.officeAddress || ""}
      onChange={e => onChange({ officeAddress: e.target.value || null })}
      placeholder="Office, campus or street address" required={input.officeDays > 2} />
  );

  return (
    <div className={styles.form}>
      <div className={styles.intro}>
        <h2>Where are you headed?</h2>
        <p>We’ll compare your commute, including walks to the T and transfers.</p>
      </div>
      <div className={styles.choices} role="group" aria-label="Days on site">
        {DISPLAY_OPTIONS.map(opt => (
          <button key={opt.value} type="button" aria-pressed={input.officeDays === opt.value}
            onClick={() => onChange({ officeDays: opt.value })}>
            <strong>{opt.label}</strong><span>{opt.sub}</span>
          </button>
        ))}
      </div>
      <div>
        <div className={styles.labelRow}>
          <label htmlFor="office-address">Office or campus {input.officeDays <= 2 ? "(optional)" : "(required)"}</label>
        </div>
        <div className={styles.search}>
          <Icon name="pin" />
          {process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?
            <AddressSearch onChange={onChange}>{addressField}</AddressSearch> : addressField}
          {input.officeAddress && <button type="button" onClick={() => onChange({ officeAddress: null })}
            aria-label="Clear destination"><Icon name="close" size={17} /></button>}
        </div>
        <div className={styles.destinations}>
          {POPULAR_DESTINATIONS.map(spot => (
            <button key={spot} type="button" aria-pressed={input.officeAddress === spot}
              onClick={() => onChange({ officeAddress: spot, officeDays: input.officeDays || 3 })}>
              {spot}
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className={styles.labelRow}>
          <span id="line-preference">Preferred MBTA lines</span>
          <a href="https://www.mbta.com/schedules/subway" target="_blank" rel="noopener noreferrer">T map ↗</a>
        </div>
        <div className={styles.lineChoices} role="group" aria-labelledby="line-preference">
          {MBTA_LINE_OPTIONS.map(({ value, label }) => {
            const selected = input.mbtaPreference.includes(value);
            return (
              <button type="button" key={value} aria-pressed={selected} aria-label={label}
                onClick={() => onChange({ mbtaPreference: selected
                  ? input.mbtaPreference.filter(line => line !== value) : [...input.mbtaPreference, value] })}>
                <LineBadges lines={[value]} />{label.replace(" Line", "")}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

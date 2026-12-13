import type { UserInput } from "@/lib/types";
import BudgetSelector from "@/components/ui/BudgetSelector";
import { parseMoneyInput, validateMaxRent } from "@/lib/validation";

interface Props {
  input: UserInput;
  onChange: (partial: Partial<UserInput>) => void;
}

const ARRANGEMENT_OPTIONS: {
  value: UserInput["livingArrangement"];
  label: string;
  description: string;
}[] = [
  {
    value: "alone",
    label: "Solo apartment",
    description: "Studio, 1BR, or 2BR on your own",
  },
  {
    value: "couple",
    label: "With partner",
    description: "Splitting a 1BR or 2BR together",
  },
  {
    value: "own-room",
    label: "Roommate · Own bedroom",
    description: "Splitting a 2BR with private rooms",
  },
  {
    value: "shared-room",
    label: "Shared bedroom",
    description: "Lowest monthly rent split",
  },
];

const ROOMMATE_OPTIONS_OWN_ROOM = [
  { value: 1, label: "1 roommate (2 people in a 2BR)" },
];
const ROOMMATE_OPTIONS_SHARED_ROOM = [
  { value: 1, label: "1 roommate (2 people, 1BR shared)" },
  { value: 3, label: "3 roommates (4 people, 2BR shared)" },
];

export default function StepHousing({ input, onChange }: Props) {
  const showRoommates =
    input.livingArrangement === "own-room" ||
    input.livingArrangement === "shared-room";

  const rentError = validateMaxRent(input.maxRent, input.monthlyIncome);

  const roommateOptions =
    input.livingArrangement === "own-room"
      ? ROOMMATE_OPTIONS_OWN_ROOM
      : ROOMMATE_OPTIONS_SHARED_ROOM;

  const handleArrangementChange = (
    arrangement: UserInput["livingArrangement"]
  ) => {
    if (arrangement === "alone") {
      onChange({ livingArrangement: arrangement, roommates: 0 });
    } else if (arrangement === "couple") {
      onChange({
        livingArrangement: arrangement,
        roommates: 1,
        apartmentSize:
          input.apartmentSize === "studio" ? "1br" : input.apartmentSize,
      });
    } else if (arrangement === "own-room") {
      onChange({ livingArrangement: arrangement, roommates: 1 });
    } else {
      const nextRoommates = input.roommates === 3 ? 3 : 1;
      onChange({ livingArrangement: arrangement, roommates: nextRoommates });
    }
  };

  const rentSharePct =
    input.monthlyIncome > 0 && input.maxRent > 0
      ? Math.round((input.maxRent / input.monthlyIncome) * 100)
      : null;

  const maxSlider = Math.max(
    2500,
    Math.min(6000, input.monthlyIncome || 5000)
  );
  const sliderVal = Math.min(maxSlider, Math.max(800, input.maxRent || 2400));

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#1D1F21]">
          Apartment &amp; monthly rent
        </h2>
        <p className="text-sm text-[#5C6166] mt-1">
          Splitting a 2BR often opens up walkable central neighborhoods that run
          $3,800+ solo.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {ARRANGEMENT_OPTIONS.map((opt) => {
          const active = input.livingArrangement === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleArrangementChange(opt.value)}
              className={`text-left p-3.5 rounded-xl border transition-all ${
                active
                  ? "border-[#1B4965] bg-[#EDF4F8] ring-1 ring-[#1B4965]"
                  : "border-[#E8E8E5] bg-white hover:border-[#C5C7C9]"
              }`}
            >
              <div className="text-sm font-semibold text-[#1D1F21]">
                {opt.label}
              </div>
              <div className="text-xs text-[#5C6166] mt-0.5 leading-snug">
                {opt.description}
              </div>
            </button>
          );
        })}
      </div>

      {input.livingArrangement === "alone" && (
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EAEAE6]">
          {(
            [
              { value: "studio" as const, label: "Studio" },
              { value: "1br" as const, label: "1 Bedroom" },
              { value: "2br" as const, label: "2 Bedroom" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ apartmentSize: opt.value })}
              className={`flex-1 py-2 rounded-md text-xs font-semibold transition-all ${
                input.apartmentSize === opt.value
                  ? "bg-white text-[#1D1F21] shadow-xs"
                  : "text-[#5C6166] hover:text-[#1D1F21]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {input.livingArrangement === "couple" && (
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EAEAE6]">
          {(
            [
              { value: "1br" as const, label: "1 Bedroom" },
              { value: "2br" as const, label: "2 Bedroom" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ apartmentSize: opt.value })}
              className={`flex-1 py-2 rounded-md text-xs font-semibold transition-all ${
                input.apartmentSize === opt.value
                  ? "bg-white text-[#1D1F21] shadow-xs"
                  : "text-[#5C6166] hover:text-[#1D1F21]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {showRoommates && roommateOptions.length > 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {roommateOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ roommates: opt.value })}
              className={`py-2.5 px-3.5 rounded-lg text-xs font-semibold border transition-all ${
                input.roommates === opt.value
                  ? "border-[#1B4965] bg-[#EDF4F8] text-[#1D1F21] ring-1 ring-[#1B4965]"
                  : "border-[#E8E8E5] bg-white text-[#5C6166]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      <div className="rounded-xl bg-white border border-[#E8E8E5] p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <label
              htmlFor="max-rent"
              className="text-xs font-semibold text-[#5C6166] block"
            >
              {showRoommates ? "Your monthly share" : "Target max rent"}
            </label>
            {rentSharePct !== null && !rentError && (
              <span
                className={`inline-block text-[11px] font-semibold mt-0.5 ${
                  rentSharePct <= 35
                    ? "text-[#1B4965]"
                    : rentSharePct <= 50
                    ? "text-amber-700"
                    : "text-[#B42318]"
                }`}
              >
                {rentSharePct <= 35
                  ? `Comfortable · ${rentSharePct}% of take-home`
                  : `${rentSharePct}% of take-home pay`}
              </span>
            )}
          </div>

          <div className="relative w-32">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm font-medium text-[#8A8F94]">
              $
            </span>
            <input
              id="max-rent"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={input.maxRent ? input.maxRent.toLocaleString() : ""}
              onChange={(e) =>
                onChange({ maxRent: parseMoneyInput(e.target.value) })
              }
              placeholder="2,500"
              className="w-full pl-7 pr-3 py-1.5 rounded-lg bg-[#F4F4F2] border border-[#E8E8E5] font-mono text-base font-semibold text-[#1D1F21] text-right focus:outline-none focus:border-[#1B4965] focus:bg-white"
            />
          </div>
        </div>

        <input
          type="range"
          min={800}
          max={maxSlider}
          step={50}
          value={sliderVal}
          onChange={(e) => onChange({ maxRent: Number(e.target.value) })}
          aria-label="Target monthly rent slider"
          className="w-full consumer-slider"
        />

        {rentError && input.maxRent > 0 && (
          <p className="text-xs font-semibold text-[#B42318]">{rentError}</p>
        )}
      </div>

      <BudgetSelector
        monthlyIncome={input.monthlyIncome}
        maxRent={input.maxRent}
        roommates={input.roommates}
        livingArrangement={input.livingArrangement}
        budgetPriority={input.budgetPriority}
        onChange={onChange}
      />
    </div>
  );
}

import type { UserInput } from "@/lib/types";
import BudgetSelector from "@/components/ui/BudgetSelector";
import MoneyField from "./MoneyField";
import styles from "./Wizard.module.css";
import { validateMaxRent } from "@/lib/validation";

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
    label: "Private bedroom",
    description: "Share a 2BR with a roommate",
  },
  {
    value: "shared-room",
    label: "Shared bedroom",
    description: "Share a room to split rent",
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
  const sizes = [
    { value: "studio", label: "Studio" },
    { value: "1br", label: "1 Bedroom" },
    { value: "2br", label: "2 Bedrooms" },
  ] as const;

  return (
    <div className={styles.form}>
      <div className={styles.intro}>
        <h2>What’s your ideal setup?</h2>
        <p>Choose who you’ll live with and how much you want to spend each month.</p>
      </div>
      <div className={styles.choices} role="group" aria-label="Living arrangement">
        {ARRANGEMENT_OPTIONS.map(opt => (
          <button key={opt.value} type="button" aria-pressed={input.livingArrangement === opt.value}
            onClick={() => handleArrangementChange(opt.value)}>
            <strong>{opt.label}</strong><span>{opt.description}</span>
          </button>
        ))}
      </div>
      {!showRoommates && (
        <div className={styles.segments} role="group" aria-label="Apartment size">
          {sizes.filter(o => input.livingArrangement === "alone" || o.value !== "studio").map(opt => (
            <button key={opt.value} type="button" aria-pressed={input.apartmentSize === opt.value}
              onClick={() => onChange({ apartmentSize: opt.value })}>{opt.label}</button>
          ))}
        </div>
      )}
      {showRoommates && roommateOptions.length > 1 && (
        <div className={styles.segments} role="group" aria-label="Roommates">
          {roommateOptions.map(opt => (
            <button key={opt.value} type="button" aria-pressed={input.roommates === opt.value}
              onClick={() => onChange({ roommates: opt.value })}>{opt.label}</button>
          ))}
        </div>
      )}
      <MoneyField id="max-rent" label={input.livingArrangement === "alone" ? "Target max rent" : "Your monthly share"}
        value={input.maxRent} onChange={maxRent => onChange({ maxRent })}
        note={rentSharePct === null ? undefined : rentSharePct + "% of take-home pay"}
        min={800} max={maxSlider} step={50} error={rentError} sliderLabel="Target monthly rent slider" />
      <BudgetSelector monthlyIncome={input.monthlyIncome} maxRent={input.maxRent} roommates={input.roommates}
        livingArrangement={input.livingArrangement} budgetPriority={input.budgetPriority} onChange={onChange} />
    </div>
  );
}

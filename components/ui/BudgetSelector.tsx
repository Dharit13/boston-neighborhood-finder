import styles from "@/components/wizard/Wizard.module.css";
import { calculateBudgetTiers, getActiveTiers } from "@/lib/budget";
import type { UserInput, BudgetPriority } from "@/lib/types";

interface Props {
  monthlyIncome: number;
  maxRent: number;
  roommates: number;
  livingArrangement?: UserInput["livingArrangement"];
  budgetPriority: BudgetPriority;
  onChange: (partial: Partial<UserInput>) => void;
}

const TIER_OPTIONS: {
  tier: "saver" | "balanced" | "stretched";
  priority: BudgetPriority;
  label: string;
  desc: string;
}[] = [
  {
    tier: "saver",
    priority: "save",
    label: "Value First",
    desc: "Reward lower rents",
  },
  {
    tier: "balanced",
    priority: "balanced",
    label: "Balanced",
    desc: "Stay near target",
  },
  {
    tier: "stretched",
    priority: "spend",
    label: "Location First",
    desc: "Stretch for prime blocks",
  },
];

export default function BudgetSelector({
  monthlyIncome,
  maxRent,
  budgetPriority,
  onChange,
}: Props) {
  const hasBudgetData = monthlyIncome > 0 && maxRent > 0;
  const tiers = hasBudgetData
    ? calculateBudgetTiers(monthlyIncome, maxRent)
    : null;
  const activeTiers = hasBudgetData
    ? getActiveTiers(monthlyIncome, maxRent)
    : ["saver", "balanced", "stretched"];

  const visibleOptions = TIER_OPTIONS.filter((opt) =>
    activeTiers.includes(opt.tier)
  );

  return (
    <fieldset>
      <legend>Rent preference</legend>
      <div className={styles.priorities}>
        {visibleOptions.map(opt => (
          <button key={opt.priority} type="button" aria-pressed={budgetPriority === opt.priority}
            onClick={() => onChange({ budgetPriority: opt.priority })}>
            <strong>{opt.label}</strong>
            {tiers && <b>${tiers[opt.tier].toLocaleString("en-US")}</b>}
            <span>{opt.desc}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

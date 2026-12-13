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
    <div
      className={`grid gap-2 ${
        visibleOptions.length === 1
          ? "grid-cols-1"
          : visibleOptions.length === 2
          ? "grid-cols-2"
          : "grid-cols-3"
      }`}
    >
      {visibleOptions.map((opt) => {
        const isSelected = budgetPriority === opt.priority;
        const amount = tiers ? tiers[opt.tier] : null;
        return (
          <button
            key={opt.priority}
            type="button"
            onClick={() => onChange({ budgetPriority: opt.priority })}
            className={`p-3 rounded-xl border text-left transition-all ${
              isSelected
                ? "border-[#1B4965] bg-[#1B4965] text-white"
                : "border-[#E8E8E5] bg-white text-[#1D1F21] hover:border-[#C5C7C9]"
            }`}
          >
            <div className="text-xs font-semibold">{opt.label}</div>
            {amount !== null && (
              <div className="font-mono text-sm font-semibold mt-0.5">
                ${amount.toLocaleString()}
              </div>
            )}
            <div
              className={`text-[11px] mt-0.5 ${
                isSelected ? "text-white/80" : "text-[#8A8F94]"
              }`}
            >
              {opt.desc}
            </div>
          </button>
        );
      })}
    </div>
  );
}

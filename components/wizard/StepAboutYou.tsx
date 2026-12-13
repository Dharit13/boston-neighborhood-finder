import type { UserInput, AgeGroup } from "@/lib/types";
import { parseMoneyInput, validateMonthlyIncome } from "@/lib/validation";

interface Props {
  input: UserInput;
  onChange: (partial: Partial<UserInput>) => void;
}

const AGE_OPTIONS: { value: AgeGroup; label: string; tag: string }[] = [
  { value: "21-25", label: "21–25", tag: "Grad / First role" },
  { value: "26-29", label: "26–29", tag: "Late twenties" },
  { value: "30-35", label: "30–35", tag: "Early thirties" },
  { value: "36-40", label: "36–40", tag: "Longer-term roots" },
];

const INCOME_PRESETS = [4500, 6500, 9000, 13000];

export default function StepAboutYou({ input, onChange }: Props) {
  const incomeError = validateMonthlyIncome(input.monthlyIncome);
  const sliderVal = Math.min(
    20000,
    Math.max(2000, input.monthlyIncome || 6500)
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#1D1F21]">
          Start with your baseline
        </h2>
        <p className="text-sm text-[#5C6166] mt-1">
          Matches neighborhood demographics and keeps monthly rent within a
          comfortable share of take-home pay.
        </p>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#5C6166] mb-2">
          Age group
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {AGE_OPTIONS.map((opt) => {
            const active = input.ageGroup === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ ageGroup: opt.value })}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  active
                    ? "border-[#1B4965] bg-[#EDF4F8] ring-1 ring-[#1B4965]"
                    : "border-[#E8E8E5] bg-white hover:border-[#C5C7C9]"
                }`}
              >
                <div className="text-base font-bold text-[#1D1F21]">
                  {opt.label}
                </div>
                <div className="text-xs text-[#5C6166] mt-0.5">{opt.tag}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl bg-white border border-[#E8E8E5] p-5 space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <label
            htmlFor="monthly-income"
            className="text-xs font-semibold text-[#5C6166]"
          >
            Monthly take-home pay (after tax)
          </label>
          <span className="font-mono text-2xl font-semibold text-[#1D1F21]">
            ${(input.monthlyIncome || 0).toLocaleString()}
            <span className="text-xs font-normal text-[#8A8F94]">/mo</span>
          </span>
        </div>

        <input
          type="range"
          min={2000}
          max={20000}
          step={250}
          value={sliderVal}
          onChange={(e) => onChange({ monthlyIncome: Number(e.target.value) })}
          aria-label="Monthly take-home income slider"
          className="w-full consumer-slider"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {INCOME_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => onChange({ monthlyIncome: preset })}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  input.monthlyIncome === preset
                    ? "bg-[#1B4965] text-white"
                    : "bg-[#F4F4F2] text-[#5C6166] hover:text-[#1D1F21]"
                }`}
              >
                ${(preset / 1000).toFixed(preset % 1000 === 0 ? 0 : 1)}k
              </button>
            ))}
          </div>

          <div className="relative w-36">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#8A8F94]">
              $
            </span>
            <input
              id="monthly-income"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={
                input.monthlyIncome ? input.monthlyIncome.toLocaleString() : ""
              }
              onChange={(e) =>
                onChange({ monthlyIncome: parseMoneyInput(e.target.value) })
              }
              placeholder="6,500"
              className="w-full pl-6 pr-3 py-1.5 rounded-lg bg-[#F4F4F2] border border-[#E8E8E5] font-mono text-xs font-semibold text-[#1D1F21] focus:outline-none focus:border-[#1B4965] focus:bg-white"
            />
          </div>
        </div>

        {incomeError && input.monthlyIncome > 0 && (
          <p className="text-xs font-semibold text-[#B42318]">{incomeError}</p>
        )}
      </div>
    </div>
  );
}

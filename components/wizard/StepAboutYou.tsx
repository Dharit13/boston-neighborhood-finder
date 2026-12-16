import type { UserInput, AgeGroup } from "@/lib/types";
import { validateMonthlyIncome } from "@/lib/validation";
import MoneyField from "./MoneyField";
import styles from "./Wizard.module.css";

interface Props {
  input: UserInput;
  onChange: (partial: Partial<UserInput>) => void;
}

const ages: AgeGroup[] = ["21-25", "26-29", "30-35", "36-40"];

export default function StepAboutYou({ input, onChange }: Props) {
  return (
    <div className={styles.form}>
      <div className={styles.intro}>
        <h2>Let’s start with you.</h2>
        <p>See how far your budget goes across 44 Boston-area neighborhoods.</p>
      </div>
      <fieldset>
        <legend>Your age group</legend>
        <div className={styles.ages}>
          {ages.map(age => (
            <button key={age} type="button" aria-pressed={input.ageGroup === age}
              onClick={() => onChange({ ageGroup: age })}>
              {age.replace("-", "–")}
            </button>
          ))}
        </div>
      </fieldset>
      <MoneyField id="monthly-income" label="Monthly take-home pay" note="After taxes"
        value={input.monthlyIncome} onChange={monthlyIncome => onChange({ monthlyIncome })}
        error={validateMonthlyIncome(input.monthlyIncome)} min={2000} max={20000} step={250}
        sliderLabel="Monthly take-home income slider" presets={[4500, 6500, 9000, 13000]} />
    </div>
  );
}

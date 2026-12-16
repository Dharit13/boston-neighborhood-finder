import { parseMoneyInput } from "@/lib/validation";
import styles from "./Wizard.module.css";

interface Props {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  error: string | null;
  min: number;
  max: number;
  step: number;
  sliderLabel: string;
  note?: string;
  presets?: number[];
}

export default function MoneyField({ id, label, value, onChange, error, min, max, step, sliderLabel, note, presets }: Props) {
  const sliderValue = Math.max(min, Math.min(max, value));
  const percent = (sliderValue - min) * 100 / (max - min);
  const amount = value ? value.toLocaleString("en-US") : "";
  return (
    <div className={styles.money}>
      <div className={styles.moneyHead}>
        <div>
          <label htmlFor={id}>{label}</label>
          {note && !error && <span className={styles.note}>{note}</span>}
        </div>
        <div className={styles.amount}>
          <span>$</span>
          <input id={id} type="text" inputMode="numeric" value={amount} placeholder="0"
            aria-invalid={!!error} aria-describedby={error ? id + "-error" : undefined}
            size={Math.max(1, amount.length)}
            onChange={e => onChange(parseMoneyInput(e.target.value))} />
          <span>/mo</span>
        </div>
      </div>
      <input className={styles.slider} type="range" min={min} max={max} step={step} value={sliderValue}
        aria-label={sliderLabel} aria-valuetext={"$" + sliderValue.toLocaleString("en-US") + " per month"}
        style={{ backgroundSize: percent + "% 5px, 100% 5px" }}
        onChange={e => onChange(Number(e.target.value))} />
      {presets && <div className={styles.presets}>
        {presets.map(preset => (
          <button key={preset} type="button" onClick={() => onChange(preset)} aria-pressed={value === preset}>
            ${preset.toLocaleString("en-US")}
          </button>
        ))}
      </div>}
      {error && <p id={id + "-error"} role="alert" className={styles.error}>{error}</p>}
    </div>
  );
}

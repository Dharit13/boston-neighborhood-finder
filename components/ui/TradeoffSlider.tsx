interface Props {
  leftLabel: string;
  rightLabel: string;
  value: number;
  onChange: (value: number) => void;
}

export default function TradeoffSlider({
  leftLabel,
  rightLabel,
  value,
  onChange,
}: Props) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs">
        <span
          className={
            value <= 2 ? "text-[#141311] font-semibold" : "text-[#858077]"
          }
        >
          {leftLabel}
        </span>
        <span
          className={
            value >= 4 ? "text-[#141311] font-semibold" : "text-[#858077]"
          }
        >
          {rightLabel}
        </span>
      </div>
      <input
        type="range"
        min={1}
        max={5}
        step={1}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-1.5 bg-[#D6D0C4] appearance-none cursor-pointer accent-[#141311]"
      />
    </div>
  );
}

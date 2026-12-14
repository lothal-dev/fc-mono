import { useId } from "react";

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  /** Shown after the input, for example "%" or "years". "₹" is shown before it. */
  unit: "₹" | "%" | "years";
  min?: number;
  max?: number;
  step?: number;
}

export function NumberField({ label, value, onChange, unit, min, max, step }: NumberFieldProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-zinc-700">
        {label}
      </label>
      <div className="flex items-center rounded-lg border border-zinc-300 bg-white px-3 focus-within:border-emerald-600">
        {unit === "₹" && <span className="pr-1 text-zinc-500">₹</span>}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          className="w-full bg-transparent py-2 tabular-nums outline-none"
          value={Number.isFinite(value) ? value : ""}
          min={min}
          max={max}
          step={step}
          onChange={(event) => onChange(event.target.valueAsNumber)}
        />
        {unit !== "₹" && <span className="pl-1 text-zinc-500">{unit}</span>}
      </div>
    </div>
  );
}

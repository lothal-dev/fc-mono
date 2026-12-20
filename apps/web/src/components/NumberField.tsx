import { useId } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex items-center gap-2">
        {unit === "₹" && <span className="text-muted-foreground">₹</span>}
        <Input
          id={id}
          type="number"
          inputMode="decimal"
          className="tabular-nums"
          value={Number.isFinite(value) ? value : ""}
          min={min}
          max={max}
          step={step}
          onChange={(event) => onChange(event.target.valueAsNumber)}
        />
        {unit !== "₹" && <span className="text-muted-foreground">{unit}</span>}
      </div>
    </div>
  );
}

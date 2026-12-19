import { cn } from "@/lib/utils";

interface ResultRowProps {
  label: string;
  value: string;
  /** The main answer: shown large. */
  primary?: boolean;
}

export function ResultRow({ label, value, primary = false }: ResultRowProps) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt
        className={cn("text-muted-foreground", primary ? "font-medium text-foreground" : "text-sm")}
      >
        {label}
      </dt>
      <dd
        className={cn(
          "tabular-nums",
          primary ? "text-3xl font-semibold text-primary" : "font-medium",
        )}
      >
        {value}
      </dd>
    </div>
  );
}

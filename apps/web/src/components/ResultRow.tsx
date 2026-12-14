interface ResultRowProps {
  label: string;
  value: string;
  /** The main answer: shown large. */
  primary?: boolean;
}

export function ResultRow({ label, value, primary = false }: ResultRowProps) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className={primary ? "font-medium text-zinc-700" : "text-sm text-zinc-600"}>{label}</dt>
      <dd
        className={
          primary
            ? "text-3xl font-semibold text-emerald-700 tabular-nums"
            : "font-medium tabular-nums"
        }
      >
        {value}
      </dd>
    </div>
  );
}

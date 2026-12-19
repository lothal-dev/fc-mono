// NSC calculator page, following the structure of emi.tsx (docs/DESIGN.md).
import { formatINR, nsc } from "@fc/calc";
import { useState } from "react";
import { calculators } from "../calculators.ts";
import { Card } from "../components/Card.tsx";
import { Disclaimer } from "../components/Disclaimer.tsx";
import { NumberField } from "../components/NumberField.tsx";
import { ResultRow } from "../components/ResultRow.tsx";

const page = calculators.find((calculator) => calculator.path === "/nsc")!;

function tryNsc(amount: number, annualRatePercent: number) {
  try {
    return { result: nsc({ amount, annualRatePercent }), error: null };
  } catch (error) {
    return { result: null, error: error instanceof Error ? error.message : String(error) };
  }
}

export function NscPage() {
  const [amount, setAmount] = useState(100_000);
  const [rate, setRate] = useState(7.7);
  const { result, error } = tryNsc(amount, rate);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">{page.name}</h1>
        <p className="mt-1 text-zinc-600">
          What a National Savings Certificate pays after 5 years, and the interest you earn.
        </p>
      </div>

      <Card>
        <div className="flex flex-col gap-4">
          <NumberField
            label="Amount invested"
            unit="₹"
            value={amount}
            onChange={setAmount}
            min={1_000}
            max={100_000_000}
            step={1_000}
          />
          <NumberField
            label="Interest rate"
            unit="%"
            value={rate}
            onChange={setRate}
            min={0}
            max={50}
            step={0.05}
          />
        </div>
      </Card>

      <Card>
        {result ? (
          <dl className="flex flex-col gap-3" aria-live="polite">
            <ResultRow
              primary
              label="Maturity value after 5 years"
              value={formatINR(result.maturityValue)}
            />
            <ResultRow label="Interest earned" value={formatINR(result.interestEarned)} />
          </dl>
        ) : (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
      </Card>

      <Card title="How it's calculated">
        <div className="flex flex-col gap-3 text-sm text-zinc-700">
          <p>
            The term is fixed at 5 years. Interest is compounded once a year and paid at maturity.
            The amount must be at least ₹1,000, in multiples of ₹100.
          </p>
          <p className="rounded-lg bg-zinc-50 p-3 font-mono">M = P × (1 + r)^5</p>
          <p>
            M is the maturity value, P is the amount invested and r is the yearly rate (as a
            fraction, so 7.7% is 0.077).
          </p>
          <p>
            The rate is the one you type in. The government sets the NSC rate every quarter, so
            check the current rate at the source below.
          </p>
          <p>
            Source:{" "}
            <a
              href={page.sourceUrl}
              className="text-emerald-700 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {page.sourceName}
            </a>
          </p>
        </div>
      </Card>

      <Disclaimer />
    </div>
  );
}

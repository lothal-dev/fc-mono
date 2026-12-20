// RD calculator page, following the structure of emi.tsx (docs/DESIGN.md).
import { formatINR, rd } from "@fc/calc";
import { useState } from "react";
import { calculators } from "../calculators.ts";
import { Card } from "../components/Card.tsx";
import { Disclaimer } from "../components/Disclaimer.tsx";
import { NumberField } from "../components/NumberField.tsx";
import { ResultRow } from "../components/ResultRow.tsx";

const page = calculators.find((calculator) => calculator.path === "/rd")!;

function tryRd(monthlyDeposit: number, annualRatePercent: number) {
  try {
    return { result: rd({ monthlyDeposit, annualRatePercent }), error: null };
  } catch (error) {
    return { result: null, error: error instanceof Error ? error.message : String(error) };
  }
}

export function RdPage() {
  const [deposit, setDeposit] = useState(1000);
  const [rate, setRate] = useState(6.7);
  const { result, error } = tryRd(deposit, rate);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">{page.name}</h1>
        <p className="mt-1 text-zinc-600">
          What a Post Office recurring deposit pays at maturity, and the interest you earn.
        </p>
      </div>

      <Card>
        <div className="flex flex-col gap-4">
          <NumberField
            label="Monthly deposit"
            unit="₹"
            value={deposit}
            onChange={setDeposit}
            min={100}
            step={10}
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
            <ResultRow primary label="Maturity value" value={formatINR(result.maturityValue)} />
            <ResultRow label="Total deposited" value={formatINR(result.totalDeposited)} />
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
            The term is fixed at 5 years, which is 60 monthly deposits, each made at the start of
            the month. Interest is compounded every quarter. The deposit must be at least ₹100, in
            multiples of ₹10.
          </p>
          <p className="rounded-lg bg-zinc-50 p-3 font-mono">M = Σ R × (1 + r ÷ 4)^(m ÷ 3)</p>
          <p>
            M is the maturity value, R is the monthly deposit, r is the yearly rate (as a fraction,
            so 6.7% is 0.067) and m is the number of months left when a deposit is made, from 1 to
            60. The maturity value is rounded once, to the nearest rupee, at the end.
          </p>
          <p>
            The rate is the one you type in. The government sets the rate each quarter, so check the
            current rate at the source below.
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

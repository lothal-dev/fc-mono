// The reference calculator page. New calculators copy this file's structure:
// title and intro, inputs, results, how it's calculated, source, disclaimer (docs/DESIGN.md).
import { emi, formatINR, formatNumber } from "@fc/calc";
import { useState } from "react";
import { calculators } from "../calculators.ts";
import { Card } from "../components/Card.tsx";
import { Disclaimer } from "../components/Disclaimer.tsx";
import { NumberField } from "../components/NumberField.tsx";
import { ResultRow } from "../components/ResultRow.tsx";

const page = calculators.find((calculator) => calculator.path === "/emi")!;

function tryEmi(principal: number, annualRatePercent: number, years: number) {
  try {
    return { result: emi({ principal, annualRatePercent, years }), error: null };
  } catch (error) {
    return { result: null, error: error instanceof Error ? error.message : String(error) };
  }
}

export function EmiPage() {
  const [principal, setPrincipal] = useState(1_000_000);
  const [rate, setRate] = useState(9);
  const [years, setYears] = useState(20);
  const { result, error } = tryEmi(principal, rate, years);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">{page.name}</h1>
        <p className="mt-1 text-zinc-600">
          Your monthly instalment (EMI) for a loan with a fixed interest rate, and what the loan
          costs in total.
        </p>
      </div>

      <Card>
        <div className="flex flex-col gap-4">
          <NumberField
            label="Loan amount"
            unit="₹"
            value={principal}
            onChange={setPrincipal}
            min={0}
            step={10_000}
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
          <NumberField
            label="Loan term"
            unit="years"
            value={years}
            onChange={setYears}
            min={0}
            max={40}
            step={1}
          />
        </div>
      </Card>

      <Card>
        {result ? (
          <dl className="flex flex-col gap-3" aria-live="polite">
            <ResultRow primary label="Monthly EMI" value={formatINR(result.emi)} />
            <ResultRow label="Total interest" value={formatINR(result.totalInterest)} />
            <ResultRow
              label="Interest as a share of the loan"
              value={`${formatNumber(result.totalInterestPercent)}% of the loan`}
            />
            <ResultRow label="Total amount paid" value={formatINR(result.totalPayment)} />
            <ResultRow label="Number of instalments" value={String(result.months)} />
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
            Each month you pay the same amount. Early instalments are mostly interest; later ones
            are mostly the loan itself.
          </p>
          <p className="rounded-lg bg-zinc-50 p-3 font-mono">
            EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)
          </p>
          <p>
            P is the loan amount, r is the monthly rate (the yearly rate ÷ 12 ÷ 100) and n is the
            number of monthly instalments.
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

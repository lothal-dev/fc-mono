// PPF calculator page, following the structure of emi.tsx (docs/DESIGN.md).
import { formatINR, formatNumber, ppf } from "@fc/calc";
import { useState } from "react";
import { calculators } from "../calculators.ts";
import { Card } from "../components/Card.tsx";
import { Disclaimer } from "../components/Disclaimer.tsx";
import { NumberField } from "../components/NumberField.tsx";
import { ResultRow } from "../components/ResultRow.tsx";

const page = calculators.find((calculator) => calculator.path === "/ppf")!;

function tryPpf(yearlyDeposit: number, annualRatePercent: number, years: number) {
  try {
    return { result: ppf({ yearlyDeposit, annualRatePercent, years }), error: null };
  } catch (error) {
    return { result: null, error: error instanceof Error ? error.message : String(error) };
  }
}

export function PpfPage() {
  const [deposit, setDeposit] = useState(150_000);
  const [rate, setRate] = useState(7.1);
  const [years, setYears] = useState(15);
  const { result, error } = tryPpf(deposit, rate, years);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">{page.name}</h1>
        <p className="mt-1 text-zinc-600">
          What a Public Provident Fund account is worth at maturity, and the interest you earn.
        </p>
      </div>

      <Card>
        <div className="flex flex-col gap-4">
          <NumberField
            label="Yearly deposit"
            unit="₹"
            value={deposit}
            onChange={setDeposit}
            min={500}
            max={150_000}
            step={5_000}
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
            label="Term"
            unit="years"
            value={years}
            onChange={setYears}
            min={15}
            max={50}
            step={5}
          />
        </div>
      </Card>

      <Card>
        {result ? (
          <dl className="flex flex-col gap-3" aria-live="polite">
            <ResultRow primary label="Maturity value" value={formatINR(result.maturityValue)} />
            <ResultRow label="Total deposited" value={formatINR(result.totalDeposited)} />
            <ResultRow label="Interest earned" value={formatINR(result.interestEarned)} />
            <ResultRow
              label="Interest as % of deposits"
              value={`${formatNumber(result.interestPercentOfDeposits)}%`}
            />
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
            Each deposit is assumed to go in at the start of the year, and interest is compounded
            once a year. The term is 15 years, or 15 plus whole 5-year extensions (15, 20, 25 and so
            on, up to 50).
          </p>
          <p className="rounded-lg bg-zinc-50 p-3 font-mono">
            M = P × ((1 + r)^n − 1) ÷ r × (1 + r)
          </p>
          <p>
            M is the maturity value, P is the yearly deposit, r is the yearly rate (as a fraction,
            so 7.1% is 0.071) and n is the number of years.
          </p>
          <p>
            The rate is the one you type in. The government reviews the PPF rate every quarter, so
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

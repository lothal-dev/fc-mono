// Fixed deposit calculator page, following the structure of emi.tsx (docs/DESIGN.md).
import { fd, formatINR, formatNumber } from "@fc/calc";
import { useState } from "react";
import { calculators } from "../calculators.ts";
import { Card } from "../components/Card.tsx";
import { Disclaimer } from "../components/Disclaimer.tsx";
import { NumberField } from "../components/NumberField.tsx";
import { ResultRow } from "../components/ResultRow.tsx";

const page = calculators.find((calculator) => calculator.path === "/fd")!;

function tryFd(principal: number, annualRatePercent: number, years: number) {
  try {
    return { result: fd({ principal, annualRatePercent, years }), error: null };
  } catch (error) {
    return { result: null, error: error instanceof Error ? error.message : String(error) };
  }
}

export function FdPage() {
  const [principal, setPrincipal] = useState(100_000);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(5);
  const { result, error } = tryFd(principal, rate, years);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">{page.name}</h1>
        <p className="mt-1 text-zinc-600">
          What a fixed deposit pays at maturity, and the interest you earn. Interest is compounded
          every quarter.
        </p>
      </div>

      <Card>
        <div className="flex flex-col gap-4">
          <NumberField
            label="Deposit amount"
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
            label="Term"
            unit="years"
            value={years}
            onChange={setYears}
            min={0}
            max={10}
            step={0.25}
          />
        </div>
      </Card>

      <Card>
        {result ? (
          <dl className="flex flex-col gap-3" aria-live="polite">
            <ResultRow primary label="Maturity value" value={formatINR(result.maturityValue)} />
            <ResultRow label="Interest earned" value={formatINR(result.interestEarned)} />
            <ResultRow
              label="Interest as % of deposit"
              value={`${formatNumber(result.interestPercentOfDeposit)}%`}
            />
            <ResultRow
              label="Effective annual yield"
              value={`${result.effectiveAnnualYieldPercent.toFixed(2)}%`}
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
            Interest is added to your deposit every quarter, and the next quarter's interest is
            earned on the larger amount. The shortest term is three months.
          </p>
          <p className="rounded-lg bg-zinc-50 p-3 font-mono">A = P × (1 + r ÷ 4)^(4 × t)</p>
          <p>
            A is the maturity value, P is the deposit, r is the yearly rate (as a fraction, so 7% is
            0.07) and t is the term in years.
          </p>
          <p className="rounded-lg bg-zinc-50 p-3 font-mono">
            Effective annual yield = (1 + r ÷ 4)^4 − 1
          </p>
          <p>
            This is the real return over one year once quarterly compounding is counted. At 7% it is
            7.19%.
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

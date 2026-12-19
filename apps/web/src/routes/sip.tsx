// Follows the reference page (emi.tsx): title and intro, inputs, results, how it's calculated,
// source, disclaimer (docs/DESIGN.md).
import { formatINR, formatNumber, sip } from "@fc/calc";
import { useState } from "react";
import { calculators } from "../calculators.ts";
import { Card } from "../components/Card.tsx";
import { Disclaimer } from "../components/Disclaimer.tsx";
import { NumberField } from "../components/NumberField.tsx";
import { ResultRow } from "../components/ResultRow.tsx";

const page = calculators.find((calculator) => calculator.path === "/sip")!;

function trySip(
  monthlyInvestment: number,
  annualReturnPercent: number,
  years: number,
  stepUpPercent: number,
) {
  try {
    return {
      result: sip({ monthlyInvestment, annualReturnPercent, years, stepUpPercent }),
      error: null,
    };
  } catch (error) {
    return { result: null, error: error instanceof Error ? error.message : String(error) };
  }
}

export function SipPage() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(10_000);
  const [annualReturn, setAnnualReturn] = useState(12);
  const [years, setYears] = useState(10);
  const [stepUp, setStepUp] = useState(0);
  const { result, error } = trySip(monthlyInvestment, annualReturn, years, stepUp);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">{page.name}</h1>
        <p className="mt-1 text-zinc-600">
          What a fixed monthly investment (SIP) could grow to at the yearly return you expect, and
          how much of that is gains.
        </p>
      </div>

      <Card>
        <div className="flex flex-col gap-4">
          <NumberField
            label="Monthly investment"
            unit="₹"
            value={monthlyInvestment}
            onChange={setMonthlyInvestment}
            min={0}
            step={500}
          />
          <NumberField
            label="Expected return per year"
            unit="%"
            value={annualReturn}
            onChange={setAnnualReturn}
            min={0}
            max={50}
            step={0.5}
          />
          <NumberField
            label="Time period"
            unit="years"
            value={years}
            onChange={setYears}
            min={0}
            max={50}
            step={1}
          />
          <NumberField
            label="Yearly step-up"
            unit="%"
            value={stepUp}
            onChange={setStepUp}
            min={0}
            max={100}
            step={1}
          />
        </div>
      </Card>

      <Card>
        {result ? (
          <dl className="flex flex-col gap-3" aria-live="polite">
            <ResultRow primary label="Future value" value={formatINR(result.futureValue)} />
            <ResultRow label="Total invested" value={formatINR(result.totalInvested)} />
            <ResultRow label="Estimated gains" value={formatINR(result.estimatedGains)} />
            <ResultRow
              label="Gains as a share of what you invested"
              value={`${formatNumber(result.estimatedGainsPercent)}% of what you invested`}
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
            You invest the same amount at the start of every month. Each instalment earns the
            monthly return for all the months left, so the earliest instalments grow the most.
          </p>
          <p className="rounded-lg bg-zinc-50 p-3 font-mono">
            M = P × (((1 + i)ⁿ − 1) ÷ i) × (1 + i)
          </p>
          <p>
            M is the future value, P is the monthly investment, i is the monthly return (the yearly
            return ÷ 12 ÷ 100) and n is the number of monthly instalments.
          </p>
          <p>
            With a yearly step-up, the monthly amount rises by the step-up % at the start of each
            new year.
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

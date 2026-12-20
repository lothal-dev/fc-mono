// SSY calculator page, following the structure of emi.tsx (docs/DESIGN.md).
import { formatINR, ssy } from "@fc/calc";
import { useState } from "react";
import { calculators } from "../calculators.ts";
import { Card } from "../components/Card.tsx";
import { Disclaimer } from "../components/Disclaimer.tsx";
import { NumberField } from "../components/NumberField.tsx";
import { ResultRow } from "../components/ResultRow.tsx";

const page = calculators.find((calculator) => calculator.path === "/ssy")!;

function trySsy(yearlyDeposit: number, annualRatePercent: number) {
  try {
    return { result: ssy({ yearlyDeposit, annualRatePercent }), error: null };
  } catch (error) {
    return { result: null, error: error instanceof Error ? error.message : String(error) };
  }
}

export function SsyPage() {
  const [deposit, setDeposit] = useState(150_000);
  const [rate, setRate] = useState(8.2);
  const { result, error } = trySsy(deposit, rate);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">{page.name}</h1>
        <p className="mt-1 text-zinc-600">
          What a Sukanya Samriddhi account is worth when it matures, and the interest you earn.
        </p>
      </div>

      <Card>
        <div className="flex flex-col gap-4">
          <NumberField
            label="Yearly deposit"
            unit="₹"
            value={deposit}
            onChange={setDeposit}
            min={250}
            max={150_000}
            step={50}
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
            Deposits are made for the first 15 years, each at the start of the year. The account
            matures 21 years after it is opened: interest keeps compounding from year 16 to year 21
            with no new deposits. Interest is compounded once a year. The deposit must be between
            ₹250 and ₹1,50,000 a year, in multiples of ₹50.
          </p>
          <p className="rounded-lg bg-zinc-50 p-3 font-mono">
            V = P × ((1 + r)^15 − 1) ÷ r × (1 + r)
            <br />M = V × (1 + r)^6
          </p>
          <p>
            V is the value after 15 years of deposits, M is the maturity value, P is the yearly
            deposit and r is the yearly rate (as a fraction, so 8.2% is 0.082). The maturity value
            is rounded once, to the nearest rupee, at the end.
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

// Income tax calculator page: follows the page pattern in docs/DESIGN.md (see emi.tsx).
import { formatINR, incomeTax } from "@fc/calc";
import { useState } from "react";
import { calculators } from "../calculators.ts";
import { Card } from "../components/Card.tsx";
import { Disclaimer } from "../components/Disclaimer.tsx";
import { NumberField } from "../components/NumberField.tsx";
import { ResultRow } from "../components/ResultRow.tsx";

const page = calculators.find((calculator) => calculator.path === "/income-tax")!;

function tryIncomeTax(income: number, isSalary: boolean) {
  try {
    return { result: incomeTax({ income, isSalary }), error: null };
  } catch (error) {
    return { result: null, error: error instanceof Error ? error.message : String(error) };
  }
}

function choiceClass(selected: boolean) {
  return `rounded-lg border px-3 py-1.5 text-sm ${
    selected
      ? "border-emerald-600 bg-emerald-50 font-medium text-emerald-700"
      : "border-zinc-300 bg-white text-zinc-700"
  }`;
}

export function IncomeTaxPage() {
  const [income, setIncome] = useState(1_500_000);
  const [isSalary, setIsSalary] = useState(true);
  const { result, error } = tryIncomeTax(income, isSalary);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">{page.name}</h1>
        <p className="mt-1 text-zinc-600">
          Your income tax for a year under the new regime. It covers only the new regime, for a
          resident individual under 60, using the FY 2025-26 rules that still apply in FY 2026-27.
        </p>
      </div>

      <Card>
        <div className="flex flex-col gap-4">
          <NumberField
            label="Yearly income"
            unit="₹"
            value={income}
            onChange={setIncome}
            min={0}
            step={50_000}
          />
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-zinc-700">Is it salary or pension?</span>
            <div className="flex gap-2" role="group" aria-label="Is it salary or pension?">
              <button
                type="button"
                aria-pressed={isSalary}
                className={choiceClass(isSalary)}
                onClick={() => setIsSalary(true)}
              >
                Yes
              </button>
              <button
                type="button"
                aria-pressed={!isSalary}
                className={choiceClass(!isSalary)}
                onClick={() => setIsSalary(false)}
              >
                No
              </button>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        {result ? (
          <dl className="flex flex-col gap-3" aria-live="polite">
            <ResultRow primary label="Total tax" value={formatINR(result.totalTax)} />
            <ResultRow label="Taxable income" value={formatINR(result.taxableIncome)} />
            <ResultRow label="Tax" value={formatINR(result.tax)} />
            <ResultRow label="Health and education cess (4%)" value={formatINR(result.cess)} />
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
            Salary and pension income gets a ₹75,000 standard deduction; other income gets none. The
            taxable income is taxed in slabs: up to ₹4,00,000 nil, then 5% up to ₹8,00,000, 10% up
            to ₹12,00,000, 15% up to ₹16,00,000, 20% up to ₹20,00,000, 25% up to ₹24,00,000 and 30%
            above that.
          </p>
          <p>
            If taxable income is ₹12,00,000 or less, the section 87A rebate cancels the tax. Just
            above ₹12,00,000, marginal relief limits the tax to the amount by which taxable income
            passes ₹12,00,000. A 4% health and education cess is then added to the tax.
          </p>
          <p>
            This covers only the new regime. Surcharge, senior citizens, deductions other than the
            standard deduction and capital gains are not included.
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

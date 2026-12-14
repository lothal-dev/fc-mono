// GST calculator page: follows the page pattern in docs/DESIGN.md (see emi.tsx).
import { formatINRPaise, gst } from "@fc/calc";
import { useState } from "react";
import { calculators } from "../calculators.ts";
import { Card } from "../components/Card.tsx";
import { Disclaimer } from "../components/Disclaimer.tsx";
import { NumberField } from "../components/NumberField.tsx";
import { ResultRow } from "../components/ResultRow.tsx";

const page = calculators.find((calculator) => calculator.path === "/gst")!;

const RATES = [5, 18, 40];

function tryGst(mode: "add" | "remove", amount: number, ratePercent: number) {
  try {
    return { result: gst({ mode, amount, ratePercent }), error: null };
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

export function GstPage() {
  const [mode, setMode] = useState<"add" | "remove">("add");
  const [amount, setAmount] = useState(1000);
  const [rate, setRate] = useState(18);
  const { result, error } = tryGst(mode, amount, rate);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">{page.name}</h1>
        <p className="mt-1 text-zinc-600">
          Add GST to a price, or find the GST inside a price that already includes it.
        </p>
      </div>

      <Card>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-zinc-700">What do you want to do?</span>
            <div className="flex gap-2" role="group" aria-label="What do you want to do?">
              <button
                type="button"
                aria-pressed={mode === "add"}
                className={choiceClass(mode === "add")}
                onClick={() => setMode("add")}
              >
                Add GST
              </button>
              <button
                type="button"
                aria-pressed={mode === "remove"}
                className={choiceClass(mode === "remove")}
                onClick={() => setMode("remove")}
              >
                Remove GST
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-zinc-700">GST rate</span>
            <div className="flex gap-2" role="group" aria-label="GST rate">
              {RATES.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  aria-pressed={rate === preset}
                  className={choiceClass(rate === preset)}
                  onClick={() => setRate(preset)}
                >
                  {preset}%
                </button>
              ))}
            </div>
          </div>
          <NumberField
            label="Or type your own rate"
            unit="%"
            value={rate}
            onChange={setRate}
            min={0}
            step={0.5}
          />
          <NumberField
            label={mode === "add" ? "Price before GST" : "Price including GST"}
            unit="₹"
            value={amount}
            onChange={setAmount}
            min={0}
            step={100}
          />
        </div>
      </Card>

      <Card>
        {result ? (
          <dl className="flex flex-col gap-3" aria-live="polite">
            {mode === "add" ? (
              <>
                <ResultRow primary label="Total with GST" value={formatINRPaise(result.total)} />
                <ResultRow label="GST" value={formatINRPaise(result.gst)} />
              </>
            ) : (
              <>
                <ResultRow
                  primary
                  label="Price before GST"
                  value={formatINRPaise(result.priceBeforeGst)}
                />
                <ResultRow label="GST" value={formatINRPaise(result.gst)} />
              </>
            )}
            <ResultRow label="CGST (half)" value={formatINRPaise(result.cgst)} />
            <ResultRow label="SGST (half)" value={formatINRPaise(result.sgst)} />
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
            To add GST, take the rate as a share of the price and add it on. To remove GST, divide
            the price by 1 plus the rate. The GST is then split equally into CGST and SGST.
          </p>
          <p className="rounded-lg bg-zinc-50 p-3 font-mono">
            Add: GST = P × r ÷ 100, total = P + GST
            <br />
            Remove: P = total ÷ (1 + r ÷ 100), GST = total − P
          </p>
          <p>
            P is the price before GST and r is the GST rate in %. Amounts are rounded to the paisa.
            Compensation cess and IGST are not included.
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

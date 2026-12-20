import { describe, expect, it } from "vite-plus/test";
import { rd } from "./rd.ts";

// Rules (₹100 minimum in multiples of ₹10, 5-year term, quarterly compounding), India Post:
// https://www.indiapost.gov.in/Financial/Pages/Content/Recurring-Deposit-Account.aspx
// The examples were worked from the formula and rounded once at the end. They have not been
// checked against India Post's own maturity figure, which may differ by a rupee in rounding.
describe("rd", () => {
  it("matures ₹1,000 a month at 6.7% at ₹71,366", () => {
    const r = rd({ monthlyDeposit: 1000, annualRatePercent: 6.7 });
    expect(r.maturityValue).toBe(71_366);
    expect(r.totalDeposited).toBe(60_000);
    expect(r.interestEarned).toBe(11_366);
  });

  it("rounds once: ₹5,000 a month matures at ₹3,56,829", () => {
    expect(rd({ monthlyDeposit: 5000, annualRatePercent: 6.7 }).maturityValue).toBe(356_829);
  });

  it("matures ₹100 a month at 6.7% at ₹7,137", () => {
    expect(rd({ monthlyDeposit: 100, annualRatePercent: 6.7 }).maturityValue).toBe(7137);
  });

  it("pays back only the deposits at a zero rate", () => {
    const r = rd({ monthlyDeposit: 250, annualRatePercent: 0 });
    expect(r.maturityValue).toBe(15_000);
    expect(r.interestEarned).toBe(0);
  });

  it("rejects a deposit under ₹100", () => {
    expect(() => rd({ monthlyDeposit: 90, annualRatePercent: 6.7 })).toThrow(RangeError);
  });

  it("rejects a deposit that isn't a multiple of ₹10", () => {
    expect(() => rd({ monthlyDeposit: 105, annualRatePercent: 6.7 })).toThrow("multiple of ₹10");
  });

  it("rejects a negative rate", () => {
    expect(() => rd({ monthlyDeposit: 1000, annualRatePercent: -1 })).toThrow("can't be negative");
  });

  it("rejects missing input", () => {
    expect(() => rd({ monthlyDeposit: NaN, annualRatePercent: 6.7 })).toThrow(RangeError);
    expect(() => rd({ monthlyDeposit: 1000, annualRatePercent: NaN })).toThrow(RangeError);
  });
});

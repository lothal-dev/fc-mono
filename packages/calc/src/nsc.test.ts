import { describe, expect, it } from "vite-plus/test";
import { nsc } from "./nsc.ts";

// Rules (7.7%, ₹1,000 minimum in multiples of ₹100, yearly compounding, ₹1,000 grows to ₹1,449),
// India Post: https://www.indiapost.gov.in/Financial/Pages/Content/NSC.aspx
describe("nsc", () => {
  it("matures ₹1,000 at 7.7% at ₹1,449", () => {
    const r = nsc({ amount: 1000, annualRatePercent: 7.7 });
    expect(Math.round(r.maturityValue)).toBe(1449);
  });

  it("matures ₹1,00,000 at 7.7% at ₹1,44,903 with ₹44,903 interest", () => {
    const r = nsc({ amount: 100_000, annualRatePercent: 7.7 });
    expect(Math.round(r.maturityValue)).toBe(144_903);
    expect(Math.round(r.interestEarned)).toBe(44_903);
  });

  it("earns no interest at a zero rate", () => {
    const r = nsc({ amount: 1000, annualRatePercent: 0 });
    expect(r.maturityValue).toBe(1000);
    expect(r.interestEarned).toBe(0);
  });

  it("rejects an amount under ₹1,000", () => {
    expect(() => nsc({ amount: 900, annualRatePercent: 7.7 })).toThrow(RangeError);
    expect(() => nsc({ amount: 900, annualRatePercent: 7.7 })).toThrow("at least ₹1,000");
  });

  it("rejects an amount that isn't a multiple of ₹100", () => {
    expect(() => nsc({ amount: 1050, annualRatePercent: 7.7 })).toThrow("multiple of ₹100");
  });

  it("rejects a negative rate", () => {
    expect(() => nsc({ amount: 1000, annualRatePercent: -1 })).toThrow("can't be negative");
  });

  it("rejects missing values", () => {
    expect(() => nsc({ amount: NaN, annualRatePercent: 7.7 })).toThrow("Enter the amount");
    expect(() => nsc({ amount: 1000, annualRatePercent: NaN })).toThrow("Enter the interest rate");
  });
});

import { describe, expect, it } from "vite-plus/test";
import { emi } from "./emi.ts";

// The formula and the first worked example are Bank of Baroda's:
// https://bankofbaroda.bank.in/banking-mantra/loans-borrowings/articles/smart-ways-to-calculate-emi-on-personal-loan
describe("emi", () => {
  it("₹3,00,000 at 15% for 5 years is ₹7,137 a month (Bank of Baroda's example)", () => {
    expect(Math.round(emi({ principal: 300_000, annualRatePercent: 15, years: 5 }).emi)).toBe(7137);
  });

  it("₹10,00,000 at 9% for 20 years is ₹8,997 a month", () => {
    const result = emi({ principal: 1_000_000, annualRatePercent: 9, years: 20 });
    expect(result.emi).toBeCloseTo(8997.26, 2);
    expect(result.months).toBe(240);
    expect(result.totalPayment).toBeCloseTo(2_159_342.29, 1);
    expect(result.totalInterest).toBeCloseTo(1_159_342.29, 1);
  });

  it("₹5,00,000 at 10% for 5 years is ₹10,624 a month", () => {
    expect(emi({ principal: 500_000, annualRatePercent: 10, years: 5 }).emi).toBeCloseTo(
      10623.52,
      2,
    );
  });

  it("₹25,00,000 at 8.5% for 20 years is ₹21,696 a month", () => {
    expect(emi({ principal: 2_500_000, annualRatePercent: 8.5, years: 20 }).emi).toBeCloseTo(
      21695.58,
      2,
    );
  });

  it("splits the loan evenly at a 0% rate", () => {
    const result = emi({ principal: 120_000, annualRatePercent: 0, years: 1 });
    expect(result.emi).toBe(10_000);
    expect(result.totalInterest).toBe(0);
  });

  it("rounds a fractional term to whole months", () => {
    expect(emi({ principal: 100_000, annualRatePercent: 12, years: 1.5 }).months).toBe(18);
  });

  it("rejects input that can't be a loan", () => {
    expect(() => emi({ principal: 0, annualRatePercent: 9, years: 20 })).toThrow(RangeError);
    expect(() => emi({ principal: 1_000, annualRatePercent: -1, years: 20 })).toThrow(RangeError);
    expect(() => emi({ principal: 1_000, annualRatePercent: 9, years: 0 })).toThrow(RangeError);
    expect(() => emi({ principal: Number.NaN, annualRatePercent: 9, years: 1 })).toThrow(
      RangeError,
    );
  });
});

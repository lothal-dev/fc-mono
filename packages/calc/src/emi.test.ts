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
    expect(result.totalInterestPercent).toBe(115.9);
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

  it("pays the loan off in a single instalment over one month", () => {
    const result = emi({ principal: 100_000, annualRatePercent: 12, years: 1 / 12 });
    expect(result.months).toBe(1);
    expect(result.emi).toBeCloseTo(101_000, 6);
    expect(result.totalInterest).toBeCloseTo(1_000, 6);
  });

  it("treats a rate too small to matter like a 0% rate", () => {
    const result = emi({ principal: 120_000, annualRatePercent: 1e-13, years: 1 });
    expect(result.emi).toBeCloseTo(10_000, 6);
    expect(result.totalInterest).toBeCloseTo(0, 6);
  });

  it("stays finite for a large loan at a high rate over a long term", () => {
    const result = emi({ principal: 1e12, annualRatePercent: 50, years: 40 });
    expect(Number.isFinite(result.emi)).toBe(true);
    expect(result.months).toBe(480);
    expect(result.totalInterest).toBe(result.totalPayment - 1e12);
    expect(result.totalPayment).toBeGreaterThan(1e12);
  });

  it("explains the problem in plain words", () => {
    const valid = { principal: 1_000_000, annualRatePercent: 9, years: 20 };
    expect(() => emi({ ...valid, principal: 0 })).toThrow(
      "The loan amount must be more than zero.",
    );
    expect(() => emi({ ...valid, principal: Number.NEGATIVE_INFINITY })).toThrow(
      "The loan amount must be more than zero.",
    );
    expect(() => emi({ ...valid, annualRatePercent: -1 })).toThrow(
      "The interest rate can't be negative.",
    );
    expect(() => emi({ ...valid, annualRatePercent: Number.NEGATIVE_INFINITY })).toThrow(
      "The interest rate can't be negative.",
    );
    expect(() => emi({ ...valid, years: 0 })).toThrow("The loan term must be at least one month.");
  });

  it("asks for the number when a field is empty", () => {
    const valid = { principal: 1_000_000, annualRatePercent: 9, years: 20 };
    for (const [input, message] of [
      [{ ...valid, principal: Number.NaN }, "Enter the loan amount."],
      [{ ...valid, annualRatePercent: Number.NaN }, "Enter the interest rate."],
      [{ ...valid, years: Number.NaN }, "Enter the loan term."],
    ] as const) {
      expect(() => emi(input)).toThrow(RangeError);
      expect(() => emi(input)).toThrow(message);
    }
  });

  it("rejects a loan term under one month, even one that would round up to a month", () => {
    const valid = { principal: 100_000, annualRatePercent: 12, years: 1 };
    const message = "The loan term must be at least one month.";
    for (const years of [0.042, 0.05, 0.083, -1, Number.NEGATIVE_INFINITY]) {
      expect(() => emi({ ...valid, years })).toThrow(RangeError);
      expect(() => emi({ ...valid, years })).toThrow(message);
    }
    expect(emi({ ...valid, years: 1 / 12 }).months).toBe(1);
    expect(emi({ ...valid, years: 0.09 }).months).toBe(1);
  });

  it("rejects numbers too large to calculate instead of returning infinity", () => {
    const valid = { principal: 1_000_000, annualRatePercent: 9, years: 20 };
    for (const input of [
      { ...valid, years: 10_000 },
      { ...valid, annualRatePercent: 1e9, years: 40 },
      { ...valid, principal: 1e308 },
      { ...valid, principal: Number.POSITIVE_INFINITY },
      { ...valid, principal: Number.POSITIVE_INFINITY, annualRatePercent: 0 },
      { ...valid, annualRatePercent: Number.POSITIVE_INFINITY },
      { ...valid, years: Number.POSITIVE_INFINITY },
      { ...valid, annualRatePercent: 0, years: Number.POSITIVE_INFINITY },
    ]) {
      expect(() => emi(input)).toThrow(RangeError);
      expect(() => emi(input)).toThrow("These numbers are too large to calculate.");
    }
  });
});

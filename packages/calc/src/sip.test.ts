import { describe, expect, it } from "vite-plus/test";
import { sip } from "./sip.ts";

// The formula is Bajaj Finserv Mutual Fund's "SIP calculation formula":
// https://www.bajajamc.com/knowledge-centre/sip-calculation-formula
describe("sip", () => {
  it("₹10,000 a month at 12% for 10 years grows to ₹23,23,391", () => {
    const result = sip({ monthlyInvestment: 10_000, annualReturnPercent: 12, years: 10 });
    expect(Math.round(result.futureValue)).toBe(2_323_391);
    expect(result.totalInvested).toBe(1_200_000);
    expect(Math.round(result.estimatedGains)).toBe(1_123_391);
    expect(result.estimatedGainsPercent).toBe(93.6);
  });

  it("₹1,000 a month at 12% for 1 year grows to ₹12,809", () => {
    const result = sip({ monthlyInvestment: 1_000, annualReturnPercent: 12, years: 1 });
    expect(Math.round(result.futureValue)).toBe(12_809);
    expect(result.totalInvested).toBe(12_000);
  });

  it("₹5,000 a month at 10% for 15 years grows to ₹20,89,621", () => {
    const result = sip({ monthlyInvestment: 5_000, annualReturnPercent: 10, years: 15 });
    expect(Math.round(result.futureValue)).toBe(2_089_621);
    expect(result.totalInvested).toBe(900_000);
  });

  it("returns only what was invested at a 0% return", () => {
    const result = sip({ monthlyInvestment: 10_000, annualReturnPercent: 0, years: 10 });
    expect(result.futureValue).toBe(1_200_000);
    expect(result.totalInvested).toBe(1_200_000);
    expect(result.estimatedGains).toBe(0);
  });

  it("gives one month's return on a single instalment", () => {
    const result = sip({ monthlyInvestment: 1_000, annualReturnPercent: 12, years: 1 / 12 });
    expect(result.totalInvested).toBe(1_000);
    expect(result.futureValue).toBeCloseTo(1_010, 6);
    expect(result.estimatedGains).toBeCloseTo(10, 6);
  });

  it("rounds a fractional time period to whole months", () => {
    const result = sip({ monthlyInvestment: 1_000, annualReturnPercent: 12, years: 1.5 });
    expect(result.totalInvested).toBe(18_000);
  });

  it("stays finite for a large investment over a long time", () => {
    const result = sip({ monthlyInvestment: 10_000_000, annualReturnPercent: 30, years: 50 });
    expect(Number.isFinite(result.futureValue)).toBe(true);
    expect(result.totalInvested).toBe(6_000_000_000);
    expect(result.estimatedGains).toBe(result.futureValue - result.totalInvested);
    expect(result.futureValue).toBeGreaterThan(result.totalInvested);
  });

  it("rejects input that can't be a SIP", () => {
    const valid = { monthlyInvestment: 1_000, annualReturnPercent: 12, years: 10 };
    expect(() => sip({ ...valid, monthlyInvestment: 0 })).toThrow(RangeError);
    expect(() => sip({ ...valid, monthlyInvestment: -500 })).toThrow(RangeError);
    expect(() => sip({ ...valid, annualReturnPercent: -1 })).toThrow(RangeError);
    expect(() => sip({ ...valid, years: 0 })).toThrow(RangeError);
    expect(() => sip({ ...valid, years: 0.04 })).toThrow(RangeError);
    expect(() => sip({ ...valid, monthlyInvestment: Number.NaN })).toThrow(RangeError);
    expect(() => sip({ ...valid, annualReturnPercent: Number.NaN })).toThrow(RangeError);
    expect(() => sip({ ...valid, years: Number.NaN })).toThrow(RangeError);
  });

  it("explains the problem in plain words", () => {
    expect(() => sip({ monthlyInvestment: 0, annualReturnPercent: 12, years: 10 })).toThrow(
      "The monthly investment must be more than zero.",
    );
    expect(() => sip({ monthlyInvestment: 1_000, annualReturnPercent: -1, years: 10 })).toThrow(
      "The expected return can't be negative.",
    );
    expect(() => sip({ monthlyInvestment: 1_000, annualReturnPercent: 12, years: 0 })).toThrow(
      "The time period must be at least one month.",
    );
    expect(() =>
      sip({ monthlyInvestment: Number.NEGATIVE_INFINITY, annualReturnPercent: 12, years: 10 }),
    ).toThrow("The monthly investment must be more than zero.");
    expect(() =>
      sip({ monthlyInvestment: 1_000, annualReturnPercent: Number.NEGATIVE_INFINITY, years: 10 }),
    ).toThrow("The expected return can't be negative.");
  });

  it("rejects a time period under one month, even one that would round up to a month", () => {
    const valid = { monthlyInvestment: 1_000, annualReturnPercent: 12, years: 10 };
    const message = "The time period must be at least one month.";
    expect(() => sip({ ...valid, years: 0.042 })).toThrow(message);
    expect(() => sip({ ...valid, years: 0.05 })).toThrow(message);
    expect(() => sip({ ...valid, years: 0.083 })).toThrow(message);
    expect(() => sip({ ...valid, years: -1 })).toThrow(message);
    expect(() => sip({ ...valid, years: Number.NEGATIVE_INFINITY })).toThrow(message);
    expect(sip({ ...valid, years: 1 / 12 }).totalInvested).toBe(1_000);
    expect(sip({ ...valid, years: 0.09 }).totalInvested).toBe(1_000);
  });

  it("rejects numbers too large to calculate instead of returning infinity", () => {
    const valid = { monthlyInvestment: 10_000, annualReturnPercent: 12, years: 10 };
    for (const input of [
      { ...valid, years: 6_000 },
      { ...valid, annualReturnPercent: 1e9, years: 50 },
      { ...valid, monthlyInvestment: 1e308 },
      { ...valid, monthlyInvestment: 1e308, annualReturnPercent: 0 },
      { ...valid, monthlyInvestment: Number.POSITIVE_INFINITY },
      { ...valid, annualReturnPercent: Number.POSITIVE_INFINITY },
      { ...valid, years: Number.POSITIVE_INFINITY },
    ]) {
      expect(() => sip(input)).toThrow(RangeError);
      expect(() => sip(input)).toThrow("These numbers are too large to calculate.");
    }
  });

  it("₹10,000 a month at 12% for 10 years with a 10% step-up grows to ₹33,74,326", () => {
    const input = { monthlyInvestment: 10_000, annualReturnPercent: 12, years: 10 };
    const result = sip({ ...input, stepUpPercent: 10 });
    expect(Math.round(result.futureValue)).toBe(3_374_326);
    expect(Math.round(result.totalInvested)).toBe(1_912_491);
    expect(Math.round(sip({ ...input, stepUpPercent: 0 }).futureValue)).toBe(2_323_391);
  });

  it("₹5,000 a month at 10% for 15 years with a 5% step-up grows to ₹27,49,965", () => {
    const result = sip({
      monthlyInvestment: 5_000,
      annualReturnPercent: 10,
      years: 15,
      stepUpPercent: 5,
    });
    expect(Math.round(result.futureValue)).toBe(2_749_965);
    expect(Math.round(result.totalInvested)).toBe(1_294_714);
  });

  it("rejects a step-up below 0% or above 100%", () => {
    const valid = { monthlyInvestment: 1_000, annualReturnPercent: 12, years: 10 };
    expect(() => sip({ ...valid, stepUpPercent: -1 })).toThrow(
      "The yearly step-up can't be negative.",
    );
    expect(() => sip({ ...valid, stepUpPercent: 101 })).toThrow(
      "The yearly step-up can't be more than 100%.",
    );
    expect(() => sip({ ...valid, stepUpPercent: Number.NaN })).toThrow("Enter the yearly step-up.");
  });

  it("asks for the number when a field is empty", () => {
    const valid = { monthlyInvestment: 1_000, annualReturnPercent: 12, years: 10 };
    expect(() => sip({ ...valid, monthlyInvestment: Number.NaN })).toThrow(
      "Enter the monthly investment.",
    );
    expect(() => sip({ ...valid, annualReturnPercent: Number.NaN })).toThrow(
      "Enter the expected return.",
    );
    expect(() => sip({ ...valid, years: Number.NaN })).toThrow("Enter the time period.");
  });
});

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
  });
});

import { describe, expect, it } from "vite-plus/test";
import { fd } from "./fd.ts";

// Quarterly compounding, as in State Bank of India's maturity value calculator:
// https://sbi.bank.in/web/student-platform/maturity-value-calculator
describe("fd", () => {
  it("shows an effective annual yield of 7.19% at 7% compounded quarterly", () => {
    const { effectiveAnnualYieldPercent } = fd({
      principal: 100_000,
      annualRatePercent: 7,
      years: 5,
    });
    expect(effectiveAnnualYieldPercent.toFixed(2)).toBe("7.19");
  });

  it("has an effective yield of zero at a zero rate", () => {
    const result = fd({ principal: 1000, annualRatePercent: 0, years: 1 });
    expect(result.effectiveAnnualYieldPercent).toBe(0);
  });

  it("₹1,00,000 at 7% for 5 years matures at ₹1,41,478", () => {
    const result = fd({ principal: 100_000, annualRatePercent: 7, years: 5 });
    expect(Math.round(result.maturityValue)).toBe(141_478);
    expect(Math.round(result.interestEarned)).toBe(41_478);
  });

  it("₹5,00,000 at 6.5% for 3 years matures at ₹6,06,704", () => {
    expect(
      Math.round(fd({ principal: 500_000, annualRatePercent: 6.5, years: 3 }).maturityValue),
    ).toBe(606_704);
  });

  it("shows interest as a % of the deposit, to one decimal place", () => {
    const a = fd({ principal: 100_000, annualRatePercent: 7, years: 5 });
    expect(a.interestPercentOfDeposit).toBe(41.5);
    const b = fd({ principal: 500_000, annualRatePercent: 6.5, years: 3 });
    expect(b.interestPercentOfDeposit).toBe(21.3);
  });

  it("a zero rate returns the deposit", () => {
    const result = fd({ principal: 50_000, annualRatePercent: 0, years: 2 });
    expect(result.maturityValue).toBe(50_000);
    expect(result.interestEarned).toBe(0);
  });

  it("accepts the smallest term, three months", () => {
    expect(fd({ principal: 100_000, annualRatePercent: 8, years: 0.25 }).maturityValue).toBeCloseTo(
      102_000,
      6,
    );
  });

  it("rejects a deposit of zero or less", () => {
    expect(() => fd({ principal: 0, annualRatePercent: 7, years: 1 })).toThrow(RangeError);
    expect(() => fd({ principal: -1, annualRatePercent: 7, years: 1 })).toThrow(RangeError);
  });

  it("rejects a negative rate", () => {
    expect(() => fd({ principal: 1000, annualRatePercent: -1, years: 1 })).toThrow(
      "The interest rate can't be negative.",
    );
  });

  it("rejects a term under three months", () => {
    expect(() => fd({ principal: 1000, annualRatePercent: 7, years: 0.2 })).toThrow(
      "at least three months",
    );
  });

  it("asks for empty fields and rejects overflow", () => {
    expect(() => fd({ principal: NaN, annualRatePercent: 7, years: 1 })).toThrow("Enter");
    expect(() => fd({ principal: 1000, annualRatePercent: NaN, years: 1 })).toThrow("Enter");
    expect(() => fd({ principal: 1000, annualRatePercent: 7, years: NaN })).toThrow("Enter");
    expect(() => fd({ principal: 1e300, annualRatePercent: 100, years: 1e6 })).toThrow("too large");
  });
});

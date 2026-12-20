import { describe, expect, it } from "vite-plus/test";
import { ppf } from "./ppf.ts";

// Rules (deposit limits, 15-year term, yearly compounding), National Savings Institute:
// https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=55
describe("ppf", () => {
  it("matures ₹1,50,000 a year at 7.1% for 15 years at ₹40,68,209", () => {
    const r = ppf({ yearlyDeposit: 150_000, annualRatePercent: 7.1, years: 15 });
    expect(Math.round(r.maturityValue)).toBe(4_068_209);
    expect(r.totalDeposited).toBe(2_250_000);
    expect(Math.round(r.interestEarned)).toBe(1_818_209);
  });

  it("matures ₹50,000 a year at 7.1% for 15 years at ₹13,56,070", () => {
    const r = ppf({ yearlyDeposit: 50_000, annualRatePercent: 7.1, years: 15 });
    expect(Math.round(r.maturityValue)).toBe(1_356_070);
  });

  it("matures ₹1,50,000 a year at 7.1% for 20 years at ₹66,58,288", () => {
    const r = ppf({ yearlyDeposit: 150_000, annualRatePercent: 7.1, years: 20 });
    expect(Math.round(r.maturityValue)).toBe(6_658_288);
  });

  it("earns no interest at a zero rate", () => {
    const r = ppf({ yearlyDeposit: 500, annualRatePercent: 0, years: 15 });
    expect(r.maturityValue).toBe(7500);
    expect(r.interestEarned).toBe(0);
  });

  it("shows interest as a % of deposits to one decimal place", () => {
    const at = (years: number, annualRatePercent = 7.1) =>
      ppf({ yearlyDeposit: 150_000, annualRatePercent, years }).interestPercentOfDeposits;
    expect(at(15)).toBe(80.8);
    expect(at(20)).toBe(121.9);
    expect(at(15, 0)).toBe(0);
  });

  it("accepts the smallest and largest deposits and the longest term", () => {
    expect(() => ppf({ yearlyDeposit: 500, annualRatePercent: 7.1, years: 15 })).not.toThrow();
    expect(() => ppf({ yearlyDeposit: 150_000, annualRatePercent: 7.1, years: 50 })).not.toThrow();
  });

  it("rejects terms that aren't 15 plus whole 5-year extensions", () => {
    for (const years of [16, 14, 0, 55, 17.5, 22]) {
      expect(() => ppf({ yearlyDeposit: 1000, annualRatePercent: 7.1, years })).toThrow(RangeError);
    }
  });

  it("rejects deposits outside ₹500 to ₹1,50,000 and negative rates", () => {
    expect(() => ppf({ yearlyDeposit: 499, annualRatePercent: 7.1, years: 15 })).toThrow(
      "between ₹500 and ₹1,50,000",
    );
    expect(() => ppf({ yearlyDeposit: 150_001, annualRatePercent: 7.1, years: 15 })).toThrow(
      RangeError,
    );
    expect(() => ppf({ yearlyDeposit: 1000, annualRatePercent: -1, years: 15 })).toThrow(
      "can't be negative",
    );
  });
});

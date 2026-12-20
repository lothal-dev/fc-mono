import { describe, expect, it } from "vite-plus/test";
import { ssy } from "./ssy.ts";

// Rules (₹250 minimum, ₹1,50,000 maximum, 15 years of deposits, maturity at 21 years),
// National Savings Institute: https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=89
// The examples were worked from the formula with exact arithmetic and rounded once at the end.
describe("ssy", () => {
  it("matures ₹1,50,000 a year at 8.2% at ₹71,82,119", () => {
    const r = ssy({ yearlyDeposit: 150_000, annualRatePercent: 8.2 });
    expect(r.maturityValue).toBe(7_182_119);
    expect(r.totalDeposited).toBe(2_250_000);
    expect(r.interestEarned).toBe(4_932_119);
  });

  it("matures ₹1,00,000 a year at 8.2% at ₹47,88,079", () => {
    expect(ssy({ yearlyDeposit: 100_000, annualRatePercent: 8.2 }).maturityValue).toBe(4_788_079);
  });

  it("matures ₹12,000 a year at 8.2% at ₹5,74,570", () => {
    expect(ssy({ yearlyDeposit: 12_000, annualRatePercent: 8.2 }).maturityValue).toBe(574_570);
  });

  it("earns no interest at a zero rate", () => {
    const r = ssy({ yearlyDeposit: 250, annualRatePercent: 0 });
    expect(r.maturityValue).toBe(3750);
    expect(r.interestEarned).toBe(0);
  });

  it("accepts the smallest and largest deposits", () => {
    expect(ssy({ yearlyDeposit: 250, annualRatePercent: 8.2 }).totalDeposited).toBe(3750);
    expect(ssy({ yearlyDeposit: 150_000, annualRatePercent: 8.2 }).totalDeposited).toBe(2_250_000);
  });

  it("rejects a deposit under ₹250 or over ₹1,50,000", () => {
    expect(() => ssy({ yearlyDeposit: 200, annualRatePercent: 8.2 })).toThrow(RangeError);
    expect(() => ssy({ yearlyDeposit: 150_050, annualRatePercent: 8.2 })).toThrow(
      "between ₹250 and ₹1,50,000",
    );
  });

  it("rejects a deposit that is not a multiple of ₹50", () => {
    expect(() => ssy({ yearlyDeposit: 1_025, annualRatePercent: 8.2 })).toThrow("multiple of ₹50");
  });

  it("rejects a negative rate and missing numbers", () => {
    expect(() => ssy({ yearlyDeposit: 1000, annualRatePercent: -1 })).toThrow(RangeError);
    expect(() => ssy({ yearlyDeposit: NaN, annualRatePercent: 8.2 })).toThrow(RangeError);
    expect(() => ssy({ yearlyDeposit: 1000, annualRatePercent: NaN })).toThrow(RangeError);
  });
});

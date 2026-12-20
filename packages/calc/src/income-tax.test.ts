import { describe, expect, it } from "vite-plus/test";
import { incomeTax, incomeTaxOldRegime } from "./income-tax.ts";

// Slabs and standard deduction: Income Tax Department, ITR-2 FAQs:
// https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/itr-2/itr-2-faqs
// Rebate and marginal relief:
// https://wm.incometaxindia.gov.in/w/what-is-rebate-under-section-87a-for-f.y-2025-26-and-who-can-claim-it-
describe("incomeTax (new regime)", () => {
  it("a salary of ₹12,75,000 pays no tax", () => {
    const result = incomeTax({ income: 12_75_000, isSalary: true });
    expect(result.taxableIncome).toBe(12_00_000);
    expect(result.totalTax).toBe(0);
  });

  it("a salary of ₹12,85,000 pays ₹10,400 with marginal relief", () => {
    const result = incomeTax({ income: 12_85_000, isSalary: true });
    expect(result.taxableIncome).toBe(12_10_000);
    expect(result.tax).toBe(10_000);
    expect(result.cess).toBe(400);
    expect(result.totalTax).toBe(10_400);
  });

  it("a salary of ₹20,00,000 pays ₹1,85,000 tax plus ₹7,400 cess", () => {
    const result = incomeTax({ income: 20_00_000, isSalary: true });
    expect(result.tax).toBe(1_85_000);
    expect(result.cess).toBe(7_400);
    expect(result.totalTax).toBe(1_92_400);
  });

  it("a salary of ₹30,00,000 pays ₹4,75,800", () => {
    expect(incomeTax({ income: 30_00_000, isSalary: true }).totalTax).toBe(4_75_800);
  });

  it("other income gets no standard deduction", () => {
    const result = incomeTax({ income: 20_00_000, isSalary: false });
    expect(result.standardDeduction).toBe(0);
    expect(result.taxableIncome).toBe(20_00_000);
    expect(result.tax).toBe(2_00_000);
  });

  it("zero income pays nothing, and the deduction never goes below zero", () => {
    expect(incomeTax({ income: 0, isSalary: true })).toEqual({
      standardDeduction: 0,
      taxableIncome: 0,
      tax: 0,
      cess: 0,
      totalTax: 0,
    });
    expect(incomeTax({ income: 50_000, isSalary: true }).taxableIncome).toBe(0);
  });

  it("rejects a negative income", () => {
    expect(() => incomeTax({ income: -1, isSalary: true })).toThrow(
      "The income can't be negative.",
    );
  });

  it("rejects a missing or huge income", () => {
    expect(() => incomeTax({ income: NaN, isSalary: true })).toThrow(RangeError);
    expect(() => incomeTax({ income: Infinity, isSalary: true })).toThrow(RangeError);
  });
});

// Old regime slabs, ₹50,000 standard deduction (ITR-2 FAQs):
// https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/itr-2/itr-2-faqs
// Section 87A rebate (taxable income up to ₹5,00,000), no marginal relief:
// https://wm.incometaxindia.gov.in/w/what-is-rebate-under-section-87a-for-f.y-2025-26-and-who-can-claim-it-
describe("incomeTaxOldRegime", () => {
  it("a salary of ₹5,50,000 pays no tax", () => {
    const result = incomeTaxOldRegime({ income: 5_50_000, isSalary: true, deductions: 0 });
    expect(result.taxableIncome).toBe(5_00_000);
    expect(result.totalTax).toBe(0);
  });

  it("a salary of ₹5,60,000 pays ₹15,080 with no marginal relief", () => {
    const result = incomeTaxOldRegime({ income: 5_60_000, isSalary: true, deductions: 0 });
    expect(result.tax).toBe(14_500);
    expect(result.cess).toBe(580);
    expect(result.totalTax).toBe(15_080);
  });

  it("a salary of ₹10,00,000 pays ₹1,06,600", () => {
    const result = incomeTaxOldRegime({ income: 10_00_000, isSalary: true, deductions: 0 });
    expect(result.taxableIncome).toBe(9_50_000);
    expect(result.tax).toBe(1_02_500);
    expect(result.cess).toBe(4_100);
    expect(result.totalTax).toBe(1_06_600);
  });

  it("a salary of ₹20,00,000 with ₹1,50,000 deductions pays ₹3,66,600", () => {
    const result = incomeTaxOldRegime({ income: 20_00_000, isSalary: true, deductions: 1_50_000 });
    expect(result.taxableIncome).toBe(18_00_000);
    expect(result.tax).toBe(3_52_500);
    expect(result.cess).toBe(14_100);
    expect(result.totalTax).toBe(3_66_600);
  });

  it("other income of ₹15,00,000 pays ₹2,73,000", () => {
    const result = incomeTaxOldRegime({ income: 15_00_000, isSalary: false, deductions: 0 });
    expect(result.standardDeduction).toBe(0);
    expect(result.totalTax).toBe(2_73_000);
  });

  it("taxable income never goes below zero", () => {
    const result = incomeTaxOldRegime({ income: 1_00_000, isSalary: true, deductions: 1_50_000 });
    expect(result.taxableIncome).toBe(0);
    expect(result.totalTax).toBe(0);
  });

  it("rejects negative income or deductions", () => {
    expect(() => incomeTaxOldRegime({ income: -1, isSalary: true, deductions: 0 })).toThrow(
      RangeError,
    );
    expect(() => incomeTaxOldRegime({ income: 1, isSalary: true, deductions: -1 })).toThrow(
      "The deductions can't be negative.",
    );
  });
});

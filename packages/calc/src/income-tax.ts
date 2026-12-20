export interface IncomeTaxInput {
  /** Yearly income in rupees. */
  income: number;
  /** True for salary or pension income, which gets the standard deduction. */
  isSalary: boolean;
}

export interface IncomeTaxResult {
  standardDeduction: number;
  taxableIncome: number;
  /** Tax on the slabs, after the section 87A rebate and marginal relief. */
  tax: number;
  /** 4% health and education cess on the tax. */
  cess: number;
  totalTax: number;
}

const STANDARD_DEDUCTION = 75_000;
const REBATE_LIMIT = 12_00_000;
const CESS_PERCENT = 4;

/** Slabs on taxable income: [upper limit, rate %]. */
const SLABS: [number, number][] = [
  [4_00_000, 0],
  [8_00_000, 5],
  [12_00_000, 10],
  [16_00_000, 15],
  [20_00_000, 20],
  [24_00_000, 25],
  [Infinity, 30],
];

function taxOnSlabs(taxableIncome: number, slabs: [number, number][]): number {
  let total = 0;
  let lower = 0;
  for (const [upper, rate] of slabs) {
    if (taxableIncome > lower) {
      total += ((Math.min(taxableIncome, upper) - lower) * rate) / 100;
    }
    lower = upper;
  }
  return total;
}

/**
 * Income tax under the new regime for a resident individual under 60, FY 2025-26
 * (unchanged for FY 2026-27). Surcharge, other deductions and capital gains are not included.
 *
 * Slabs and the ₹75,000 standard deduction for salary and pension (ITR-2 FAQs):
 * https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/itr-2/itr-2-faqs
 * Section 87A rebate up to ₹12,00,000 of taxable income, and marginal relief above it:
 * https://wm.incometaxindia.gov.in/w/what-is-rebate-under-section-87a-for-f.y-2025-26-and-who-can-claim-it-
 *
 * Tax and cess are rounded to the nearest rupee.
 */
export function incomeTax({ income, isSalary }: IncomeTaxInput): IncomeTaxResult {
  if (Number.isNaN(income)) {
    throw new RangeError("Enter your yearly income.");
  }
  if (income < 0) {
    throw new RangeError("The income can't be negative.");
  }
  if (!Number.isFinite(income)) {
    throw new RangeError("These numbers are too large to calculate. Try a smaller income.");
  }
  const standardDeduction = isSalary ? Math.min(STANDARD_DEDUCTION, income) : 0;
  const taxableIncome = income - standardDeduction;

  const slabTax = taxOnSlabs(taxableIncome, SLABS);

  // Up to the limit the 87A rebate cancels the tax. Above it, marginal relief
  // keeps the tax from exceeding the income above the limit.
  const tax = Math.round(
    taxableIncome > REBATE_LIMIT ? Math.min(slabTax, taxableIncome - REBATE_LIMIT) : 0,
  );
  const cess = Math.round((tax * CESS_PERCENT) / 100);
  return { standardDeduction, taxableIncome, tax, cess, totalTax: tax + cess };
}

export interface OldRegimeIncomeTaxInput extends IncomeTaxInput {
  /** Total of other deductions (80C, 80D and the like) in rupees. */
  deductions: number;
}

const OLD_STANDARD_DEDUCTION = 50_000;
const OLD_REBATE_LIMIT = 5_00_000;

const OLD_SLABS: [number, number][] = [
  [2_50_000, 0],
  [5_00_000, 5],
  [10_00_000, 20],
  [Infinity, 30],
];

/**
 * Income tax under the old regime for a resident individual under 60, FY 2025-26
 * (unchanged for FY 2026-27). Surcharge, HRA, capital gains and checking each
 * deduction against its section limit are not included.
 *
 * Slabs and the ₹50,000 standard deduction (ITR-2 FAQs):
 * https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/itr-2/itr-2-faqs
 * Section 87A rebate (taxable income up to ₹5,00,000), no marginal relief:
 * https://wm.incometaxindia.gov.in/w/what-is-rebate-under-section-87a-for-f.y-2025-26-and-who-can-claim-it-
 *
 * Tax and cess are rounded to the nearest rupee.
 */
export function incomeTaxOldRegime({
  income,
  isSalary,
  deductions,
}: OldRegimeIncomeTaxInput): IncomeTaxResult {
  if (Number.isNaN(income)) {
    throw new RangeError("Enter your yearly income.");
  }
  if (Number.isNaN(deductions)) {
    throw new RangeError("Enter your deductions, or 0 if you have none.");
  }
  if (income < 0) {
    throw new RangeError("The income can't be negative.");
  }
  if (deductions < 0) {
    throw new RangeError("The deductions can't be negative.");
  }
  if (!Number.isFinite(income) || !Number.isFinite(deductions)) {
    throw new RangeError("These numbers are too large to calculate. Try smaller amounts.");
  }
  const standardDeduction = isSalary ? Math.min(OLD_STANDARD_DEDUCTION, income) : 0;
  const taxableIncome = Math.max(0, income - standardDeduction - deductions);
  const tax =
    taxableIncome <= OLD_REBATE_LIMIT ? 0 : Math.round(taxOnSlabs(taxableIncome, OLD_SLABS));
  const cess = Math.round((tax * CESS_PERCENT) / 100);
  return { standardDeduction, taxableIncome, tax, cess, totalTax: tax + cess };
}

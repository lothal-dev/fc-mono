export interface NscInput {
  /** Amount invested, in rupees. At least 1,000, in multiples of 100. */
  amount: number;
  /** Interest rate in % per year, for example 7.7 for 7.7%. */
  annualRatePercent: number;
}

export interface NscResult {
  maturityValue: number;
  interestEarned: number;
}

/** An NSC runs for a fixed 5 years. */
export const NSC_YEARS = 5;

/**
 * Maturity value of a National Savings Certificate. Interest is compounded once a year
 * and paid at maturity, after 5 years.
 *
 *   M = P × (1 + r)^5
 *
 * P is the amount invested and r the yearly rate as a fraction.
 * Rules: https://www.indiapost.gov.in/Financial/Pages/Content/NSC.aspx
 */
export function nsc({ amount, annualRatePercent }: NscInput): NscResult {
  if (Number.isNaN(amount)) {
    throw new RangeError("Enter the amount invested.");
  }
  if (amount < 1000) {
    throw new RangeError("The amount must be at least ₹1,000.");
  }
  if (!Number.isInteger(amount) || amount % 100 !== 0) {
    throw new RangeError("The amount must be a multiple of ₹100.");
  }
  if (Number.isNaN(annualRatePercent)) {
    throw new RangeError("Enter the interest rate.");
  }
  if (annualRatePercent < 0) {
    throw new RangeError("The interest rate can't be negative.");
  }
  const maturityValue = amount * (1 + annualRatePercent / 100) ** NSC_YEARS;
  if (!Number.isFinite(maturityValue)) {
    throw new RangeError("This amount or interest rate is too large to calculate.");
  }
  return { maturityValue, interestEarned: maturityValue - amount };
}

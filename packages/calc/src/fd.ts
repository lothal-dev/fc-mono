export interface FdInput {
  /** Deposit amount in rupees. */
  principal: number;
  /** Interest rate in % per year, for example 7 for 7%. */
  annualRatePercent: number;
  /** Term in years. Must be at least 0.25 (three months). */
  years: number;
}

export interface FdResult {
  maturityValue: number;
  interestEarned: number;
  /** Interest earned as a % of the deposit, rounded to one decimal place. */
  interestPercentOfDeposit: number;
  /** Real yearly return in %, after quarterly compounding: 7% a year gives about 7.19. */
  effectiveAnnualYieldPercent: number;
}

/**
 * Maturity value of a fixed deposit with interest compounded every quarter.
 *
 *   A = P × (1 + r / 4)^(4 × t)
 *
 * P is the deposit, r the yearly rate as a fraction and t the term in years.
 */
export function fd({ principal, annualRatePercent, years }: FdInput): FdResult {
  if (Number.isNaN(principal)) {
    throw new RangeError("Enter the deposit amount.");
  }
  if (principal <= 0) {
    throw new RangeError("The deposit amount must be more than zero.");
  }
  if (Number.isNaN(annualRatePercent)) {
    throw new RangeError("Enter the interest rate.");
  }
  if (annualRatePercent < 0) {
    throw new RangeError("The interest rate can't be negative.");
  }
  if (Number.isNaN(years)) {
    throw new RangeError("Enter the term.");
  }
  if (years < 0.25) {
    throw new RangeError("The term must be at least three months (0.25 years).");
  }
  const maturityValue = principal * (1 + annualRatePercent / 400) ** (4 * years);
  if (!Number.isFinite(maturityValue)) {
    throw new RangeError(
      "These numbers are too large to calculate. Try a smaller deposit, a lower interest rate or a shorter term.",
    );
  }
  // Effective annual yield = (1 + r / 4)^4 − 1, as a percentage.
  const effectiveAnnualYieldPercent = ((1 + annualRatePercent / 400) ** 4 - 1) * 100;
  const interestEarned = maturityValue - principal;
  const interestPercentOfDeposit = Math.round((interestEarned / principal) * 1000) / 10;
  return { maturityValue, interestEarned, interestPercentOfDeposit, effectiveAnnualYieldPercent };
}

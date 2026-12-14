export interface EmiInput {
  /** Loan amount in rupees. */
  principal: number;
  /** Interest rate in % per year, for example 9 for 9%. */
  annualRatePercent: number;
  /** Loan term in years. Fractions are rounded to whole months. */
  years: number;
}

export interface EmiResult {
  /** Monthly instalment in rupees. */
  emi: number;
  months: number;
  totalPayment: number;
  totalInterest: number;
}

/**
 * Equated monthly instalment for a loan with a fixed rate, compounded monthly.
 *
 *   EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
 *
 * P is the loan amount, r the monthly rate (annual % ÷ 12 ÷ 100) and n the number of months.
 * At a 0% rate the EMI is simply P ÷ n.
 */
export function emi({ principal, annualRatePercent, years }: EmiInput): EmiResult {
  if (!Number.isFinite(principal) || principal <= 0) {
    throw new RangeError("The loan amount must be more than zero.");
  }
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0) {
    throw new RangeError("The interest rate can't be negative.");
  }
  const months = Math.round(years * 12);
  if (!Number.isFinite(years) || months < 1) {
    throw new RangeError("The loan term must be at least one month.");
  }

  const r = annualRatePercent / 12 / 100;
  const monthly =
    r === 0 ? principal / months : (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  const totalPayment = monthly * months;
  return { emi: monthly, months, totalPayment, totalInterest: totalPayment - principal };
}

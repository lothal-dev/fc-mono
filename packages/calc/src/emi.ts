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
  /** Total interest as a % of the loan amount, rounded to one decimal place. */
  totalInterestPercent: number;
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
  // An empty field on the page arrives as NaN: ask for the number instead of calling it out of
  // range.
  if (Number.isNaN(principal)) {
    throw new RangeError("Enter the loan amount.");
  }
  if (principal <= 0) {
    throw new RangeError("The loan amount must be more than zero.");
  }
  if (Number.isNaN(annualRatePercent)) {
    throw new RangeError("Enter the interest rate.");
  }
  if (annualRatePercent < 0) {
    throw new RangeError("The interest rate can't be negative.");
  }
  if (Number.isNaN(years)) {
    throw new RangeError("Enter the loan term.");
  }
  // Checked before rounding, so that three weeks isn't rounded up to one instalment.
  if (years * 12 < 1) {
    throw new RangeError("The loan term must be at least one month.");
  }
  const months = Math.round(years * 12);

  const r = annualRatePercent / 12 / 100;
  // (1 + r)^n − 1, worked out through log1p and expm1: with a rate too small to change 1 + r it
  // would otherwise come to zero and make the EMI infinite.
  const growth = Math.expm1(months * Math.log1p(r));
  const monthly = r === 0 ? principal / months : principal * (r / growth) * (growth + 1);
  const totalPayment = monthly * months;
  // Numbers far beyond what a loan can be (or infinite ones) overflow to Infinity or NaN.
  if (!Number.isFinite(totalPayment)) {
    throw new RangeError(
      "These numbers are too large to calculate. Try a smaller loan amount, a lower interest rate or a shorter loan term.",
    );
  }
  const totalInterest = totalPayment - principal;
  const totalInterestPercent = Math.round((totalInterest / principal) * 1000) / 10;
  return { emi: monthly, months, totalPayment, totalInterest, totalInterestPercent };
}

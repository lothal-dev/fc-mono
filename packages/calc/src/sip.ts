export interface SipInput {
  /** Amount invested each month, in rupees. */
  monthlyInvestment: number;
  /** Expected return in % per year, for example 12 for 12%. */
  annualReturnPercent: number;
  /** Time period in years. Fractions are rounded to whole months. */
  years: number;
}

export interface SipResult {
  /** What the investment could be worth at the end, in rupees. */
  futureValue: number;
  totalInvested: number;
  estimatedGains: number;
  /** Estimated gains as a % of the total invested, rounded to one decimal place. */
  estimatedGainsPercent: number;
}

/**
 * Future value of a monthly SIP, with each instalment invested at the start of a month and
 * returns compounded monthly.
 *
 *   M = P × ((1 + i)^n − 1) / i × (1 + i)
 *
 * P is the monthly investment, i the monthly return (annual % ÷ 12 ÷ 100) and n the number of
 * months. At a 0% return the future value is simply P × n.
 */
export function sip({ monthlyInvestment, annualReturnPercent, years }: SipInput): SipResult {
  // An empty field on the page arrives as NaN: ask for the number instead of calling it out of
  // range.
  if (Number.isNaN(monthlyInvestment)) {
    throw new RangeError("Enter the monthly investment.");
  }
  if (monthlyInvestment <= 0) {
    throw new RangeError("The monthly investment must be more than zero.");
  }
  if (Number.isNaN(annualReturnPercent)) {
    throw new RangeError("Enter the expected return.");
  }
  if (annualReturnPercent < 0) {
    throw new RangeError("The expected return can't be negative.");
  }
  if (Number.isNaN(years)) {
    throw new RangeError("Enter the time period.");
  }
  // Checked before rounding, so that three weeks isn't rounded up to one instalment.
  if (years * 12 < 1) {
    throw new RangeError("The time period must be at least one month.");
  }
  const months = Math.round(years * 12);

  const i = annualReturnPercent / 12 / 100;
  const totalInvested = monthlyInvestment * months;
  const futureValue =
    i === 0 ? totalInvested : monthlyInvestment * (((1 + i) ** months - 1) / i) * (1 + i);
  // Numbers far beyond what a SIP can be (or infinite ones) overflow to Infinity or NaN.
  if (!Number.isFinite(futureValue)) {
    throw new RangeError(
      "These numbers are too large to calculate. Try a smaller investment, a lower return or a shorter time period.",
    );
  }
  const estimatedGains = futureValue - totalInvested;
  const estimatedGainsPercent = Math.round((estimatedGains / totalInvested) * 1000) / 10;
  return { futureValue, totalInvested, estimatedGains, estimatedGainsPercent };
}

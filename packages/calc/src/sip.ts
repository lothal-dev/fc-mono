export interface SipInput {
  /** Amount invested each month, in rupees. */
  monthlyInvestment: number;
  /** Expected return in % per year, for example 12 for 12%. */
  annualReturnPercent: number;
  /** Time period in years. Fractions are rounded to whole months. */
  years: number;
  /** Yearly step-up of the monthly amount in %, for example 10 for 10%. Defaults to 0. */
  stepUpPercent?: number;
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
 *
 * With a yearly step-up s, the monthly amount in year k (counting from 0) is P × (1 + s)^k, and
 * each instalment's value at the end is added up.
 */
export function sip({
  monthlyInvestment,
  annualReturnPercent,
  years,
  stepUpPercent = 0,
}: SipInput): SipResult {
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
  if (Number.isNaN(stepUpPercent)) {
    throw new RangeError("Enter the yearly step-up.");
  }
  if (stepUpPercent < 0) {
    throw new RangeError("The yearly step-up can't be negative.");
  }
  if (stepUpPercent > 100) {
    throw new RangeError("The yearly step-up can't be more than 100%.");
  }
  // Checked before rounding, so that three weeks isn't rounded up to one instalment.
  if (years * 12 < 1) {
    throw new RangeError("The time period must be at least one month.");
  }
  const months = Math.round(years * 12);

  const i = annualReturnPercent / 12 / 100;
  let totalInvested = monthlyInvestment * months;
  let futureValue =
    i === 0 ? totalInvested : monthlyInvestment * (((1 + i) ** months - 1) / i) * (1 + i);
  if (stepUpPercent > 0) {
    totalInvested = 0;
    futureValue = 0;
    for (let month = 0; month < months; month++) {
      const amount = monthlyInvestment * (1 + stepUpPercent / 100) ** Math.floor(month / 12);
      totalInvested += amount;
      futureValue += amount * (1 + i) ** (months - month);
    }
  }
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

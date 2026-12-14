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
  if (!Number.isFinite(monthlyInvestment) || monthlyInvestment <= 0) {
    throw new RangeError("The monthly investment must be more than zero.");
  }
  if (!Number.isFinite(annualReturnPercent) || annualReturnPercent < 0) {
    throw new RangeError("The expected return can't be negative.");
  }
  const months = Math.round(years * 12);
  if (!Number.isFinite(years) || months < 1) {
    throw new RangeError("The time period must be at least one month.");
  }

  const i = annualReturnPercent / 12 / 100;
  const totalInvested = monthlyInvestment * months;
  const futureValue =
    i === 0 ? totalInvested : monthlyInvestment * (((1 + i) ** months - 1) / i) * (1 + i);
  return { futureValue, totalInvested, estimatedGains: futureValue - totalInvested };
}

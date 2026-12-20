export interface PpfInput {
  /** Amount deposited each year, in rupees. From 500 to 1,50,000. */
  yearlyDeposit: number;
  /** Interest rate in % per year, for example 7.1 for 7.1%. */
  annualRatePercent: number;
  /** Term in years: 15, or 15 plus whole 5-year extensions (15, 20 … 50). */
  years: number;
}

export interface PpfResult {
  maturityValue: number;
  totalDeposited: number;
  interestEarned: number;
  /** Interest earned as a % of the total deposited, rounded to one decimal place. */
  interestPercentOfDeposits: number;
}

/**
 * Maturity value of a PPF account. Each deposit goes in at the start of the year
 * and interest is compounded once a year.
 *
 *   M = P × ((1 + r)^n − 1) / r × (1 + r)
 *
 * P is the yearly deposit, r the yearly rate as a fraction and n the number of years.
 * Rules: https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=55
 */
export function ppf({ yearlyDeposit, annualRatePercent, years }: PpfInput): PpfResult {
  if (Number.isNaN(yearlyDeposit)) {
    throw new RangeError("Enter the yearly deposit.");
  }
  if (yearlyDeposit < 500 || yearlyDeposit > 150_000) {
    throw new RangeError("The yearly deposit must be between ₹500 and ₹1,50,000.");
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
  if (!Number.isInteger(years) || years < 15 || years > 50 || (years - 15) % 5 !== 0) {
    throw new RangeError(
      "The term must be 15 years, or 15 plus whole 5-year extensions: 15, 20, 25 and so on, up to 50.",
    );
  }
  const r = annualRatePercent / 100;
  const maturityValue =
    r === 0 ? yearlyDeposit * years : ((yearlyDeposit * ((1 + r) ** years - 1)) / r) * (1 + r);
  if (!Number.isFinite(maturityValue)) {
    throw new RangeError("This interest rate is too large to calculate. Try a lower rate.");
  }
  const totalDeposited = yearlyDeposit * years;
  const interestEarned = maturityValue - totalDeposited;
  const interestPercentOfDeposits = Math.round((interestEarned / totalDeposited) * 1000) / 10;
  return { maturityValue, totalDeposited, interestEarned, interestPercentOfDeposits };
}

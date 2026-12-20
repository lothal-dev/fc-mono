export interface SsyInput {
  /** Amount deposited each year, in rupees. From 250 to 1,50,000, in multiples of 50. */
  yearlyDeposit: number;
  /** Interest rate in % per year, for example 8.2 for 8.2%. */
  annualRatePercent: number;
}

export interface SsyResult {
  /** Rounded once, to the nearest rupee. */
  maturityValue: number;
  totalDeposited: number;
  /** The rounded maturity value minus the total deposited. */
  interestEarned: number;
}

/** Years in which deposits are made. */
export const SSY_DEPOSIT_YEARS = 15;
/** Years from opening to maturity. */
export const SSY_MATURITY_YEARS = 21;

/**
 * Maturity value of a Sukanya Samriddhi account. Each deposit goes in at the start of
 * the year, for the first 15 years; interest is compounded once a year, and keeps
 * compounding with no new deposits until the account matures 21 years after opening.
 *
 *   V = P × ((1 + r)^15 − 1) / r × (1 + r)
 *   M = V × (1 + r)^6
 *
 * Rules: https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=89
 */
export function ssy({ yearlyDeposit, annualRatePercent }: SsyInput): SsyResult {
  if (Number.isNaN(yearlyDeposit)) {
    throw new RangeError("Enter the yearly deposit.");
  }
  if (yearlyDeposit < 250 || yearlyDeposit > 150_000) {
    throw new RangeError("The yearly deposit must be between ₹250 and ₹1,50,000.");
  }
  if (yearlyDeposit % 50 !== 0) {
    throw new RangeError("The yearly deposit must be a multiple of ₹50.");
  }
  if (Number.isNaN(annualRatePercent)) {
    throw new RangeError("Enter the interest rate.");
  }
  if (annualRatePercent < 0) {
    throw new RangeError("The interest rate can't be negative.");
  }
  const r = annualRatePercent / 100;
  const n = SSY_DEPOSIT_YEARS;
  const afterDeposits =
    r === 0 ? yearlyDeposit * n : ((yearlyDeposit * ((1 + r) ** n - 1)) / r) * (1 + r);
  const unrounded = afterDeposits * (1 + r) ** (SSY_MATURITY_YEARS - n);
  if (!Number.isFinite(unrounded)) {
    throw new RangeError("This interest rate is too large to calculate. Try a lower rate.");
  }
  const maturityValue = Math.round(unrounded);
  const totalDeposited = yearlyDeposit * n;
  return { maturityValue, totalDeposited, interestEarned: maturityValue - totalDeposited };
}

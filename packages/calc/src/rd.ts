export interface RdInput {
  /** Amount deposited each month, in rupees. At least 100, in multiples of 10. */
  monthlyDeposit: number;
  /** Interest rate in % per year, for example 6.7 for 6.7%. */
  annualRatePercent: number;
}

export interface RdResult {
  /** Rounded once, to the nearest rupee. */
  maturityValue: number;
  totalDeposited: number;
  /** The rounded maturity value minus the total deposited. */
  interestEarned: number;
}

/** Number of monthly deposits (a 5-year term). */
export const RD_MONTHS = 60;

/**
 * Maturity value of a Post Office 5-year recurring deposit. Each deposit is made at the
 * start of its month and interest is compounded every quarter. A deposit with m months
 * left grows to R × (1 + r/4)^(m/3), and
 *
 *   M = Σ R × (1 + r/4)^(m/3), m = 1 … 60
 *
 * Nothing is rounded until the total.
 *
 * Rules: https://www.indiapost.gov.in/Financial/Pages/Content/Recurring-Deposit-Account.aspx
 */
export function rd({ monthlyDeposit, annualRatePercent }: RdInput): RdResult {
  if (Number.isNaN(monthlyDeposit)) {
    throw new RangeError("Enter the monthly deposit.");
  }
  if (monthlyDeposit < 100) {
    throw new RangeError("The monthly deposit must be at least ₹100.");
  }
  if (monthlyDeposit % 10 !== 0) {
    throw new RangeError("The monthly deposit must be a multiple of ₹10.");
  }
  if (Number.isNaN(annualRatePercent)) {
    throw new RangeError("Enter the interest rate.");
  }
  if (annualRatePercent < 0) {
    throw new RangeError("The interest rate can't be negative.");
  }
  const growth = 1 + annualRatePercent / 100 / 4;
  let sum = 0;
  for (let m = 1; m <= RD_MONTHS; m++) {
    sum += monthlyDeposit * growth ** (m / 3);
  }
  if (!Number.isFinite(sum)) {
    throw new RangeError("This interest rate is too large to calculate. Try a lower rate.");
  }
  const maturityValue = Math.round(sum);
  const totalDeposited = monthlyDeposit * RD_MONTHS;
  return { maturityValue, totalDeposited, interestEarned: maturityValue - totalDeposited };
}

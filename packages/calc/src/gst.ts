export interface GstInput {
  /** "add": the amount is the price before GST. "remove": the amount already includes GST. */
  mode: "add" | "remove";
  /** The price in rupees. */
  amount: number;
  /** GST rate in %, for example 18 for 18%. */
  ratePercent: number;
}

export interface GstResult {
  /** Price before GST, in rupees to the paisa. */
  priceBeforeGst: number;
  gst: number;
  /** Half of the GST. */
  cgst: number;
  /** Half of the GST. */
  sgst: number;
  /** Price with GST, in rupees to the paisa. */
  total: number;
}

const toPaisa = (value: number) => Math.round(value * 100) / 100;

/**
 * Adds GST to a price, or finds the GST inside a price that includes it.
 *
 *   add:    GST = price × rate ÷ 100,   total = price + GST
 *   remove: price before GST = total ÷ (1 + rate ÷ 100),   GST = total − price before GST
 *
 * Amounts are rounded to the paisa. CGST and SGST are half of the GST each.
 * Rates: GST Council, FAQs on the GST rate changes (5%, 18% and 40% from 22 September 2025):
 * https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf
 */
export function gst({ mode, amount, ratePercent }: GstInput): GstResult {
  if (Number.isNaN(amount)) {
    throw new RangeError("Enter the amount.");
  }
  if (amount < 0) {
    throw new RangeError("The amount can't be negative.");
  }
  if (Number.isNaN(ratePercent)) {
    throw new RangeError("Enter the GST rate.");
  }
  if (ratePercent < 0) {
    throw new RangeError("The GST rate can't be negative.");
  }
  let priceBeforeGst: number;
  let total: number;
  if (mode === "add") {
    priceBeforeGst = toPaisa(amount);
    total = toPaisa(amount + (amount * ratePercent) / 100);
  } else {
    total = toPaisa(amount);
    priceBeforeGst = toPaisa(amount / (1 + ratePercent / 100));
  }
  if (!Number.isFinite(total) || !Number.isFinite(priceBeforeGst)) {
    throw new RangeError("These numbers are too large to calculate. Try a smaller amount.");
  }
  const gstAmount = toPaisa(total - priceBeforeGst);
  // Split in whole paise so the two halves always add up to the GST shown.
  // When the GST is an odd number of paise, SGST gets the extra paisa.
  const gstPaise = Math.round(gstAmount * 100);
  const cgst = Math.floor(gstPaise / 2) / 100;
  return {
    priceBeforeGst,
    gst: gstAmount,
    cgst,
    sgst: toPaisa(gstAmount - cgst),
    total,
  };
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const plain = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });

/** Rupees with Indian grouping and no paise: 1000000 → "₹10,00,000". */
export function formatINR(value: number): string {
  return inr.format(Math.round(value));
}

const inrPaise = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Rupees with Indian grouping and paise: 1180 → "₹1,180.00". */
export function formatINRPaise(value: number): string {
  return inrPaise.format(value);
}

/** A number with Indian grouping, up to two decimals: 1234567.891 → "12,34,567.89". */
export function formatNumber(value: number): string {
  return plain.format(value);
}

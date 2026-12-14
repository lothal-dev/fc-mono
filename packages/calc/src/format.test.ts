import { describe, expect, it } from "vite-plus/test";
import { formatINR, formatINRPaise, formatNumber } from "./format.ts";

describe("formatINRPaise", () => {
  it("shows paise in Indian grouping", () => {
    expect(formatINRPaise(1180)).toBe("₹1,180.00");
    expect(formatINRPaise(1234567.5)).toBe("₹12,34,567.50");
  });
});

describe("formatINR", () => {
  it("groups in lakhs and crores", () => {
    expect(formatINR(1_000_000)).toBe("₹10,00,000");
    expect(formatINR(12_345_678)).toBe("₹1,23,45,678");
  });

  it("rounds to whole rupees", () => {
    expect(formatINR(8997.26)).toBe("₹8,997");
    expect(formatINR(8997.5)).toBe("₹8,998");
  });
});

describe("formatNumber", () => {
  it("groups in lakhs and keeps two decimals", () => {
    expect(formatNumber(1_234_567.891)).toBe("12,34,567.89");
  });
});

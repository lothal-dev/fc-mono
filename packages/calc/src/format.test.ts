import { describe, expect, it } from "vite-plus/test";
import { formatINR, formatNumber } from "./format.ts";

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

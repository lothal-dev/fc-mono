import { describe, expect, it } from "vite-plus/test";
import { gst } from "./gst.ts";

// Rates: GST Council, FAQs on the GST rate changes (5%, 18% and 40% from 22 September 2025):
// https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf
describe("gst", () => {
  it("adding 18% to ₹1,000 is GST ₹180 and a total of ₹1,180", () => {
    const result = gst({ mode: "add", amount: 1000, ratePercent: 18 });
    expect(result.gst).toBe(180);
    expect(result.total).toBe(1180);
    expect(result.cgst).toBe(90);
    expect(result.sgst).toBe(90);
  });

  it("adding 5% to ₹2,000 is GST ₹100 and a total of ₹2,100", () => {
    const result = gst({ mode: "add", amount: 2000, ratePercent: 5 });
    expect(result.gst).toBe(100);
    expect(result.total).toBe(2100);
  });

  it("removing 18% from ₹1,000 leaves ₹847.46 and GST of ₹152.54", () => {
    const result = gst({ mode: "remove", amount: 1000, ratePercent: 18 });
    expect(result.priceBeforeGst).toBe(847.46);
    expect(result.gst).toBe(152.54);
    expect(result.total).toBe(1000);
    expect(result.cgst).toBeCloseTo(76.27, 2);
  });

  it("splits an odd number of paise so CGST and SGST add up to the GST", () => {
    const result = gst({ mode: "add", amount: 1, ratePercent: 1 });
    expect(result.gst).toBe(0.01);
    expect(result.cgst).toBe(0);
    expect(result.sgst).toBe(0.01);
    const odd = gst({ mode: "remove", amount: 1000, ratePercent: 18 });
    expect(odd.cgst + odd.sgst).toBeCloseTo(odd.gst, 10);
  });

  it("handles 40%, a zero rate and a zero amount", () => {
    expect(gst({ mode: "add", amount: 1000, ratePercent: 40 }).total).toBe(1400);
    expect(gst({ mode: "remove", amount: 1000, ratePercent: 0 }).gst).toBe(0);
    expect(gst({ mode: "add", amount: 0, ratePercent: 18 }).total).toBe(0);
  });

  it("rejects a negative amount or rate, and empty or huge input", () => {
    expect(() => gst({ mode: "add", amount: -1, ratePercent: 18 })).toThrow(RangeError);
    expect(() => gst({ mode: "add", amount: 100, ratePercent: -5 })).toThrow(RangeError);
    expect(() => gst({ mode: "add", amount: NaN, ratePercent: 18 })).toThrow("Enter the amount.");
    expect(() => gst({ mode: "add", amount: 100, ratePercent: NaN })).toThrow(
      "Enter the GST rate.",
    );
    expect(() => gst({ mode: "add", amount: Infinity, ratePercent: 18 })).toThrow(RangeError);
  });
});

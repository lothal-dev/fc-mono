import { describe, expect, it } from "vite-plus/test";
import { calculators, groupedCalculators } from "./calculators.ts";

describe("calculators", () => {
  it("each has a unique path, a question and an https source", () => {
    const paths = calculators.map((calculator) => calculator.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const calculator of calculators) {
      expect(calculator.path).toMatch(/^\/[a-z0-9-]+$/);
      expect(calculator.description.endsWith("?")).toBe(true);
      expect(calculator.sourceUrl).toMatch(/^https:\/\//);
      expect(calculator.sourceName.length).toBeGreaterThan(0);
    }
  });

  it("groups EMI under Loans, SIP under Investments and GST under Tax", () => {
    const byPath = Object.fromEntries(calculators.map((c) => [c.path, c.group]));
    expect(byPath["/emi"]).toBe("Loans");
    expect(byPath["/sip"]).toBe("Investments");
    expect(byPath["/gst"]).toBe("Tax");
  });

  it("lists groups in order and omits empty ones", () => {
    expect(groupedCalculators().map((entry) => entry.group)).toEqual([
      "Loans",
      "Investments",
      "Tax",
    ]);
    const onlyTax = calculators.filter((c) => c.group === "Tax");
    expect(groupedCalculators(onlyTax).map((entry) => entry.group)).toEqual(["Tax"]);
  });
});

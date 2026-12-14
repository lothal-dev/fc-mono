import { describe, expect, it } from "vite-plus/test";
import { calculators } from "./calculators.ts";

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
});

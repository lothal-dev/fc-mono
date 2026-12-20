import { describe, expect, it } from "vite-plus/test";
import { pageTitle } from "./page-title.ts";

describe("pageTitle", () => {
  it("names the calculator on its page", () => {
    expect(pageTitle("/emi")).toBe("EMI calculator | Financial calculators for India");
  });

  it("is the site name on the home page", () => {
    expect(pageTitle("/")).toBe("Financial calculators for India");
  });
});

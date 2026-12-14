import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";
import { Disclaimer } from "./Disclaimer.tsx";

describe("Disclaimer", () => {
  const text = renderToStaticMarkup(<Disclaimer />).replace(/<[^>]+>/g, "");

  it("says the result is an estimate for planning, not financial advice", () => {
    expect(text).toContain("an estimate for planning, not financial advice");
  });

  it("says the real figure can differ, with examples that fit loans and investments", () => {
    expect(text).toContain("The real figure can differ");
    expect(text).toContain("fees");
    expect(text).toContain("taxes");
    expect(text).toContain("a changing rate");
  });

  it("names nobody who only fits one kind of calculator", () => {
    expect(text).not.toMatch(/lender|adviser/i);
  });
});

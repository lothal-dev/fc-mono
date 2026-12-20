import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";
import { PpfPage } from "./ppf.tsx";

describe("PpfPage", () => {
  const text = renderToStaticMarkup(<PpfPage />).replace(/<[^>]+>/g, " ");

  it("shows interest as a % of deposits with one decimal place, under the interest earned", () => {
    expect(text).toContain("Interest as % of deposits");
    expect(text).toContain("80.8%");
    expect(text.indexOf("Interest earned")).toBeLessThan(text.indexOf("Interest as % of deposits"));
  });
});

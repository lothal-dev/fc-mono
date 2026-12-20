import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";
import { SsyPage } from "./ssy.tsx";

describe("SsyPage", () => {
  const text = renderToStaticMarkup(<SsyPage />).replace(/<[^>]+>/g, " ");

  it("shows the maturity value, deposits and interest for the defaults", () => {
    expect(text).toContain("₹71,82,119");
    expect(text).toContain("₹22,50,000");
    expect(text).toContain("₹49,32,119");
  });
});

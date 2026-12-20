import { describe, expect, it, vi } from "vite-plus/test";

describe("router", () => {
  it("sets the tab title on the first load, before any navigation", async () => {
    const doc = { title: "Financial calculators for India" };
    vi.stubGlobal("document", doc);
    const win = {
      location: { pathname: "/emi", search: "", hash: "", href: "http://localhost/emi" },
      history: { state: {}, length: 1, replaceState() {}, pushState() {} },
      addEventListener() {},
      removeEventListener() {},
    };
    vi.stubGlobal("window", win);
    vi.stubGlobal("self", win);
    await import("./router.tsx");
    expect(doc.title).toBe("EMI calculator | Financial calculators for India");
    vi.unstubAllGlobals();
  });
});

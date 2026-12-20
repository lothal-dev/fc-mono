import { RouterProvider, createMemoryHistory } from "@tanstack/react-router";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";
import { createAppRouter } from "../router.tsx";

async function render(path: string) {
  const router = createAppRouter(createMemoryHistory({ initialEntries: [path] }));
  await router.load();
  return renderToStaticMarkup(<RouterProvider router={router} />);
}

describe("not found", () => {
  it("renders Page not found for an unknown path, with the calculators", async () => {
    const html = await render("/emi-calculator");
    expect(html).toContain("Page not found");
    expect(html).toContain("<header");
    expect(html).toContain("<footer");
    expect(html).toContain("Loans");
    expect(html).toContain('href="/emi"');
  });

  it("still renders a known page", async () => {
    expect(await render("/emi")).not.toContain("Page not found");
  });
});

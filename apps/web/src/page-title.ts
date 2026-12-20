import { calculators } from "./calculators.ts";

export const siteTitle = "Financial calculators for India";

/** The browser tab title for a URL path: the calculator's name, then the site name. */
export function pageTitle(pathname: string): string {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const calculator = calculators.find((c) => c.path === path);
  return calculator ? `${calculator.name} | ${siteTitle}` : siteTitle;
}

export const groups = ["Loans", "Investments", "Tax"] as const;
export type Group = (typeof groups)[number];

export interface Calculator {
  /** Which home page heading the calculator is listed under. */
  group: Group;
  /** URL path, for example "/emi". Must match a route in router.tsx. */
  path: string;
  name: string;
  /** One sentence: the question the page answers. */
  description: string;
  /** The official source for the formula or rules. */
  sourceUrl: string;
  sourceName: string;
}

export const calculators: Calculator[] = [
  {
    group: "Loans",
    path: "/emi",
    name: "EMI calculator",
    description: "What will my loan cost each month, and in total?",
    sourceUrl:
      "https://bankofbaroda.bank.in/banking-mantra/loans-borrowings/articles/smart-ways-to-calculate-emi-on-personal-loan",
    sourceName: "Bank of Baroda: smart ways to calculate EMI on a personal loan",
  },
  {
    group: "Investments",
    path: "/fd",
    name: "FD calculator",
    description: "What will my fixed deposit be worth at maturity?",
    sourceUrl: "https://sbi.bank.in/web/student-platform/maturity-value-calculator",
    sourceName: "State Bank of India: maturity value calculator",
  },
  {
    group: "Investments",
    path: "/ppf",
    name: "PPF calculator",
    description: "What will my PPF account be worth at maturity?",
    sourceUrl: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=55",
    sourceName: "National Savings Institute: PPF scheme rules",
  },
  {
    group: "Investments",
    path: "/sip",
    name: "SIP calculator",
    description: "What will a monthly investment grow to?",
    sourceUrl: "https://www.bajajamc.com/knowledge-centre/sip-calculation-formula",
    sourceName: "Bajaj Finserv Mutual Fund: SIP calculation formula",
  },
  {
    group: "Tax",
    path: "/gst",
    name: "GST calculator",
    description: "How much GST do I add to a price, or how much is inside it?",
    sourceUrl: "https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf",
    sourceName: "GST Council: FAQs on the GST rate changes",
  },
];

/** Calculators by group, in heading order. Groups with no calculators are left out. */
export function groupedCalculators(
  list: Calculator[] = calculators,
): { group: Group; calculators: Calculator[] }[] {
  return groups
    .map((group) => ({ group, calculators: list.filter((c) => c.group === group) }))
    .filter((entry) => entry.calculators.length > 0);
}

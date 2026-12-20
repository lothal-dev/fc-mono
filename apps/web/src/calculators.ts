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
    path: "/nsc",
    name: "NSC calculator",
    description: "What will my National Savings Certificate pay at maturity?",
    sourceUrl: "https://www.indiapost.gov.in/Financial/Pages/Content/NSC.aspx",
    sourceName: "India Post: National Savings Certificate",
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
    path: "/rd",
    name: "RD calculator",
    description: "What will my Post Office recurring deposit pay at maturity?",
    sourceUrl:
      "https://www.indiapost.gov.in/Financial/Pages/Content/Recurring-Deposit-Account.aspx",
    sourceName: "India Post: Recurring Deposit Account",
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
    group: "Investments",
    path: "/ssy",
    name: "SSY calculator",
    description: "What will my Sukanya Samriddhi account be worth at maturity?",
    sourceUrl: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=89",
    sourceName: "National Savings Institute: Sukanya Samriddhi Account",
  },
  {
    group: "Tax",
    path: "/gst",
    name: "GST calculator",
    description: "How much GST do I add to a price, or how much is inside it?",
    sourceUrl: "https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf",
    sourceName: "GST Council: FAQs on the GST rate changes",
  },
  {
    group: "Tax",
    path: "/income-tax",
    name: "Income tax calculator",
    description: "How much income tax do I pay under the new regime?",
    sourceUrl:
      "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/itr-2/itr-2-faqs",
    sourceName: "Income Tax Department: ITR-2 FAQs",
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

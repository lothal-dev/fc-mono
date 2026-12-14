export interface Calculator {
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
    path: "/emi",
    name: "EMI calculator",
    description: "What will my loan cost each month, and in total?",
    sourceUrl:
      "https://bankofbaroda.bank.in/banking-mantra/loans-borrowings/articles/smart-ways-to-calculate-emi-on-personal-loan",
    sourceName: "Bank of Baroda: smart ways to calculate EMI on a personal loan",
  },
  {
    path: "/fd",
    name: "FD calculator",
    description: "What will my fixed deposit be worth at maturity?",
    sourceUrl: "https://sbi.bank.in/web/student-platform/maturity-value-calculator",
    sourceName: "State Bank of India: maturity value calculator",
  },
  {
    path: "/sip",
    name: "SIP calculator",
    description: "What will a monthly investment grow to?",
    sourceUrl: "https://www.bajajamc.com/knowledge-centre/sip-calculation-formula",
    sourceName: "Bajaj Finserv Mutual Fund: SIP calculation formula",
  },
];

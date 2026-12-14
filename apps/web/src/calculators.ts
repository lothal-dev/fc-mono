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
    path: "/sip",
    name: "SIP calculator",
    description: "What will a monthly investment grow to?",
    sourceUrl: "https://www.bajajamc.com/knowledge-centre/sip-calculation-formula",
    sourceName: "Bajaj Finserv Mutual Fund: SIP calculation formula",
  },
  {
    path: "/gst",
    name: "GST calculator",
    description: "How much GST do I add to a price, or how much is inside it?",
    sourceUrl: "https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf",
    sourceName: "GST Council: FAQs on the GST rate changes",
  },
];

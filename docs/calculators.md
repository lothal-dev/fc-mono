# Calculators: formulas and sources

One section per calculator, in the same order as the home page. Each worked example is also checked by that calculator's tests in `packages/calc/src/`.

## EMI calculator

Monthly instalment of a loan with a fixed rate, compounded monthly.

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- `P`: the loan amount in rupees.
- `r`: the monthly rate, which is the yearly rate in % ÷ 12 ÷ 100.
- `n`: the number of months (years × 12, rounded to whole months).
- At a 0% rate the EMI is `P ÷ n`.

**Worked example:** ₹3,00,000 at 15% a year for 5 years. `r` = 0.0125, `n` = 60. The EMI is ₹7,137 a month (Bank of Baroda's own example).

**Source:** [Bank of Baroda: smart ways to calculate EMI on a personal loan](https://bankofbaroda.bank.in/banking-mantra/loans-borrowings/articles/smart-ways-to-calculate-emi-on-personal-loan)

**Test:** `packages/calc/src/emi.test.ts`

## FD calculator

Maturity value of a fixed deposit, with interest compounded every quarter.

```
A = P × (1 + r / 4)^(4 × t)
```

- `A`: the maturity value in rupees. Interest earned is `A − P`.
- `P`: the deposit in rupees.
- `r`: the yearly rate as a fraction (7% is 0.07).
- `t`: the term in years, at least 0.25 (three months).

The result also shows the effective annual yield, the real return over one year once quarterly compounding is counted:

```
effective annual yield = (1 + r / 4)^4 − 1
```

**Worked example:** ₹1,00,000 at 7% a year for 5 years. The maturity value is ₹1,41,478, so the interest earned is ₹41,478. The effective annual yield at 7% is 7.19%.

**Source:** [State Bank of India: maturity value calculator](https://sbi.bank.in/web/student-platform/maturity-value-calculator)

**Test:** `packages/calc/src/fd.test.ts`

## NSC calculator

Maturity value of a National Savings Certificate. The term is 5 years, and interest is compounded once a year.

```
M = P × (1 + r)^5
```

- `M`: the maturity value in rupees. Interest earned is `M − P`.
- `P`: the amount invested, at least ₹1,000 and in multiples of ₹100.
- `r`: the yearly rate as a fraction (7.7% is 0.077).
- At a 0% rate the maturity value is `P`.

**Worked example:** ₹1,00,000 at 7.7% for 5 years. The maturity value is ₹1,44,903, so the interest earned is ₹44,903.

**Source:** [India Post: National Savings Certificate](https://www.indiapost.gov.in/Financial/Pages/Content/NSC.aspx)

**Test:** `packages/calc/src/nsc.test.ts`

## PPF calculator

Maturity value of a Public Provident Fund account. Each deposit is assumed to go in at the start of the year, and interest is compounded once a year.

```
M = P × ((1 + r)^n − 1) / r × (1 + r)
```

- `M`: the maturity value in rupees. Interest earned is `M − P × n`.
- `P`: the yearly deposit, from ₹500 to ₹1,50,000.
- `r`: the yearly rate as a fraction (7.1% is 0.071). The government reviews the rate every quarter, so the page doesn't claim any rate is current.
- `n`: the term in years: 15, or 15 plus whole 5-year extensions (15, 20 … 50).
- At a 0% rate the maturity value is `P × n`.

**Worked example:** ₹1,50,000 a year at 7.1% for 15 years. The maturity value is ₹40,68,209: ₹22,50,000 deposited and ₹18,18,209 interest.

**Source:** [National Savings Institute: PPF scheme rules](https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=55)

**Test:** `packages/calc/src/ppf.test.ts`

## SIP calculator

Future value of a monthly SIP, with each instalment invested at the start of the month and returns compounded monthly.

```
M = P × ((1 + i)^n − 1) / i × (1 + i)
```

- `M`: what the investment could be worth at the end, in rupees.
- `P`: the amount invested each month in rupees.
- `i`: the monthly return, which is the yearly return in % ÷ 12 ÷ 100.
- `n`: the number of months (years × 12, rounded to whole months).
- At a 0% return, `M` is `P × n`. The amount invested is `P × n`, and the estimated gain is `M − P × n`.

**Worked example:** ₹10,000 a month at 12% a year for 10 years. `i` = 0.01, `n` = 120. The future value is ₹23,23,391 on ₹12,00,000 invested, a gain of ₹11,23,391.

**Source:** [Bajaj Finserv Mutual Fund: SIP calculation formula](https://www.bajajamc.com/knowledge-centre/sip-calculation-formula)

**Test:** `packages/calc/src/sip.test.ts`

## GST calculator

Adds GST to a price, or finds the GST inside a price that already includes it. Amounts are rounded to the paisa.

```
Add GST:     GST = price × rate ÷ 100
             total = price + GST
Remove GST:  price before GST = total ÷ (1 + rate ÷ 100)
             GST = total − price before GST
CGST = SGST = GST ÷ 2
```

- `price`: the price before GST, in rupees.
- `total`: the price with GST, in rupees.
- `rate`: the GST rate in % (5, 18 or 40 from 22 September 2025).
- `CGST`, `SGST`: half of the GST each. When the GST is an odd number of paise, SGST gets the extra paisa.

**Worked example (add):** ₹1,000 at 18%. GST is ₹180, the total is ₹1,180, and CGST and SGST are ₹90 each.

**Worked example (remove):** ₹1,000 including 18% GST. The price before GST is ₹847.46 and the GST is ₹152.54.

**Source:** [GST Council: FAQs on the GST rate changes](https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf)

**Test:** `packages/calc/src/gst.test.ts`

## Income tax calculator

Income tax under the new regime for a resident individual under 60 (FY 2025-26). Surcharge, other deductions and capital gains are not included. Tax and cess are rounded to the nearest rupee.

```
taxable income = income − standard deduction
tax            = slab tax on taxable income
                 (₹0 if taxable income ≤ ₹12,00,000;
                  above that, the smaller of slab tax and taxable income − ₹12,00,000)
cess           = tax × 4 ÷ 100
total          = tax + cess
```

- `income`: the yearly income in rupees.
- `standard deduction`: ₹75,000 for salary and pension (never more than the income), ₹0 for other income.
- `slab tax`: 0% up to ₹4,00,000; 5% from ₹4,00,001 to ₹8,00,000; 10% to ₹12,00,000; 15% to ₹16,00,000; 20% to ₹20,00,000; 25% to ₹24,00,000; 30% above ₹24,00,000. Each rate applies only to the part of the taxable income in that band.
- Section 87A rebate: no tax when taxable income is up to ₹12,00,000.
- Marginal relief: just above ₹12,00,000 the tax is capped at the amount by which taxable income exceeds ₹12,00,000.
- `cess`: the 4% health and education cess on the tax.

**Worked example:** a salary of ₹20,00,000. Taxable income is ₹19,25,000, the tax is ₹1,85,000, the cess is ₹7,400 and the total is ₹1,92,400.

**Source:** [Income Tax Department: ITR-2 FAQs](https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/itr-2/itr-2-faqs)

**Test:** `packages/calc/src/income-tax.test.ts`

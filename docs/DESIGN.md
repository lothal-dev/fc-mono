# fc-mono: design

## Page pattern

Every calculator page has these sections, in this order. `apps/web/src/routes/emi.tsx` is the reference.

1. **Title and one-line intro** (`<h1>` and a sentence saying what the page answers).
2. **Inputs card:** one `<NumberField>` per input, with its unit (₹, %, years) and a sensible default, so the page shows an answer on first load.
3. **Results card:** the main answer large, then two or three supporting figures (`<ResultRow>`).
4. **How it's calculated:** the formula in words, then in symbols, and what each symbol means.
5. **Source:** a link to the official source.
6. **Disclaimer** (`<Disclaimer />`).

## Look

- One column, max width `max-w-xl`, generous spacing. Mobile first.
- Neutral greys (Tailwind `zinc`) with one accent colour (`emerald-600`) for the main answer and links.
- System font stack. Numbers use tabular figures (`tabular-nums`).
- Cards: white, `rounded-xl`, a 1px `zinc-200` border, `p-5`. No shadows.
- Results update as the user types. No "Calculate" button.

## Components

| Component     | Use                                                                     |
| ------------- | ----------------------------------------------------------------------- |
| `Layout`      | Header with the site name and the list of calculators, and the footer   |
| `NumberField` | A labelled number input with a unit, min, max and step                  |
| `ResultRow`   | A label and a formatted value; `primary` makes it the large main answer |
| `Disclaimer`  | The not-financial-advice note                                           |

New components, new layouts and changes to these rules are always reviewed by a person.

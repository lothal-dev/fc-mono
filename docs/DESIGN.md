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

- Mobile first. From 1024px a fixed left sidebar (site name, calculators grouped as on the home page, current page highlighted) and a centred main area up to `max-w-4xl`. Below 1024px a top bar with the site name and a menu button that opens the same list and closes after a pick (Escape also closes it). Nothing scrolls sideways at 375px.
- The site uses shadcn/ui on Tailwind v4. The theme is CSS variables in `apps/web/src/styles.css`; `apps/web/components.json` configures shadcn.
- The base colour is neutral (greys) and the accent is emerald (`--primary`, emerald-600), used for the main answer and links. Light mode only.
- System font stack. Numbers use tabular figures (`tabular-nums`).
- Cards: white, `rounded-xl`, a thin border, `p-5`. No shadows.
- Inputs are at least 44px tall (`h-11`) and show a focus ring on keyboard focus.
- Results update as the user types. No "Calculate" button.

## Components

| Component     | Use                                                                                          |
| ------------- | -------------------------------------------------------------------------------------------- |
| `Layout`      | Sidebar (1024px and up) or top bar with a menu (below), listing calculators by group; footer |
| `Card`        | A card with an optional title; built on shadcn `Card` (`components/ui`)                      |
| `NumberField` | A labelled number input with a unit, min, max and step; built on shadcn `Input` and `Label`  |
| `ResultRow`   | A label and a formatted value; `primary` makes it the large main answer                      |
| `Disclaimer`  | The not-financial-advice note                                                                |

New components, new layouts and changes to these rules are always reviewed by a person.

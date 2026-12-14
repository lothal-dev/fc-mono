# fc-mono: financial calculators for India

EMI, SIP, PPF, income tax (old and new regime), GST and FD calculators, with Indian number formats (₹, lakh, crore) and the official source for every formula.

> **Status:** early. The EMI calculator is the reference page; the rest are built by the [lightsout](https://github.com/mbaljeetsingh/lightsout) factory from GitHub issues.

## Layout

| Path            | What                                                                             |
| --------------- | -------------------------------------------------------------------------------- |
| `packages/calc` | `@fc/calc`: every calculation as a pure, tested function, plus number formatting |
| `apps/web`      | `@fc/web`: the website (Vite, React, TanStack Router, Tailwind)                  |
| `docs/`         | `PRD.md` (what and for whom), `DESIGN.md` (how pages look)                       |

## Development

```bash
pnpm install
pnpm dev     # the website
pnpm ready   # format, lint and tests
```

## Not financial advice

The calculators give estimates for planning. They are not financial, tax or investment advice.

## Licence

[AGPL-3.0-or-later](LICENSE).

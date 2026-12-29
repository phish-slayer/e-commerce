# Ember & Brew

A demonstration coffee shop, built with React, TypeScript, Tailwind CSS and Vite.

- Six coffees in roast order, with bags drawn as SVG
- Filters, and a search over name, origin and taste
- A cart that survives a page reload
- A demo checkout. It asks for no card details, takes no payment and sends nothing

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # development server
npm run typecheck  # TypeScript check
npm test           # unit tests
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/catalogue/` | The products, how they are drawn, and the filters |
| `src/cart/` | Cart rules (`cart.ts`, no React), its context and its panel |
| `src/checkout/` | The demo checkout |
| `src/ui/` | Button, dialog, quantity picker and money format |

Prices are whole cents, so totals never pick up rounding errors.

There is no backend. Selling for real needs a server that owns prices and stock, plus a payment provider.

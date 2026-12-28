# Ember & Brew

A specialty coffee shop front end, built with React, TypeScript, Tailwind CSS and Vite.

- Browse coffees by roast, and search by name, origin, category or tasting note
- Product details with roast, weight, intensity and tasting notes
- A cart that survives a page reload (kept in the browser)
- A three-step checkout **simulation**: no payment is taken, and no order or email is sent

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # development server
npm run typecheck  # TypeScript check
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data.ts` | The product catalogue and categories |
| `src/context/CartContext.tsx` | Cart state and storage |
| `src/components/` | Header, filters, product cards, cart and checkout |

There is no backend. Selling for real needs a server that owns prices and stock, plus a payment provider.

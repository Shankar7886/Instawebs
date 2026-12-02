# TripCore Technologies

An independent directory for finding, comparing and shortlisting business software. Built with Vite, React, React Router and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # local dev server (http://localhost:5173)
npm run build    # production build in dist/
```

`vercel.json` rewrites every path to `index.html`, so client-side routes work on Vercel.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/data/site.js` | Company name and contact details. **Replace every `PLACEHOLDER` value before launch.** |
| `src/data/catalog.json` | Facts for the 60 listed products (pricing, plans, platforms, sizes, features), from vendors' public information. Not verified with vendors. |
| `src/data/productCopy.js` | TripCore's own tagline, description, strengths and limitations for each product |
| `src/data/brandIcons.js` | Brand marks from the simple-icons project (CC0). Trademarks belong to their owners. |
| `src/data/categories.js`, `industries.js` | 25 categories in 8 groups, 12 industries, filter options |
| `src/data/plans.js`, `guides.js` | Vendor plans and FAQ, buying guides |
| `src/lib/store.jsx` | Shortlist, compare list and form submissions, saved in the browser's localStorage |
| `src/components/` | Layout, header with ⌘K search, footer, directory with filters, cards, forms |
| `src/pages/` | Every page; routes are in `src/App.jsx` |

The company mark in `src/components/ui.jsx` (`LogoMark`) is drawn from `src/assets/logo.svg`.

## Before launch

- Fill in the placeholders in `src/data/site.js`.
- Verify product facts with vendors and remove the "not verified" notices as listings are confirmed.
- Connect `src/components/DemoForm.jsx` and the footer newsletter to a backend. They only save to the browser today.
- Have the legal pages (`src/pages/Legal.jsx`) reviewed by counsel.
- Remove the pre-launch banner in `src/components/Layout.jsx`.

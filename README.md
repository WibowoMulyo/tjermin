# Tjermin Marketplace

A modern shopping-catalog application built for the **PT Daya Rekadigital Indonesia — Frontend Challenge**,
using product data from the [Fake Store API](https://fakestoreapi.com). It focuses on performance,
smooth micro-interactions, and a clean, scalable architecture.

- **Repository:** [https://github.com/WibowoMulyo/tjermin](https://github.com/WibowoMulyo/tjermin)
- **Live URL:** [https://tjermin-marketplace.vercel.app/](https://tjermin-marketplace.vercel.app/)

> The UI follows the provided designs. Product data is real Fake Store data; the
> automotive-themed labels from the mock-ups were replaced with generic e-commerce copy. Prices are
> shown in Rupiah via a fixed, illustrative USD→IDR rate (see [Data & currency](#data--currency)).

---

## Features

**Core**

- **Catalog page** (`/`) — product grid from `GET /products` with loading skeletons and entrance animations.
- **Product detail** (`/products/[id]`) — gallery, specs, quantity selector, related products (`GET /products/:id`).
- **Persistent cart** — add/update/remove; survives a full page refresh (localStorage via redux-persist).
- **Micro-interactions** — page transitions, product-card hover states, animated “Add to Cart” feedback.
- **Responsive** — mobile-first; works on phones and desktop (hamburger nav, mobile filter/sort panel).

**Bonus**

- **Persistent wishlist** — heart on cards (hover) + detail button, navbar badge, dedicated `/wishlist` page.
- **Search** — debounced navbar search, shareable via `?q=`.
- **Filters & sort** — category (from `GET /products/categories`), price range, sort; category is URL-driven (`?category=`).
- **3 view modes** — 3×3 grid, 2×2 grid, and list (list is desktop-only).

---

## Tech Stack

| Concern       | Choice                                | Why                                                                                     |
| ------------- | ------------------------------------- | --------------------------------------------------------------------------------------- |
| Framework     | **Next.js 16** (App Router, React 19) | Server/Client Components, SSR, file routing                                             |
| Language      | **TypeScript**                        | Type safety across data, store, and UI                                                  |
| Styling       | **Tailwind CSS v4**                   | Fast, consistent, responsive utilities + design tokens                                  |
| Data fetching | **TanStack Query v5**                 | Caching, stale-while-revalidate, elegant loading/error states, SSR prefetch + hydration |
| Global state  | **Redux Toolkit + redux-persist**     | Cart & wishlist state, persisted to localStorage                                        |
| Animation     | **Framer Motion**                     | Page transitions, hover, feedback, staggered entrances                                  |

---

## Getting Started

**Requirements:** Node.js 18.18+ (developed on Node 22) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
# open http://localhost:3000

# 3. Production build (also type-checks)
npm run build
npm start
```

No environment variables are required — the app talks directly to the public Fake Store API.

---

## Project Structure

```
src/
├── app/                      # Routes (App Router)
│   ├── layout.tsx            # Root: fonts, Providers, PromoBar, Navbar, Footer
│   ├── template.tsx          # Page-transition wrapper (re-mounts per navigation)
│   ├── providers.tsx         # Redux Provider + TanStack QueryClientProvider (client)
│   ├── page.tsx              # Catalog (Server Component: prefetch + HydrationBoundary)
│   ├── products/[id]/page.tsx# Product detail (awaits params, prefetch)
│   ├── cart/page.tsx         # Cart
│   └── wishlist/page.tsx     # Wishlist
├── components/               # layout / catalog / product / cart / wishlist / ui
├── lib/                      # api, queries, get-query-client, format, filters, product-meta
├── store/                    # index (persist), cartSlice, wishlistSlice, storage, hooks
├── hooks/                    # useHydrated
└── types/                    # product
```

---

## Architecture Highlights

- **Server vs Client Components.** Pages/layout are Server Components; interactivity (cart, filters,
  animations) lives in Client Components marked `"use client"`. Product pages prefetch data on the
  server and stream it down.
- **Data fetching.** `lib/api.ts` wraps the Fake Store endpoints. Server Components prefetch with a
  per-request `QueryClient` (`lib/get-query-client.ts`), then `dehydrate` → `<HydrationBoundary>`, so
  the client mounts with data already in cache (no initial spinner) and revalidates in the background.
- **State.** `cartSlice` and `wishlistSlice` (Redux Toolkit) are combined and wrapped with
  `redux-persist` (localStorage), so both survive refreshes.

---

## How hydration is handled for cart persistence

The persisted cart/wishlist only exist in the **browser** (localStorage). The server can’t know their
contents, so if the client’s first render immediately showed the persisted state, React would report a
**hydration mismatch** (server HTML ≠ first client render).

This project solves it **without** blocking rendering:

1. **No global `<PersistGate>`.** Wrapping the whole app in redux-persist’s `PersistGate` would delay
   rendering the entire catalog until the browser rehydrates — wasting SSR. Instead, `persistStore`
   (in `store/index.ts`) rehydrates the store **in the background**, and the product pages stay fully
   server-rendered.

2. **A `useHydrated()` gate for persisted UI.** Any component that reflects persisted state — the cart
   badge, wishlist badge/heart, the cart and wishlist pages — uses a tiny hook
   (`src/hooks/useHydrated.ts`) that returns `false` during SSR **and the client’s first render**, then
   flips to `true` after mount (`useEffect`). Those components render a neutral placeholder (e.g. no
   badge, or “Loading cart…”) until hydrated, so the server HTML and the first client render **match
   exactly**. The real, persisted values appear on the next paint.

3. **Deterministic price formatting.** `formatIDR()` (`src/lib/format.ts`) builds the thousands
   separators manually instead of using `Intl.NumberFormat`, whose output can differ between the
   server’s and the browser’s ICU builds (separator/currency-symbol spacing). A plain string is
   byte-for-byte identical on both sides, eliminating currency-related hydration mismatches on
   server-rendered prices.

The result: catalog and detail pages are server-rendered for speed/SEO, the cart & wishlist persist
across refreshes, and there are no hydration warnings.

---

## Data & currency

The Fake Store API returns prices in **USD**. To match the Rupiah-based designs, `formatIDR()` converts
using a fixed, illustrative rate (`USD_TO_IDR = 16000`) — this is a catalog demo, not a live store, so a
static rate keeps output deterministic. Product badges (“Popular” / “Best Seller”) are derived from the
real `rating` fields; no discount or stock data is fabricated.

---

## SEO & metadata

Built with Next.js App Router metadata conventions:

- Rich root metadata (title template, description, keywords, Open Graph, Twitter card, `theme-color`).
- **Per-product** metadata via `generateMetadata` (`src/app/products/[id]/page.tsx`) — real title, description, and the product image as the OG image.
- Auto-generated social preview (`src/app/opengraph-image.tsx`), favicon (`src/app/icon.svg`), Apple touch icon, plus `robots.txt` and `sitemap.xml` (`src/app/robots.ts`, `src/app/sitemap.ts`).

Set `NEXT_PUBLIC_SITE_URL` to your deployed URL so `metadataBase` and Open Graph URLs are absolute (on Vercel it also falls back to the deployment URL automatically).

---

## Deployment (Vercel)

1. Push this repository to GitHub/GitLab.
2. Import it at [vercel.com/new](https://vercel.com/new) — Vercel auto-detects Next.js; no configuration needed.
3. (Optional) set `NEXT_PUBLIC_SITE_URL` to your production URL for absolute Open Graph links.
4. Deploy.

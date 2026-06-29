# Aurelia — Modern E-Commerce Storefront

A polished, production-style e-commerce storefront built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS v4**. Browse a curated catalog, add items to a persistent cart, and complete a simulated checkout — all with a clean, premium UI.

> 🛍️ Portfolio project. Product data is mocked and payments are simulated — no backend or real transactions.

### 🔗 [**View Live Demo →**](https://aurelia-store-red.vercel.app)

<p align="left">
  <a href="https://aurelia-store-red.vercel.app"><img alt="Live Demo" src="https://img.shields.io/badge/Live_Demo-Online-22c55e?logo=vercel&logoColor=white" /></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white" />
</p>

---

## 📸 Screenshots

| Home | Catalog |
| --- | --- |
| ![Home page](docs/screenshots/01-home.png) | ![Product catalog](docs/screenshots/02-products.png) |

| Product detail | Cart |
| --- | --- |
| ![Product detail](docs/screenshots/03-product.png) | ![Shopping cart](docs/screenshots/04-cart.png) |

| Checkout |
| --- |
| ![Checkout](docs/screenshots/05-checkout.png) |

---

## ✨ Features

- **Curated catalog** — 12 products across 7 categories with ratings, badges (New / Bestseller / Limited) and rich imagery.
- **Live category filter & sort** — instant client-side filtering by category and sorting by price or rating.
- **Persistent cart** — add, remove and change quantities; the cart survives reloads via `localStorage`.
- **Slide-over cart drawer** — opens automatically when you add an item, with a live subtotal.
- **Product detail pages** — statically generated (`generateStaticParams`) with quantity selector, color swatches and related products.
- **Simulated checkout** — multi-section form with a sticky order summary and an order-confirmation screen.
- **Fully responsive** — mobile-first layout that scales cleanly to desktop.
- **Accessible & fast** — semantic markup, `aria-label`s, `next/image` optimization and prefetched routes.

## 🧱 Tech Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| UI | React 19, Tailwind CSS v4 |
| State | React Context + `localStorage` |
| Fonts | Geist + Playfair Display (`next/font`) |
| Images | `next/image` + Unsplash |

## 🚀 Getting Started

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# production build
npm run build && npm start
```

## 📂 Project Structure

```
aurelia-store/
├── app/
│   ├── page.tsx              # Home — hero, bestsellers, new arrivals
│   ├── products/
│   │   ├── page.tsx          # Catalog with filter & sort
│   │   └── [id]/page.tsx     # Product detail (SSG)
│   ├── cart/page.tsx         # Full cart page
│   ├── checkout/page.tsx     # Simulated checkout
│   └── layout.tsx            # Shell: Navbar, Footer, CartDrawer
├── components/               # Navbar, Footer, ProductCard, CartDrawer, …
└── lib/
    ├── products.ts           # Mock catalog + types
    ├── cart.tsx              # Cart context (persisted)
    └── format.ts             # Currency formatting
```

## 🗺️ Roadmap

- [x] Deploy a live demo to Vercel
- [ ] Product search
- [ ] Wishlist / favorites
- [ ] Real backend + Stripe checkout

## 📄 License

MIT — free to use as a reference or starting point.

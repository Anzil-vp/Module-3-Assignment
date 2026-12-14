# ShopNest React Frontend

A responsive e-commerce frontend built with React, React Router, Context API, Axios, and plain CSS. Designed with a clean, modular API layer so it can connect seamlessly to the Phase 4 backend.

## Live Demo

- **Live URL:** `https://shopnest-assignment.netlify.app/`

## Features

- **Home Page:** Hero banner, brand introduction, and a Featured Products showcase.
- **Products Catalog:** Fetches 100 products from DummyJSON via Axios, with dynamic category filter buttons and live title search.
- **Product Detail Page:** Dynamic `/products/:id` route with image gallery, brand/category badges, stock status, quantity selector, and add-to-cart feedback.
- **Global Cart (Context API):** Add, remove, increase/decrease quantity, clear cart, and automatic `localStorage` persistence with live Navbar badge.
- **Order Summary:** Derived subtotal, 10% tax estimate (`TAX_RATE = 0.10`), and total.
- **Contact Form:** Controlled inputs with client-side validation and confirmation banner.
- **Responsive UI:** Mobile-first CSS with hamburger navigation, responsive CSS Grid, and accessible states.
- **SPA Routing on Netlify:** Configured with `public/_redirects` so refreshing nested routes never returns a 404.

## Tech Stack

- **React 19** (functional components + hooks)
- **Vite**
- **React Router DOM** (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `useParams`)
- **Axios**
- **Plain CSS** (CSS custom properties, Flexbox, CSS Grid)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Switching to the Phase 4 Backend

All API requests go through `src/api/axiosInstance.js`, which reads `VITE_API_BASE_URL` and defaults to `https://dummyjson.com`.

To connect to your real backend later:
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Update `VITE_API_BASE_URL` in `.env` (and in your Netlify site's Environment Variables):
   ```env
   VITE_API_BASE_URL=https://api.your-shopnest-backend.com
   ```
3. Restart the dev server or trigger a new Netlify build. No component changes are required.

## Screenshots

- **Home Page:** `![Home Page](./screenshots/home.png)` *(add screenshot)*
- **Products & Filters:** `![Products Page](./screenshots/products.png)` *(add screenshot)*
- **Product Detail:** `![Product Detail](./screenshots/product-detail.png)` *(add screenshot)*
- **Shopping Cart:** `![Cart Page](./screenshots/cart.png)` *(add screenshot)*

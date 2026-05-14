# Tomashia Royale Furniture

> Elegance Meets Comfort — a premium e-commerce front-end for a Brahmanbaria-based furniture house.

A high-end, breathtaking front-end prototype inspired by Arhaus, Ligne Roset, and Thuma. Built with React (Vite), Tailwind CSS, and Framer Motion.

---

## Quick start

```bash
npm install
npm run dev
```

The dev server opens automatically on http://localhost:5173.

To build for production:

```bash
npm run build
npm run preview
```

---

## Stack

- **React 18** via **Vite** — fast dev server, modern JSX runtime
- **Tailwind CSS** — utility-first styling with a custom luxury palette
- **Framer Motion** — soft fade-ins on scroll, page transitions, hover micro-interactions
- **React Router** — multi-route navigation
- **lucide-react** — line-weight iconography that matches the editorial aesthetic

---

## Project structure

```
tomashia/
├── index.html
├── package.json
├── tailwind.config.js          # brand palette & animations
├── postcss.config.js
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                # entry point + router
    ├── App.jsx                 # app shell, animated route transitions
    ├── index.css               # tailwind layers + brand utilities
    ├── data/
    │   └── products.json       # mock catalog — swap in real products here
    ├── components/             # reusable building blocks
    │   ├── Button.jsx
    │   ├── SectionHeading.jsx
    │   ├── ProductCard.jsx
    │   ├── Navbar.jsx
    │   └── Footer.jsx
    ├── sections/               # landing-page sections
    │   ├── Hero.jsx
    │   ├── Marquee.jsx
    │   ├── FeaturedCategories.jsx
    │   ├── TrendingProducts.jsx
    │   ├── Craftsmanship.jsx
    │   ├── Testimonials.jsx
    │   └── VisitAtelier.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── Shop.jsx            # catalog with filter sidebar, sort, load-more
    │   ├── About.jsx           # manifesto, process, materials, values
    │   ├── Contact.jsx         # info card, form, embedded map, FAQs
    │   └── Placeholder.jsx     # 404
    └── admin/                  # /admin/* — atelier admin panel
        ├── AdminGate.jsx       # passcode gate (default: "royale")
        ├── AdminLayout.jsx     # sidebar + topbar shell
        ├── store.js            # localStorage CRUD for products / orders / settings
        ├── useStoreSnapshot.js # reactive subscription hook
        ├── components/
        │   └── StatusPill.jsx
        └── pages/
            ├── Dashboard.jsx       # stats + recent orders + top pieces
            ├── ProductsList.jsx    # table with search, filter, delete
            ├── ProductForm.jsx     # new + edit (live image preview)
            ├── Orders.jsx          # status tabs + search
            ├── OrderDetail.jsx     # status change, customer, line items
            ├── Customers.jsx       # derived from order history
            └── Settings.jsx        # brand info
```

---

## Brand system

### Palette
Defined in [tailwind.config.js](tailwind.config.js):

| Token | Use |
| --- | --- |
| `cream` / `ivory` | Background — off-white, never pure white |
| `beige-50…300` | Warm neutrals, product card backdrops |
| `taupe-400…600` | Body & secondary text |
| `charcoal-700…900` | Headings, primary buttons, footer |
| `brass-300…500` | Accents — underlines, hover states, eyebrows |

### Typography
- **Playfair Display** — headings, the brand wordmark (Google Fonts, loaded in `index.html`)
- **Inter** — body, UI text

Both are loaded from Google Fonts in [index.html](index.html). No build step needed.

### Motion language
All animations use the `cubic-bezier(0.22, 1, 0.36, 1)` easing — a slow start, soft finish. Section content fades up on first view via Framer Motion's `whileInView`. Hovers on cards and CTAs use `whileHover` for tactile lift.

---

## Swapping in real content

### Products
Edit [`src/data/products.json`](src/data/products.json). Each entry:

```json
{
  "id": "trf-001",
  "name": "Aurelia Velvet Sofa",
  "category": "Living Room",
  "price": 185000,
  "tag": "Bestseller",
  "trending": true,
  "image": "https://your-cdn/aurelia.jpg",
  "description": "..."
}
```

- `category` must be one of: `Living Room`, `Bedroom`, `Dining`, `Office` (used by the filter tabs)
- `trending: true` surfaces the product on the homepage carousel
- `tag` is optional — shown as a small badge

### Imagery
Hero, category, and craftsmanship sections use Unsplash placeholder URLs. Replace the `src=""` values in:

- [src/sections/Hero.jsx](src/sections/Hero.jsx)
- [src/sections/FeaturedCategories.jsx](src/sections/FeaturedCategories.jsx)
- [src/sections/Craftsmanship.jsx](src/sections/Craftsmanship.jsx)
- [src/sections/VisitAtelier.jsx](src/sections/VisitAtelier.jsx)

Use high-resolution lifestyle photography for best results.

### Brand info
Phone, email, and social links are placeholders in [src/components/Footer.jsx](src/components/Footer.jsx).

---

## Responsiveness

Tested down to 360px. Key breakpoints:

- `sm` (640px) — single-column product grid
- `md` (768px) — two-column copy/image splits
- `lg` (1024px) — three-column product grid
- `xl` (1280px) — full four-column grid

The navbar collapses to an animated drawer below `md`.

---

## Admin panel

The atelier admin lives at **`/admin`**. Default passcode: `royale` (also accepts `admin`).

What you can do:
- **Dashboard** — products / orders / revenue / customers, recent orders, best-selling pieces, 7-day revenue trend.
- **Products** — search, filter by category, add new, edit price/description/material/colours/tag/trending, delete. Image URL field has a live preview.
- **Orders** — filter by status (Pending → Delivered), search by ID or customer, change status with one click, view full order detail with customer + line items, print.
- **Customers** — auto-grouped from order history with lifetime spend and last-order date.
- **Settings** — brand name, tagline, contact, address, hours, social URLs.

**Persistence.** Everything writes to `localStorage` under `trf.admin.*` keys — your edits survive reloads but stay on this browser. The storefront (`/shop`, homepage trending) reads from the same store, so admin edits appear publicly immediately. Click *Reset Demo Data* in the sidebar to start over.

**Auth.** Front-end only — anyone with the bundle can read the passcode. Replace `src/admin/AdminGate.jsx` with a real session check once you have a backend.

## Notes for the next iteration

- Hook up a real cart store (Zustand or Context) — the cart icon is mocked with a static count of `2`
- Wire the newsletter form to Mailchimp / Klaviyo
- Add product detail pages (`/shop/:slug`)
- Add `next/image`-style lazy loading once the real CDN is decided
- Replace Unsplash URLs with branded photography before launch
- Swap `src/admin/store.js` from localStorage to a real backend (the function shapes — `getProducts`, `upsertProduct`, `deleteProduct`, etc. — were designed to translate 1:1 to API calls)
- Replace the `AdminGate` passcode with real session auth

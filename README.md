# Zerdali Électrique & Placo Plâtre — زردالي للكهرباء والجبس

Bilingual (العربية RTL / Français LTR) storefront + mock admin dashboard for a
retail shop in Ksar El Boukhari (Médéa): electrical supplies and plasterboard.

Stack: **Vite + React 18 + React Router 6 + Tailwind CSS 3**. No backend — all
data lives in the browser (localStorage).

## Run

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # → dist/
npm run preview
```

## Pages

| Route | What it is |
|---|---|
| `/` | Hero, categories, featured products, why-us, brands, showroom, reviews, CTA |
| `/boutique` | Catalog with category filter, sorting, and search (URL params `?cat=` / `?q=`) |
| `/produit/:slug` | Product detail: gallery, price, qty, add-to-cart, specs, related |
| `/panier` | Cart table + checkout form → creates a real order in the store |
| `/a-propos` | Story, values, stats, opening hours, contact |
| `/contact` | Contact form → writes into the admin inbox |
| `/admin` | **Mock dashboard** — demo login: `admin@zerdali.dz` / `zerdali2026` |
| `/admin/produits` | Products table + modal editor — create / edit / delete |
| `/admin/messages` | Inbox with filters, detail pane, status toggle, reply |
| `/admin/commandes` | Orders with status changes and expandable item lists |
| `/admin/parametres` | Shop settings + reset demo data |

## How the mock backend works

`src/store/StoreContext.jsx` is a single React context holding:

- `products` — seeded from `src/data/catalog.js`
- `orders` — 5 seeded orders
- `messages` — 4 seeded messages
- `cart` — the live cart

Everything is persisted to `localStorage` under `zerdali-store-v1`, so a
product added in the admin appears instantly in the shop, a message sent from
`/contact` lands in the inbox, and a checkout creates an order.

### Admin login (demo)

Open `/admin` and use:

- **Email:** `admin@zerdali.dz`
- **Password:** `zerdali2026`

The credentials are printed in a blue card on the login screen, with a button
that fills them for you. Auth is just a flag in `localStorage`
(`zerdali-admin`) — **demo-only, not real security.**

### Toasts

Every admin action shows a toast (top-center, auto-dismiss 3.4s): product
added / updated / deleted, message read / unread / replied / deleted, order
status changed / deleted, settings saved, demo reset, login success/failure.

### Swapping in a real backend later

Replace the actions inside `StoreContext` (`saveProduct`, `deleteProduct`,
`addMessage`, `replyToMessage`, `createOrder`, `setOrderStatus`, …) with `fetch`
calls — components only ever call those functions, so nothing else changes.

## Bilingual / RTL

`src/i18n/LanguageContext.jsx` flips `document.documentElement.dir` between
`rtl` and `ltr`, sets `lang`, and persists the choice (`zerdali-lang`).
Default is Arabic. Components use logical utilities (`ms-*`, `ps-*`, `start-*`,
`border-s-*`) so the layout mirrors correctly.

## Content & images

- Real business data from the Facebook page: name, phone `+213 671 39 93 02`,
  address (Cité 148 logements / Zibouch, Ksar El Boukhari), Instagram handle,
  follower count.
- `public/cover.jpg` and `public/shop-1.jpg` are real photos from the page.
- `public/products/*.svg` are generated illustrations
  (`scripts/gen-products.mjs`) — swap them for real product photos by editing
  the `image` field of each product (in the admin modal or in `catalog.js`).
- Products, prices, orders and messages are **demo content** for presentation.

## Design tokens

Extended in `tailwind.config.js`:

- `brand-*` — electric blue scale (`brand-700 #1d4ed8`)
- `electric-400` — yellow accent (`#facc15`)
- `slate-*` — neutrals
- Fonts: `font-heading` → Cairo, `font-body` → Inter
- Helpers in `src/styles/index.css`: `.bg-circuit` (dark blue grid),
  `.glow-blue`, `.glow-yellow`, `.bar-electric`, `.btn-primary`, `.card`,
  `.field`, `.chip`

## Still to do

- [ ] Replace demo products/prices with the shop's real catalog
- [ ] Real product photos instead of SVG illustrations
- [ ] Real backend (products, orders, messages, auth)
- [ ] Cloudflare Pages / git deploy
- [ ] WhatsApp order notifications
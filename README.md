# Solène — Fine Jewelry Demo Storefront

A polished, responsive fine jewelry demo storefront built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Designed to be presented to jewelry brands and quickly rebranded for client launches.

No database, paid APIs, or environment variables are required. Ready for one-click deployment on Vercel.

---

## Features

- **Editorial Home**: Full-screen hero with sculptural gold jewelry over reflective water, animated diagonal light rays, asymmetric collections spread, pale-gold bestsellers band, atelier story split, gifting highlight, and newsletter signup.
- **Shop Archive (`/shop`)**: Live search, category filter, material filter (18K Gold Vermeil, Gold-Plated, Sterling Silver), max-price slider, sorting, active filter chips, URL query sync, and mobile slide-over filter drawer.
- **Product Detail (`/product/[slug]`)**: Image gallery, material & finish details, size selector, interactive size guide modal, care accordion, add-to-bag, wishlist toggle, and related pieces.
- **Persistent Bag & Wishlist**: Slide-over bag drawer with live subtotal, free-shipping progress bar, quantity controls, and browser `localStorage` persistence. Dedicated `/wishlist` page.
- **Egypt-Ready Demo Checkout (`/checkout`)**: All 27 Egyptian governorates with dynamic delivery fee & ETA, complimentary shipping threshold, optional gift wrap & note, Egyptian mobile phone validation, and demo payment choices (Cash on Delivery, InstaPay preview, Card preview with **no real card fields**). Clear demo banner and order confirmation view.
- **Editorial & Support Pages**: `/about`, `/contact`, `/faq`, `/shipping-returns`, `/care-guide`, `/privacy`, `/terms`, and a custom `404` page.
- **Accessibility & Motion**: Keyboard navigable, visible focus states, semantic landmarks, reduced-motion support via `MotionConfig` + CSS `prefers-reduced-motion`, per-page metadata, and Open Graph previews.

---

## Easy Rebranding Guide

This project isolates customization to **three files**:

### 1. Brand Identity, Contacts, Fees & Credit
Edit **`src/config/site.ts`** to change:
- `brand` — name, logo wordmark, tagline, description, origin city, site URL
- `hero` — eyebrow label, serif headline lines, CTA label/link, right-side detail card
- `currency` — currency code (`EGP`), locale, free-shipping threshold, gift-wrap fee
- `contact` — email, phone, WhatsApp URL, studio address, opening hours
- `social` — Instagram, Pinterest, TikTok handles and links
- `navigation` & `footer` — primary nav and footer columns
- `demo` — demo banner copy and InstaPay preview handle
- `governorates` — delivery fees and estimated arrival windows for all 27 Egyptian governorates
- `credit` — footer credit text and URL

### 2. Colors & Typography
Edit **`src/styles/theme.css`** to change the entire palette:
- `--color-brown` (`#603E1E`) — primary brand background
- `--color-espresso` (`#2c1a0b`) — deepest dark surface
- `--color-pale-gold` (`#F1D9A8`) — primary text on dark & light section backgrounds
- `--color-gold` (`#FFC34D`) — glowing gold accents & primary actions

Font families are loaded via `next/font/google` in `src/app/layout.tsx` (`Cormorant Garamond` and `Jost`).

### 3. Products, Collections, FAQs & Size Guides
Edit **`src/data/products.ts`** to add, remove, or edit:
- `PRODUCTS` — all 16 jewelry pieces (prices as numbers in EGP, sizes, materials, dimensions, care notes, image paths)
- `COLLECTIONS` — the 4 editorial collection cards on the homepage
- `SIZE_GUIDE` — ring, necklace, and bracelet sizing tables
- `FAQS` — expandable FAQ items

---

## Images (`/public/images/`)

Currently generated and included (7 cohesive warm studio images):
- `hero.jpg` — Sculptural hammered 18K gold cuff on dark reflective water (16:9)
- `ring-wave.jpg` — Sculptural wave signet ring on warm stone pedestal
- `ring-stack.jpg` — Brushed 18K gold vermeil & sterling silver stacking trio on travertine
- `ring-dome.jpg` — High-polish sterling silver dome ring on champagne silk
- `necklace-herringbone.jpg` — Fluid gold-plated herringbone collarbone chain on sand suede
- `earrings-hoops.jpg` — Sculptural molten-gold teardrop hoops on walnut slate
- `bracelet-beaded.jpg` — Fine-link beaded chain bracelet on champagne linen cushion

Optional image slots not yet generated (due to an image generation quota limit during build). The storefront cleanly reuses matching category studio shots in the meantime; if you generate or photograph these later, drop them into `public/images/` and update the matching paths in `src/data/products.ts`:
- `editorial.jpg` — Atelier bench craftsmanship still life (used on Home story & About)
- `necklace-medallion.jpg` — Fluted coin medallion pendant on warm umber plinth
- `necklace-lariat.jpg` — Sterling silver lariat drop necklace on limestone
- `earrings-ribbon.jpg` — Hammered gold-plated ribbon drop earrings
- `bracelet-bangle.jpg` — Hinged oval vermeil bangle on travertine arch

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js build settings — **no environment variables are required**.
4. Click **Deploy**.

---

Designed & developed by [Norhan Hazem](https://www.linkedin.com/in/norhan-hazem/).

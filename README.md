# Tumbler Stores.ng

A full-stack e-commerce store for Tumbler Stores — fashion & streetwear retail with a
Paystack-powered checkout, customer accounts, first-order free shipping, and an admin
dashboard for running the business day-to-day.

**Stack:** Next.js 14 (App Router, TypeScript) · Prisma + PostgreSQL · NextAuth (credentials)
· Tailwind CSS · Zustand (cart) · Paystack API

## What's included

- **Storefront** — homepage (featured/new/best-sellers, promo banner, testimonials, category
  tiles), shop page with search/category/size/colour/price filters, product detail pages with
  multiple images, sizes, colours, stock status, WhatsApp enquiry, and related products.
- **Cart & Checkout** — client-side cart (persisted to localStorage), checkout collects
  customer + delivery info, applies discount codes and first-order free shipping
  automatically, and supports **Paystack** (card/bank/USSD) or **manual bank transfer**.
- **Payments** — Paystack transaction initialize + webhook (`charge.success` auto-marks
  orders `PAID`) + a verify-on-return fallback on the success page.
- **Accounts** — signup/login, email verification, forgot/reset password, profile, order
  history, saved addresses, wishlist. First-order free shipping is tracked per account.
- **Admin dashboard** (`/admin`, requires an `ADMIN` user) — sales overview, product
  CRUD, order list/detail with status changes (`Pending → Paid → Processing → Shipped →
  Delivered`, plus `Cancelled/Refunded/Failed`), customer list, discount codes, and
  shipping-fee-by-state + free-shipping settings.
- **Legal pages** — About, Contact, FAQ, Shipping Policy, Return & Refund Policy, Privacy
  Policy, Terms & Conditions.
- **SEO/analytics basics** — per-page metadata, `sitemap.xml`, `robots.txt`, optional GA4 and
  Meta Pixel (enabled by setting their env vars).

Everything here — source code, admin login, and the database — is yours. There's no
third-party account holding your store hostage; you (or whoever hosts this) own the domain,
hosting, and Paystack account directly.

## Getting started

```bash
npm install
cp .env.example .env   # then fill in real values (see below)

# Start a local Postgres (or point DATABASE_URL at one you already have)
docker compose up -d

npx prisma migrate dev --name init
npm run db:seed        # creates an admin user + sample products
npm run dev
```

Visit `http://localhost:3000`. Seeded admin login: `admin@tumblerstores.ng` / `Admin123!`
— **change this password before going live.**

## Required environment variables

See `.env.example` for the full list with comments. At minimum for local dev:

- `DATABASE_URL` — Postgres connection string.
- `NEXTAUTH_SECRET` — random string (`openssl rand -base64 32`).
- `PAYSTACK_SECRET_KEY` / `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` — from your
  [Paystack dashboard](https://dashboard.paystack.com/#/settings/developer). Use the **test**
  keys until you're ready to accept real payments, then swap in live keys and set your
  webhook URL (see below) in the Paystack dashboard.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_BUSINESS_PHONE`, `NEXT_PUBLIC_BUSINESS_EMAIL` —
  used by the WhatsApp button, footer, and Contact page.

### Paystack webhook

In the Paystack dashboard, set the webhook URL to:

```
https://<your-domain>/api/paystack/webhook
```

This is what automatically flips an order to `PAID` the moment a payment succeeds — no manual
checking required. The checkout success page also re-verifies the transaction as a fast
fallback in case the webhook is delayed.

## What's stubbed / needs finishing before launch

This is a working MVP end-to-end, but a few things are intentionally simplified and should be
finished before you launch for real customers:

- **Email sending** — verification and password-reset links are logged to the server console
  (`src/lib/mailer.ts`) unless you fill in `SMTP_*` env vars *and* wire up a real provider
  (Resend, Postmark, SendGrid, etc.) in that file. Right now setting the env vars alone does
  not send real email — the `TODO` in `mailer.ts` marks exactly where to add it.
- **Product image uploads** — the admin product form takes image URLs (paste a hosted link)
  rather than a file upload. Add Cloudinary/S3/UploadThing if you want to upload from your
  phone/computer directly.
- **Manual bank transfer proof** — customers are asked to send their payment receipt via
  WhatsApp rather than uploading a file on the site; an admin then manually marks the order
  `Paid`.
- **Testimonials** are seeded directly in the database (see `prisma/seed.ts`) rather than
  editable from the admin dashboard — ask if you'd like an admin screen for these.
- **Analytics** (GA4/Meta Pixel) only activate if you set their env vars — otherwise no
  tracking scripts load.

## Note on a second scaffold in this repo

`src/routes/`, `src/router.tsx`, `src/lib/stripe.ts`, `src/components/BuyButton.tsx`,
`src/data/products.ts`, and `src/styles.css` are a different, unrelated starter (TanStack
Router + Stripe) that was uploaded directly to this repo separately from this build. They're
kept as-is per request but are **not** part of the live app — Next.js only reads from
`src/app`, so none of those files run. `public/favicon.ico` and `public/placeholder.png` from
that upload *are* reused as this site's favicon and fallback product image. Let me know if
you'd like the unused files removed for a cleaner repo.

## Project structure

```
prisma/schema.prisma      Data model (products, orders, users, discounts, shipping, settings)
prisma/seed.ts            Sample products, admin user, shipping rates
src/app/                  Pages & API routes (Next.js App Router)
  ├─ (storefront pages: /, /shop, /product/[slug], /cart, /checkout, /account/*, legal pages)
  ├─ admin/               Admin dashboard (protected, ADMIN role only)
  └─ api/                 Route handlers (auth, checkout, Paystack, wishlist, admin CRUD)
src/components/           Shared UI (Header, Footer, ProductCard, WhatsAppButton, ...)
src/lib/                  Prisma client, auth config, Paystack helpers, shipping/pricing logic
src/store/cart.ts         Client-side cart (Zustand + localStorage)
src/middleware.ts         Route protection for /account and /admin
```

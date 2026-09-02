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
— **change this password before going live.** A demo customer login (`test@test.com` /
`Test1234!`, pre-verified) is also seeded so reviewers can log in without going through
signup/email verification — **remove or change this account before real customers use the
site** (see "Deploying to Render" below).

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

## Deploying to Render

This repo includes a `render.yaml` Blueprint that provisions a free Postgres database and a
web service together. Steps:

1. **Push this repo to GitHub** (already done if you're reading this from the repo).
2. **Sign up / log in at [render.com](https://render.com)** and connect your GitHub account
   when prompted, authorizing access to the `keyu` repository.
3. Click **New +** (top right) → **Blueprint**.
4. Select the `keyu` repository and the branch to deploy (`main`). Render will detect
   `render.yaml` and show you a plan: one Postgres database (`tumbler-stores-db`) and one web
   service (`tumbler-stores`), both on the free tier.
5. Click **Apply** / **Create**. Render provisions the database first, then builds the web
   service (`npm install && npx prisma generate && npx prisma migrate deploy && npm run
   db:seed && npm run build`). This first build takes a few minutes. The `db:seed` step runs
   automatically on every build — it only ever upserts fixed demo data, so re-running it on
   each deploy is safe and never duplicates anything. This matters because Render's **Shell**
   tab (the usual way to run one-off commands like this) is a paid-plan feature, so the free
   tier has no way to run it manually.
6. Before (or right after) the first successful deploy, open the web service → **Environment**
   tab and fill in the variables marked "sync: false" in `render.yaml` — these are secrets
   Render can't generate for you:
   - `NEXTAUTH_URL` and `NEXT_PUBLIC_SITE_URL` — both set to your Render URL, e.g.
     `https://tumbler-stores.onrender.com` (shown at the top of the service page once created).
   - `PAYSTACK_SECRET_KEY` / `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` — from the Paystack dashboard.
     Use **test** keys for the client-review deploy; only switch to live keys once you're ready
     to accept real payments (and set the webhook, see above).
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_BUSINESS_PHONE`, `NEXT_PUBLIC_BUSINESS_EMAIL`,
     `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_TIKTOK_URL`, and the `NEXT_PUBLIC_BANK_*` values.
     (`.env.example` has the full list with descriptions.)
   `NEXTAUTH_SECRET` and `DATABASE_URL` are filled in automatically by the blueprint — leave
   those as-is.
7. Saving environment variables triggers a redeploy automatically, which re-runs the build
   command above — including the seed step, so the admin login, the demo customer login
   (`test@test.com` / `Test1234!`), and sample products/shipping rates are ready without you
   needing to run anything by hand.
8. Visit the Render URL — that's the link to send for review.

**Two free-tier things to expect:** the free web service spins down after 15 minutes of no
traffic, so the *first* request after a quiet period can take 30–60 seconds to wake up (normal,
not broken — just refresh). The free Postgres database expires after 30 days, which is fine for
a short review window but not for anything long-lived.

**Swapping in Supabase later:** Supabase is just managed Postgres, and Prisma doesn't care which
Postgres it talks to — so moving off Render's free database only means replacing the
`DATABASE_URL` environment variable with Supabase's connection string (found in Supabase under
Project Settings → Database → Connection string, using the "URI" / pooled format), then
triggering a **Manual Deploy** on Render so `prisma migrate deploy` and `db:seed` run against
the new database automatically. No code changes needed, and nothing to run by hand afterward
to repopulate it.

**Moving to Vercel for the final production deploy:** Vercel is Next.js's own platform and a
natural landing spot once the client signs off. The same environment variables apply; Vercel
doesn't host Postgres itself, so you'd point `DATABASE_URL` at whichever database ends up being
permanent (Supabase, Render's paid Postgres, or otherwise) rather than Render's free one.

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

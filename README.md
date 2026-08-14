# SKZM — E-Commerce Website

A dark, luxury streetwear e-commerce site for **SKZM**, built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

---

## 1. Run it locally

You need [Node.js](https://nodejs.org) 18.17+ installed.

```bash
cd skzm
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

To build for production:

```bash
npm run build
npm run start
```

---

## 2. Deploy it

The easiest path is [Vercel](https://vercel.com) (made by the creators of Next.js):

1. Push this folder to a GitHub repo
2. Import the repo at vercel.com → New Project
3. Click Deploy — no configuration needed

Netlify, Render, or any Node host will also work.

---

## 3. Add / edit products

**The easiest way:** once you've connected the database (see section 9), just use **`/admin/products`** on your live site — add, edit, delete products, and upload real photos, all through a normal form. No coding required.

Before the database is connected, the site starts from a starter catalog defined in `src/lib/seedProducts.ts` — that file is only used once, to fill the database the first time it runs.

---

## 4. Replace placeholder imagery

Every image in this project is a **generated placeholder**, clearly labeled "REPLACE WITH PRODUCT PHOTO" or similar, so nothing looks accidentally real:

| Location | What to replace it with |
|---|---|
| `public/products/*.jpg` | Real product photography |
| `public/brand/hero-bg.jpg` | Homepage hero campaign image or video still |
| `public/brand/statement-bg.jpg` | Editorial image for the "Not Made For Everyone" section |
| `public/brand/collection-bg.jpg` | Lookbook image for the SKZM/001 collection banner |
| `public/brand/about-hero.jpg` | About page header image |
| `public/products/cat-*.jpg` | Category tile images (tees, hoodies, caps, shorts, accessories) |

Keep the same filenames and things will just work, or update the path in the relevant component/`products.ts`.

Your actual logo (extracted and cleaned up from the file you uploaded) is already in place at `public/brand/skzm-logo-white.png` and `skzm-logo-black.png`.

---

## 5. Connect real checkout (important)

**This site does not process fake payments anywhere.** The `/checkout` page shows the cart, subtotal, and a shipping form, but intentionally stops short of charging a card. You have two real options:

### Option A — Shopify (fastest to launch)
Move this product catalog into a Shopify store and either:
- Hand off entirely to **Shopify Checkout** (simplest), or
- Keep this custom frontend and pull products via the **Shopify Storefront API**, then redirect to Shopify's hosted checkout for payment — Shopify handles PCI compliance, tax, and fulfillment for you.

### Option B — Stripe (fully custom)
- Add **Stripe Checkout** or **Stripe Elements** to `src/app/checkout/page.tsx`
- Build a small backend (a Next.js API route is enough) to:
  - Create a Stripe Checkout Session or Payment Intent
  - Store orders in a database
  - Handle Stripe webhooks for order confirmation
- Never put a secret Stripe key in frontend code — it belongs in a server-side API route or environment variable.

---

## 6. Connect the newsletter & contact form

Both `Newsletter.tsx` and `ContactForm.tsx` have a `TODO` comment showing exactly where to add a `fetch()` call to your email provider (Klaviyo, Mailchimp, Resend, etc). Right now they just show a success state locally.

---

## 7. Project structure

```
src/
  app/
    page.tsx                 → Homepage
    shop/page.tsx             → Shop with filtering
    product/[slug]/page.tsx   → Product detail page
    collection/drop-001/      → Collection page
    about/page.tsx
    contact/page.tsx
    checkout/page.tsx
    layout.tsx                → Root layout, fonts, nav/footer
    sitemap.ts / robots.ts    → SEO
  components/                 → All reusable UI components
  lib/
    products.ts               → EDIT THIS to manage products
    types.ts
    CartContext.tsx           → Cart state (React Context + localStorage)
public/
  brand/                      → Logo + hero/editorial images
  products/                   → Product + category images
```

---

## 9. Admin dashboard — make it fully live (Supabase)

Visit **`/admin`** on your site (e.g. `https://skzm.vercel.app/admin`) to manage products and images. This uses **Supabase** for both the product database and image storage — one dashboard for both.

### Step 1 — Connect Supabase to your Vercel project
If you haven't already: in your Vercel project, go to **Storage** tab → **Connect Database** → **Supabase** → follow the prompts to create/connect a project. This automatically adds several environment variables to your Vercel project, including `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` — the app is already set up to use these, no manual configuration needed.

(You can see them under your Vercel project → **Settings** → **Environment Variables** — you don't need to change anything there.)

### Step 2 — Create the products table
1. Go to **supabase.com** → open your project → click **SQL Editor** in the left sidebar
2. Click **New query**, paste this in, and click **Run**:

```sql
create table if not exists skzm_products (
  slug text primary key,
  name text not null,
  price numeric not null default 0,
  category text not null,
  colors text[] not null default '{}',
  sizes text[] not null default '{}',
  images text[] not null default '{}',
  description text,
  details text[],
  materials text,
  fit text,
  is_new_drop boolean default false,
  is_drop001 boolean default false,
  inventory integer default 0
);

alter table skzm_products disable row level security;
```
(Row-level security is disabled here to keep this simple — the app talks to this table only from the server using a privileged key, never directly from visitors' browsers. The table is named `skzm_products` — not just `products` — so it can't collide with any other app's data that might already exist in the same Supabase project.)

### Step 3 — Create the image storage bucket
1. In Supabase, click **Storage** in the left sidebar → **New bucket**
2. Name it exactly `skzm-products` → toggle **Public bucket** ON → **Create bucket**

That's it — no policies to configure. Uploads go through the server using the service role key (full access), and the public toggle just makes uploaded images viewable by visitors.

### Step 4 — Redeploy
Go to your Vercel project → **Deployments** → **⋯** on the latest deployment → **Redeploy**.

That's it. Now:
- Go to `/admin/products` → **Add Product** or **Edit** any product → click **Upload Image** → pick a photo from your computer
- It uploads for real and shows up on the actual product/homepage for every visitor immediately (refresh to see it)

### Set your admin password
Do this before sharing your `/admin` link with anyone:
1. In Vercel: project → **Settings** → **Environment Variables**
2. Add `NEXT_PUBLIC_ADMIN_PASSWORD` with a real password of your choosing
3. Redeploy

⚠️ This password check happens in the browser — fine for keeping casual visitors out, but not bank-grade security. The database and storage policies above are also intentionally open (no login required to read/write) to keep setup simple for a one-person store. If that ever matters more to you, add Supabase Auth and real row-level security policies instead.

### What you get once connected
- **Products tab** — add, edit, delete products, upload real photos — all changes are instant and public
- **Orders tab** — ready to show real orders once checkout is connected to Shopify or Stripe (see section 5)
- **Overview / Settings** — live stats pulled from the real catalog

If Supabase isn't connected yet, the site still works using starter data, but admin changes won't be shared with visitors and image uploads will show a clear "not connected" message instead of failing silently.

---

## 8. Pre-launch checklist

- [ ] Replace all placeholder images with real photography
- [ ] Update product data, prices, and inventory counts in `products.ts`
- [ ] Connect Shopify or Stripe for real checkout
- [ ] Connect newsletter + contact form to a real email provider
- [ ] Update social links in `Navbar.tsx` and `Footer.tsx` (currently point to instagram.com / tiktok.com placeholders)
- [ ] Update `support@skzm.com` in `contact/page.tsx` to your real support email
- [ ] Set your real domain in `metadataBase` (`layout.tsx`) and `sitemap.ts` / `robots.ts`
- [ ] Test on real mobile devices (iPhone + Android)

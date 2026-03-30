# PriceWatch 🔍

> Monitor SaaS pricing pages. Get alerted when prices change.

A Next.js 14 landing page with working waitlist email capture via Resend.

---

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Resend** — transactional email API (free tier: 3,000 emails/month)

---

## Local development

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```
RESEND_API_KEY=re_your_key_here
NOTIFY_EMAIL=you@youremail.com
FROM_EMAIL=onboarding@resend.dev
```

> **Getting a Resend API key:**
> 1. Go to [resend.com](https://resend.com) and create a free account
> 2. Go to API Keys → Create API Key
> 3. Copy and paste into `.env.local`
>
> For testing without a custom domain, use `onboarding@resend.dev` as `FROM_EMAIL`.
> To use your own domain (e.g. `hello@pricewatch.app`), verify it in the Resend dashboard.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

### Step 1 — Push to GitHub

1. Create a new repo on [github.com](https://github.com/new)
2. In your project folder, run:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/pricewatch.git
git push -u origin main
```

### Step 2 — Import on Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your `pricewatch` repo
4. Click **Deploy** (default settings are fine)

### Step 3 — Add environment variables

After importing, before deploying (or in Settings → Environment Variables):

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | `re_your_key_here` |
| `NOTIFY_EMAIL` | `you@youremail.com` |
| `FROM_EMAIL` | `onboarding@resend.dev` |

### Step 4 — Redeploy

After adding env vars, go to **Deployments → Redeploy** to pick them up.

That's it — your site is live! 🚀

---

## How the waitlist works

When someone submits their email:

1. `POST /api/waitlist` is called
2. Resend sends **you** a notification email with the signup
3. Resend sends the **user** a confirmation email

All emails are sent via `resend` npm package using your API key.

---

## Project structure

```
pricewatch/
├── app/
│   ├── api/waitlist/route.ts   ← Resend API endpoint
│   ├── layout.tsx              ← Fonts, metadata, SEO
│   ├── page.tsx                ← Home page
│   └── globals.css
├── components/
│   ├── Nav.tsx
│   ├── Hero.tsx
│   ├── WaitlistForm.tsx        ← Reusable form (used in Hero + CTA)
│   ├── SocialStrip.tsx
│   ├── HowItWorks.tsx
│   ├── DashboardPreview.tsx
│   ├── Features.tsx
│   ├── Pricing.tsx
│   ├── BlogSection.tsx
│   ├── FinalCTA.tsx
│   └── Footer.tsx
├── .env.local                  ← Your secrets (never commit this)
├── .env.example                ← Template for others
└── tailwind.config.ts
```

---

## Customisation

- **Change colours** — edit `tailwind.config.ts`, look for `accent`, `paper`, `ink`
- **Change copy** — all text lives directly in the component files
- **Add blog posts** — edit the `posts` array in `components/BlogSection.tsx`
- **Add your domain** — verify it in Resend dashboard, then update `FROM_EMAIL`

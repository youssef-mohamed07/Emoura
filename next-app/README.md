# Emoura · Next.js

E-commerce site for Emoura natural beauty products. Built with Next.js 16 (App Router), TypeScript, and Tailwind CSS.

## Stack

- Next.js 16 (App Router)
- React 18, TypeScript
- Tailwind CSS
- nodemailer for order email notifications
- Meta Pixel + Conversions API (`/api/meta-event`)

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in Gmail SMTP credentials
npm run dev
```

The dev server starts on http://localhost:3000.

## Routes

- `/` – home (hero, categories, products grid, filters/sort)
- `/about` – about page
- `/contact` – contact form (WhatsApp + email links)
- `/favorites` – saved favorites (localStorage)
- `/checkout` – order form (validates Egyptian phone)
- `/success` – order confirmation
- `POST /api/send-order` – sends order email via Gmail SMTP
- `POST /api/meta-event` – forwards tracking events to the Meta Conversions API

## State

- Cart and favorites persist in `localStorage` under `emoura-cart` and `emoura-favorites`.
- Language (ar/en) persists under `emoura-lang`.
- All shared state lives in `components/StoreProvider.tsx` and `components/UIProvider.tsx`.

## Deploy

Deployed on Vercel (project `emoura`, root directory `next-app`) at https://emouraa.com. Every push to `main` goes live; other branches get a preview URL. Env vars from `.env.example` are set in the Vercel project settings.

`npm run typecheck` checks types; `npm run build` is what Vercel runs.

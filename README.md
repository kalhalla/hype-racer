# Hype Racer

A branded HTML5 racing game prototype for Hype Energy, with an illustrative commercial activation layer.

## What this is

This repository contains a working prototype demonstrating three things:

1. **A playable consumer experience** — a 60-second arcade racer across three circuits (Le Mans, Silverstone, Monza), with six AI competitors, three Hype-product-themed power-ups, and mobile-first controls.
2. **A commercial activation layer** — email capture flow, prize tiers (welcome / digital / monthly champion), referral mechanics. *No real data is captured; all flows are visual prototypes.*
3. **A measurement framework** — Brand Dashboard showing what the campaign would measure: plays, leads, sales attribution, distributor activations, audience insights, ROI. *All figures illustrative; clearly watermarked throughout.*

The game is fully functional. Everything else demonstrates what could be built.

## Routes

- `/` — Landing page with framing for Bertrand
- `/race` — The playable game
- `/hub` — Player Hub (consumer commercial layer)
- `/dashboard` — Brand Dashboard (B2B measurement framework)

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploying to Vercel from GitHub

This is the simplest deployment route and is what Bertrand will see at the live URL.

### One-time setup

1. **Create a GitHub repository**
   - Go to https://github.com/new
   - Name it `hype-racer` (or whatever you prefer)
   - Keep it private if you want; public is fine too
   - Don't initialise with a README — you have one
   - Click "Create repository"

2. **Push this code to the repo**
   - In a terminal, from this folder:
     ```bash
     git init
     git add .
     git commit -m "Initial commit — Hype Racer prototype"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/hype-racer.git
     git push -u origin main
     ```

3. **Connect Vercel to GitHub**
   - Go to https://vercel.com and sign in (use the GitHub login if you don't have a Vercel account yet — fastest)
   - Click "Add New" → "Project"
   - Import the `hype-racer` repository
   - Vercel auto-detects Next.js. Default settings are fine.
   - Click "Deploy"
   - First deploy takes about 90 seconds. You'll get a URL like `hype-racer-abc123.vercel.app`

4. **Optional: custom domain**
   - In Vercel project → Settings → Domains
   - Add the domain you want (e.g. `racer.hype.com` or a separate `hype-racer.com`)
   - Vercel gives you a CNAME record to add to the DNS provider for that domain
   - Once DNS propagates (minutes to hours), the domain is live

### Future updates

Any time you push to the `main` branch on GitHub, Vercel auto-deploys. No further configuration needed.

```bash
git add .
git commit -m "Description of change"
git push
```

You can also use Vercel preview deployments — push to a branch other than `main` and Vercel will create a preview URL you can share for review before merging.

## Tech stack

- **Next.js 14** — React framework with file-based routing
- **TypeScript** — Type safety throughout
- **Recharts** — Dashboard charts
- **Lucide React** — Icons
- **Vercel** — Hosting

No backend yet. Leaderboard uses `localStorage` as a placeholder. Real implementation would add:

- **Supabase** for player data, scores, leaderboards
- **Resend** or similar for transactional email
- **Vercel API routes** for server-side score validation and email capture
- **GA4 / Mixpanel** for analytics
- **GDPR-compliant** data handling and age gating per UK regulation

## Project structure

```
app/
├── layout.tsx           Shared shell, navigation
├── page.tsx             Landing page
├── globals.css          Global styles, brand utilities
├── race/page.tsx        Game route
├── hub/page.tsx         Player Hub
└── dashboard/page.tsx   Brand Dashboard
components/
├── shared/Nav.tsx       Persistent top navigation
└── racer/RacerGame.tsx  The game itself
lib/
├── brand.ts             Brand colour tokens
└── mockData.ts          All illustrative figures (kept consistent across panels)
```

## Notes

- The "illustrative" watermarking on the dashboard is deliberate. It protects credibility — Bertrand should never feel he's looking at fabricated data without knowing it.
- All commercial-layer flows are visual prototypes only. No emails are captured, no codes are validated, no prizes are fulfilled.
- The game uses `localStorage` for the leaderboard so it persists across sessions on the same device, but does not sync across devices.

---

Built by Khal Khalaf · April 2026

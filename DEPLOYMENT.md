# Deploying KnowCrics to Vercel

KnowCrics is a Vite + React + TypeScript single-page application (SPA) configured for zero-friction deployment on Vercel.

## 1. Prerequisites
- Node.js 18+ installed locally
- A [Vercel](https://vercel.com) account
- Your repository pushed to GitHub, GitLab, or Bitbucket

## 2. Local Production Check
```powershell
npm.cmd install
npm.cmd run build
npm.cmd run preview
```

## 3. Vercel Project Settings
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

SPA route fallback and security headers are already configured in `vercel.json`.

## 4. Environment Variables (Optional Live Scores)
By default, `/live-scores` runs in clearly labeled **Demonstration Data** mode. To connect a legitimate cricket data provider (e.g., CricAPI or Sportmonks):
1. Copy `.env.example` to `.env` locally (never commit `.env`).
2. Set `VITE_CRICKET_API_URL` and `VITE_CRICKET_API_KEY` in Vercel **Project Settings → Environment Variables**.
3. Trigger a redeploy.

## 5. SEO Assets Included
- `public/favicon.svg` — KnowCrics SVG logo & favicon
- `public/robots.txt` — crawler instructions
- `public/sitemap.xml` — primary route sitemap (update domain if using a custom domain)

# مِداد — WEBSITE

A modern, fast, bilingual-friendly (RTL-ready) static website for **مِداد** — a digital studio in Laghouat, Algeria. Built with plain **HTML + CSS + vanilla JS** — no framework, no build step, deployable anywhere.

> ⚠️ **Placeholder content:** the brand name, email (`salam@midad.studio`), phone (`+213 555 00 00 00`), stats, and testimonials are examples. Replace them with your real details before going live.

## ✨ Features

- **RTL-first Arabic design** (`dir="rtl"`, `lang="ar"`) with the Tajawal typeface
- **Light / dark theme** with a toggle, persisted in `localStorage` (no flash on load)
- **Fully responsive** — mobile drawer nav, fluid grids, `clamp()` typography
- **Accessible**: skip link, focus rings, ARIA labels, `prefers-reduced-motion` support
- **Zero dependencies**: no npm packages required to run the site itself
- **Performance-conscious**: single CSS file, single JS file, no images to load (visuals are pure CSS/SVG)

## 📁 Project structure

```
WEBSITE/
├── index.html              # Single-page site (hero, services, works, about, contact)
├── css/styles.css          # Design tokens + all styles (light/dark via [data-theme])
├── js/main.js              # Theme, nav, scroll effects, counters, form validation
├── assets/favicon.svg      # Brand mark (also used as logo)
├── robots.txt              # Crawler rules
├── scripts/smoke.sh        # Local smoke test used by CI
├── package.json            # Dev tooling only (lint + smoke)
├── .htmlvalidate.json      # HTML validation rules
└── .github/workflows/
    ├── ci.yml              # Lint + smoke test on push/PR
    └── deploy.yml          # Automatic deploy to GitHub Pages
```

## 🚀 Run locally

Any static file server works. Pick one:

```bash
# Python (no install needed)
python3 -m http.server 8080

# or Node
npx serve -l 8080
```

Then open <http://localhost:8080>.

## ✅ Checks (same as CI)

```bash
npm install        # once — installs html-validate (dev-only)
npm run lint       # validate index.html
npm run smoke      # boot a local server and verify key files respond
```

## 🌍 Deploy

### Option A — GitHub Pages (already configured)

1. Push to `main`.
2. In the repo: **Settings → Pages → Source: GitHub Actions**.
3. The `deploy.yml` workflow builds and publishes on every push.

### Option B — Any static host

Upload the repo contents (or drag-and-drop in Netlify / Vercel / Cloudflare Pages). No build command; output directory = repo root.

## 📝 Customize

| What | Where |
|---|---|
| Name, colors, brand | `css/styles.css` → `:root` tokens (`--brand`, `--grad`, …) |
| Text / sections | `index.html` |
| Theme toggle, animations, form logic | `js/main.js` |
| Contact form delivery | See below |

### Wire up the contact form

The form validates client-side only (static site). To actually deliver messages, pick one:

- **Formspree**: change `<form>` to `action="https://formspree.io/f/YOUR_ID" method="POST"` and remove the JS `preventDefault` for submit
- **Netlify Forms**: add `data-netlify="true"` and deploy on Netlify
- **Your own endpoint**: point the `submit` handler in `js/main.js` at your API

## 📜 License

[MIT](LICENSE)

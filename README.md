# SymphoKart promo site

Single-page promotional site for SymphoKart, built with **Svelte 5 + SvelteKit 3** and
styled in the SymphoZen design language (paper/ink neutrals, `#5a8a45` green,
Playfair Display + Inter).

```sh
npm install
npm run dev       # local dev server
npm run build     # static site -> ./build (adapter-static, fully prerendered)
npm run preview   # serve the production build
```

Deploy the `build/` folder to any static host (Netlify, Vercel, Cloudflare Pages, S3, Nginx).

## Structure

- `src/routes/+page.svelte`: assembles the page sections in order
- `src/lib/components/`: one component per section (Hero, Features, BotSteps, SyncPos, Themes, Crm, Pricing, Faq, Cta, Footer…)
- `src/lib/actions/reveal.js`: scroll-reveal and count-up actions
- `src/app.css`: design tokens and shared styles
- `static/brand/`: logo assets cut from `logo.png` (light + dark lockups, square mark)

## SvelteKit 3 notes

- Config lives in `vite.config.js` (`sveltekit({ adapter })`). `svelte.config.js` is no longer read.
- Library imports use `#lib/...` (mapped in `package.json` → `imports`) instead of `$lib`.

## Before launch

- Contact details (email, phones, WhatsApp link) live in `src/lib/contact.js`.
- `Pricing.svelte`: add prices to each plan's `price` field if you want them shown.
- Chat, campaign and stats figures in the mock-ups are illustrative demo data.

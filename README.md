# dandi-windows-doors-website

D&I Home Improvements — **Windows & Doors** guide-price lead funnel (2 pages).

| URL | File | Purpose |
|---|---|---|
| `/` | `index.html` | Page 1 — opt-in (GHL survey embed) |
| `/price-guide` | `price-guide.html` | Page 2 — guide prices + GHL calendar (Book My Call) |
| `/guide-price` | `guide-price.html` | Redirects to `/price-guide` |
| any other | `404.html` | Not-found page |

Flat file structure on purpose (no folders) — GitHub's web uploader flattens folders.

## Commands
```
npm install
npm run dev       # local / Bolt preview (clean URLs work via vite.config.js middleware)
npm run build     # → dist/
npm run preview   # serve dist/ (clean URLs work)
npx wrangler deploy
```

## Placeholders to replace (search for `PLACEHOLDER`)
(GHL survey and calendar embeds are already pasted in verbatim.)
- `£X,XXX – £X,XXX` guide prices (4 cards) in `price-guide.html`.
- `XX%` sales-data stats (4 cards) in `price-guide.html`.

## Rules
- No phone numbers, email addresses, postal addresses or call/email links anywhere.
- Page 1: no prices; every button links to `#form` only.
- Footer: plain text only, no links. The FCA wording is verbatim from the client site — do not edit.
- Calendar section on Page 2 is always visible.

## Hosting
Cloudflare Worker `dandi-windows-doors-website` → custom domain `price-guide.<domain>`.
GHL survey redirect → `https://price-guide.<domain>/price-guide`

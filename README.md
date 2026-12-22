# EsseTech website

Next.js 16 + Tailwind CSS 4, exported as a fully static site (no Node server needed).

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The finished site is written to `out/`.

- **Hostinger:** upload the *contents* of `out/` (including `.htaccess`) to `public_html/`.
- **GitHub Pages:** pushing to `main` runs `.github/workflows/deploy-pages.yml`, which builds the site and publishes it to the `gh-pages` branch automatically.

## Brand

`public/brand/` holds SVG versions of the client logo (vertical original, horizontal, compact, on-dark variants and the icon). Colours: icon `#3AA0D1`, tagline `#0097CD`, wordmark `#4A4F56`.

## Content

All homepage copy lives in `src/content/site.ts`. Strings marked `TODO(content)` are placeholders to replace with the client's real copy.

## Structure

- `src/app/` – routes (`page.tsx` is the homepage)
- `src/components/home/` – homepage sections (Hero + animated `VaultCabinet`, Stats, Services, Layers, CommandCenter, Process, CTA)
- `src/components/layout/` – Navbar, Footer
- `src/components/ui/` – shared animation helpers

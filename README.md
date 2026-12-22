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

All homepage copy lives in `src/content/site.ts`, based on the live site (essetech-secure.tech).

## Structure

- `src/app/` – routes (`page.tsx` is the homepage)
- `src/components/home/` – homepage sections (Hero + animated `VaultCabinet`, Stats, Services, Layers, CommandCenter, Process, CTA)
- `src/components/layout/` – Navbar, Footer
- `src/components/ui/` – shared animation helpers

## Pages

| Route | Source |
| --- | --- |
| `/` | `src/app/page.tsx` |
| `/about/` | `src/app/about/page.tsx` |
| `/services/` and `/services/<slug>/` (8 pages) | `src/app/services/`, content in `src/content/services.ts` |
| `/blog/` and `/blog/<slug>/` | `src/app/blog/`, posts in `src/content/blog.ts` |
| `/team/` | `src/app/team/page.tsx`, people in `src/content/team.ts` |
| `/contact/` | `src/app/contact/page.tsx` |

## Contact form

The site is static, so the form needs somewhere to send submissions. Set
`NEXT_PUBLIC_FORM_ENDPOINT` at build time to a form-backend URL (for example a
Formspree form endpoint). Without it, submitting opens the visitor's email app
with the message pre-filled to the address in `src/content/site.ts`.

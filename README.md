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

## Chat box and contact form (email)

Both send enquiries to `public/api/contact.php`, a small PHP script that emails
them with PHP's `mail()`. It is the site's only server code: Hostinger runs PHP,
so nothing else is needed. Settings are at the top of the file:

- `TO`: where enquiries arrive (`info@essetech-secure.tech`).
- `FROM`: sender address; it must be a mailbox on the domain (hPanel > Emails).

It checks the fields, ignores bots (hidden honeypot field), only accepts posts
from the site itself and allows 5 messages per visitor per 10 minutes.

GitHub Pages cannot run PHP, so the preview build sets `NEXT_PUBLIC_FORM_ENDPOINT=""`
and the chat and form open the visitor's email app instead.

## Deploying to Hostinger

1. `npm ci && npm run build` (no environment variables needed).
2. Upload everything inside `out/` (including `api/` and `.htaccess`) to `public_html`.
3. Make sure the `FROM` mailbox exists in hPanel > Emails.
4. Open the site, send a test message from the chat box, and check the inbox.

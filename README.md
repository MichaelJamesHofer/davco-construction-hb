# Davco Construction

One-page website for Davco Construction, a licensed California General Contractor (CSLB #825241) serving Huntington Beach and surrounding Orange County.

## Website

The site highlights four core services:

- residential remodels
- full residential builds
- commercial construction and tenant improvements
- concrete work

The static contact form delivers to `dave@davcoconstructionhb.com` and copies `hello@davcoconstructionhb.com` through FormSubmit. The receiving address must confirm FormSubmit's one-time activation email after the first test submission.

It is fully static, requires no database or live application server, and deploys to GitHub Pages whenever the `main` branch changes.

## Local preview

Requires Node.js 24 and pnpm 11.

```bash
pnpm install
pnpm run dev
```

## Build and verify

```bash
pnpm test
```

The deployable website is generated in `dist/client`. The custom domain is declared as `davcoconstructionhb.com` for GitHub Pages.

## Content updates

The main page is in `app/page.tsx`, the visual system is in `app/globals.css`, and project images are in `public/`.

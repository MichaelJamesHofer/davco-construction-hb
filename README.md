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

## Google Analytics and Search Console

Google Analytics 4 is integrated with an opt-in privacy choice. The Google tag does not load until a visitor accepts analytics, advertising signals stay disabled, and contact-form contents are never sent to Google.

To activate measurement:

1. Create a GA4 web data stream for `https://davcoconstructionhb.com`.
2. In the GitHub repository, open **Settings → Secrets and variables → Actions → Variables**.
3. Add `GA_MEASUREMENT_ID` with the public `G-…` Measurement ID.
4. Run the **Deploy website** workflow or push a change to `main`.

Before activation, keep Google Signals and Google Ads linking off, use two-month GA4 user/event retention, and disable Enhanced Measurement form interactions. The website tracks only page views and fixed, non-personal lead actions such as phone, email, and project-form use.

For Google Search Console, use a Domain property for `davcoconstructionhb.com`, verify it with the TXT record Google provides through Cloudflare DNS, and submit `https://davcoconstructionhb.com/sitemap.xml`. An optional `GOOGLE_SITE_VERIFICATION` repository variable can also add Google’s HTML verification meta tag.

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

# ELYSÈA AESTHETIC CLINIC

A one-page clinic information site for Elysèa Aesthetic Clinic in Bharuch, Gujarat. Service enquiries open WhatsApp with a prefilled message. The website does not create, confirm, or store appointments.

## Stack

- **Next.js 16** (App Router, TypeScript)
- **React 19**
- **Tailwind CSS 3** + custom porcelain / rosewood / gild palette
- **shadcn/ui** (vendored: Button, Dialog, Accordion, Input, Textarea, Badge — `components.json` included so `npx shadcn@latest add …` keeps working)
- **Framer Motion** — section reveals and navigation transitions
- **Lenis** — optional smooth scrolling, disabled for reduced-motion users
- **Google Maps** — embedded map loads only after the visitor asks to load it

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run typecheck
```

## SEO and production environment

The website uses the following server-side environment variables:

- SITE_URL: Official HTTPS origin of the production website.
- SITE_INDEXING_ENABLED: Set to true only on approved production deployments.

Configure these variables before running the production build.

Development and preview deployments should keep indexing disabled.

When the production origin is missing, canonical URLs are omitted
and search indexing is disabled.

The sitemap includes only pages approved for indexing.

Individual treatment pages and Insights currently remain noindex
until their content has been reviewed and approved.

Never deploy with example.com as the production SITE_URL.

# Elysèa Aesthetic Clinic

A modern, multi-page informational website for Elysèa
Aesthetic Clinic, Bharuch, Gujarat, India.

The website provides treatment discovery, clinic information,
doctor information, educational insights and direct enquiries.

## Technology Stack

- Next.js 16 with App Router
- React 19
- TypeScript
- Tailwind CSS 3
- Radix UI
- Framer Motion
- Lenis
- Lucide React
- ESLint
- Node.js 24
- npm

## Prerequisites

- Node.js 24.x
- Recommended runtime: see .node-version
- npm
- Git

## Installation

    npm ci

## Local Development

    npm run dev

Open http://localhost:3000.

## Engineering Commands

| Command | Purpose |
| --- | --- |
| npm run dev | Start development server |
| npm run lint | Run strict ESLint validation |
| npm run lint:fix | Apply supported ESLint fixes |
| npm run typecheck | Generate route types and validate TypeScript |
| npm run check | Run lint and TypeScript checks |
| npm run build | Create production build |
| npm run start | Start production server |
| npm run test:site | Run website regression tests |
| npm run test:seo | Run SEO regression tests |

## Application Architecture

    app/
      about/
      contact/
      faq/
      insights/
      our-clinic/
      treatments/
      layout.tsx
      page.tsx
      robots.ts
      sitemap.ts
      not-found.tsx

    components/
      ui/
      Shared layout and website components

    lib/
      clinic.ts
      treatments.ts
      treatment-content.ts
      insights.ts
      seo.ts
      schema.ts

    public/
      images/

    scripts/
      verify-site.cjs
      verify-seo.cjs

## Website Features

- Seven main content pages
- Six treatment categories
- Thirty-four individual treatment pages
- Searchable treatment directory
- Data-driven treatment routing
- Insights publishing architecture
- Centralized clinic information
- Responsive navigation
- Direct WhatsApp enquiries
- Click-to-load map integration
- Centralized SEO metadata
- Structured data
- Conditional search indexing
- Branded 404 page

## Environment Configuration

See .env.example for supported configuration.

SITE_URL specifies the official HTTPS website origin.

SITE_INDEXING_ENABLED controls search indexing eligibility.

The production domain has not yet been configured.

Keep SITE_URL empty and SITE_INDEXING_ENABLED=false
until a real production domain and publication approval
are available.

No production domain is required for local development
or automated integration tests.

Search-engine noindex directives are not access controls.
Private preview environments should also use appropriate
hosting-level access restrictions when required.

## Protected Website Regression

Build and start the website with indexing disabled.

    npm run build
    npm run start

In a separate terminal:

    npm run test:site

## SEO Regression Testing

For isolated local SEO tests only, use:

    SITE_URL=https://example.com
    SITE_INDEXING_ENABLED=true

Set these environment variables before building.

Start the newly built production server and run:

    npm run test:site -- --indexable
    npm run test:seo -- https://example.com

The example.com origin is reserved for testing.
Never deploy this configuration publicly.

Restore the protected environment after testing
and rebuild the application.

## Clinical Content Governance

Treatment information must be reviewed and approved
by an appropriately authorized clinical professional
before publication as medical guidance.

Unapproved treatment pages remain restricted from indexing.

Do not publish invented credentials, treatment outcomes,
patient testimonials or unsupported medical claims.

## Dependency Management

Use npm ci for reproducible installations.

Commit package.json and package-lock.json together
when changing dependencies.

Review dependency security advisories individually.
Do not force incompatible dependency resolutions.

ESLint 9 is temporarily retained because the current
Next.js linting dependency tree does not support ESLint 10.

## Release Requirements

- Clean dependency installation
- ESLint: zero errors and warnings
- TypeScript validation
- Successful production build
- Website regression tests
- SEO regression tests
- Dependency security review
- Browser and accessibility acceptance tests
- Clinical content approval where applicable

## Deployment Status

Production hosting and domain configuration are pending.

Public search indexing must remain disabled until
the production configuration has been approved.

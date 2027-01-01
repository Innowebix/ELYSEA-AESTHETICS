# Elysèa Clinic Data Architecture

## Purpose

Maintain consistent clinic information throughout
the website using centralized configuration.

No database or external content API is required.

## Authoritative Modules

- lib/clinic.ts: clinic identity, doctor profile, contact
  details, address, coordinates, hours and service categories.
- lib/clinic-media.ts: public clinic image paths.
- lib/reviews.ts: patient reviews copied from Google.
- lib/clinic-content.ts: shared FAQ and medical disclaimer.
- lib/policies.ts: the date the clinic approved the privacy policy, cookie
  policy and terms. Until it is set they are marked as drafts under review and
  kept out of search and the sitemap.
- lib/consent.ts: the visitor's answer about Google Analytics. Tag Manager
  loads only after they accept. If a new tag or cookie is added, update app/cookies/page.tsx and app/privacy/page.tsx.
- lib/travel.ts: starting cities and approximate drive times. These are
  places people travel from, not clinic locations.
- lib/treatments.ts: derived treatment catalogue and routes.
- lib/seo.ts: metadata and indexing configuration.
- lib/schema.ts: structured data generation.

## Contact Information

Maintain the authoritative telephone number in clinic.ts.

Telephone links and WhatsApp destinations are derived
from the configured number.

Email links are derived from the configured email address.

WhatsApp messages represent enquiries, not confirmed
appointments.

## Doctor Information

Maintain name, qualifications, designation, experience
and registration number in the centralized doctor profile.

The clinic must approve these details before publication.

Do not invent qualifications, professional registrations
or treatment expertise.

## Opening Hours

Use machine-readable 24-hour opening and closing times.

Generate display labels, FAQ summaries and structured data
from the same weekly schedule.

The current schedule supports same-day opening hours.

The clinic timezone is Asia/Kolkata.

Holiday schedules are not currently implemented.

## Address and Maps

Maintain the address components and coordinates centrally.

Generate display addresses and structured postal addresses
from the same source.

The coordinates must be the clinic's own pin on its Google listing.
The numbers inside the embed URL are only the centre of the map view.

Google Maps short links and embed URLs must be confirmed
separately when the clinic location changes.

## Ratings and Reviews

Values read from the clinic's Google listing:

- Rating: 4.8 out of 5
- Review count: 28
- Verification date: 2027-01-01

These numbers change as people leave reviews. When updating them, read
the listing and change the rating, count and date in clinic.ts together.

The reviews on the home page are in lib/reviews.ts. They are copied word
for word from Google. Do not write, shorten, correct or translate one.

Do not automatically assign a verification date.

Do not publish aggregate rating structured data without
appropriate eligibility and verification.

## Media

Maintain public image paths in clinic-media.ts.

Preserve context-appropriate alternative text.

Only publish authentic and approved clinic photographs.

## Shared Content

Maintain the dedicated FAQ and medical disclaimer in
clinic-content.ts.

Interactive components and native HTML fallbacks must
consume the same disclaimer wording.

Medical content requires appropriate clinical review.

## Validation

Run:

    npm run test:clinic
    npm run check
    npm run build
    npm run test:site

The clinic integrity tests include baseline expectations.

Update affected expectations when an authorized clinic
data change is made.

Automated checks establish technical consistency, not
real-world verification or clinical approval.

## Release Requirements

Confirm clinic identity, medical credentials, contact
destinations, opening hours, address, map location,
review information and media publication approval.

Production builds on the clinic domain are indexable by default. Set
SITE_INDEXING_ENABLED=false to keep the site out of search until release
is approved. Any value other than true, false or empty fails the build.

Noindex is not an access-control or privacy mechanism.

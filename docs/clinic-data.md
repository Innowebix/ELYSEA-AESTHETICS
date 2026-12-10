# Elysèa Clinic Data Architecture

## Purpose

Maintain consistent clinic information throughout
the website using centralized configuration.

No database or external content API is required.

## Authoritative Modules

- lib/clinic.ts: clinic identity, doctor profile, contact
  details, address, coordinates, hours and service categories.
- lib/clinic-media.ts: public clinic image paths.
- lib/clinic-content.ts: shared FAQ and medical disclaimer.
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

Google Maps short links and embed URLs must be confirmed
separately when the clinic location changes.

## Ratings and Reviews

Existing stored Google review values:

- Rating: 4.7 out of 5
- Review count: 19
- Verification date: unknown

These are existing repository values, not independently
verified current Google review statistics.

Before public release, verify the values and record the
actual verification date, or remove the numerical claims.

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

Keep public indexing disabled until release is approved.

Noindex is not an access-control or privacy mechanism.

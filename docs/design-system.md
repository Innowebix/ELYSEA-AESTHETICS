# Elysèa Design System

## Design Direction

The footer sets the palette for the whole site: plum, ink, cream, petal
and gild. Blush is the main colour field and wine is the link and
accent colour.

Headlines say what the section contains. Do not add small label text
above headings, italic or recoloured words inside headlines, or numbers
on content that is not a sequence.

The footer is approved as it is. Do not restyle it.

Preserve authentic clinic photographs, the existing brand identity
and the established typography system.

## Typography

- Display typography: Fraunces
- Body and interface typography: Manrope
- Prefer readable body text and clear visual hierarchy.
- Avoid unnecessarily small text for essential information.

## Brand Colours

| Token | Colour |
| --- | --- |
| porcelain | #F8F0ED |
| cream | #FBF7F1 |
| sand | #E7DAC8 |
| blush | #F2D7CD |
| petal | #E4B3A4 |
| rose | #C4526A |
| wine | #8A2F48 |
| berry | #B34A64 |
| gild | #C9973F |
| plum | #3A2430 |
| ink | #211219 |
| sage | #6F8560 |
| mineral | #4E7D8C |

## Accessible Semantic Colours

| Token | Colour |
| --- | --- |
| rose-text | #923448 |
| gild-text | #76531A |

Use semantic foreground variants on appropriate light surfaces.

Original accent colours remain available for decorative applications
and suitable contrasting backgrounds.

Use light cream, petal or gild foreground colours on dark surfaces
where sufficient contrast is maintained.

Do not assume a colour is accessible independently of its background.

## Contrast Targets

- Normal text: at least 4.5:1.
- Qualifying large text: at least 3:1.
- Applicable non-text interface indicators: at least 3:1.
- Validate rendered gradients and translucent backgrounds separately.
- Do not use colour alone to communicate important information.

## Keyboard Focus

The global stylesheet provides a two-colour focus indicator.

- Plum outer outline.
- Cream inner ring.
- System highlight colour in forced-colour mode.

Do not suppress focus outlines without an accessible replacement.
Check that focus indicators are not clipped or obscured.

## Interactive Controls

Prefer standalone interactive targets of at least 44 by 44 CSS pixels.

This is the project design target.

Decorative icons do not need to be enlarged to this size.

## Heroes

Every page opens with `components/photo-hero.tsx`: a photo from edge to
edge, with the title and introduction along its foot. While the page
scrolls, the photo moves 40% slower than the words. The plum shade is
attached to the words, so they stay readable over white walls. Pass a
`position` that keeps the subject in view when a phone crops the sides.

## Treatment Cards

`components/treatment-index.tsx` shows one card per treatment area. Cards pin
below the menu and stack while scrolling, each a shade deeper than the last.
With reduced motion, or on a screen too short for a whole card, they are a
plain column.

## Photography

Use authentic clinic photographs.

Text over photographs must have a sufficiently contrasting background.
Use dark caption surfaces when image-dependent contrast is unreliable.

## Responsive Design

- Mobile-first layouts.
- Preserve readable content at narrow viewport widths.
- Avoid horizontal content overflow.
- Verify interactive controls at desktop and mobile breakpoints.

## Motion

The site has one signature movement, in `components/flutes.tsx`: a photo
clears as if seen through ribbed glass, after the ribbed wall in the
clinic's reception. Use it for a page's main photo or for a photo that
changes when someone makes a choice. Do not add fade-up entrances to
sections. Other movement should only answer something the visitor did.

Hero photos also move with the scroll, as described under Heroes.

The one exception is the opening screen in `components/overture.tsx`, which
plays for about 1.5 seconds on the first page of a browser session. Its
timing is set in `lib/overture.ts`.

Respect reduced-motion preferences.
Essential content must remain accessible.
Automatically moving informational content requires appropriate
user controls where applicable.

## Proposed Layout Conventions

- Main content container: max-w-7xl where appropriate.
- Standard card radius: approximately 24px.
- Editorial card radius: approximately 28-32px.
- Primary actions: rounded-full.
- Maintain consistent section rhythm and responsive spacing.

Existing component-specific layouts may differ where justified.

## Validation

Design tokens do not establish accessibility compliance on their own.

Validate actual rendered pages, keyboard navigation, focus visibility,
responsive behaviour and interactive states before release.

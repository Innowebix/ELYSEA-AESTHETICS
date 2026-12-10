# Elysèa Design System

## Design Direction

Warm, premium, editorial and welcoming aesthetic clinic website.

Preserve authentic clinic photographs, the existing brand identity
and the established typography system.

## Typography

- Display typography: Fraunces
- Body and interface typography: Manrope
- Prefer readable body text and clear visual hierarchy.
- Avoid unnecessarily small text for essential information.

## Original Brand Colours

| Token | Colour |
| --- | --- |
| porcelain | #F6EFE7 |
| cream | #FBF7F1 |
| sand | #E7DAC8 |
| blush | #F2D7CD |
| petal | #E4B3A4 |
| rose | #C4526A |
| copper | #B4643C |
| gild | #C9973F |
| plum | #3A2430 |
| ink | #211219 |
| sage | #6F8560 |
| mineral | #4E7D8C |

## Accessible Semantic Colours

| Token | Colour |
| --- | --- |
| copper-text | #87452B |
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

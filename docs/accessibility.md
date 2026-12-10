# Elysèa Functional Accessibility

## Objective

Provide an accessible clinic information website with
progressive enhancement and predictable interaction.

WCAG 2.2 AA is the project accessibility target.
Implementation changes alone do not establish conformance.

## Navigation

- Use semantic links for page navigation.
- Preserve native browser link behaviour.
- Provide a skip-to-main-content link.
- Keep keyboard focus visible.
- Avoid obscuring focused elements behind fixed headers.

## Modal Dialogs

Use the existing Radix Dialog primitives.

- Register the opening trigger.
- Provide an accessible dialog title.
- Keep keyboard focus within the active modal.
- Support Escape to dismiss the modal.
- Restore focus to an appropriate visible control.
- Prevent unintended background interaction.
- Ensure content is reachable on short viewports.

## Motion

- Respect prefers-reduced-motion.
- Respond to changes in motion preference.
- Animate the treatment marquee automatically unless reduced motion is requested.
- Provide a discreet, keyboard-accessible pause and resume control.
- Never require entrance animations to reveal essential content.
- Preserve decorative motion where appropriate.

## Smooth Scrolling

Lenis is enabled when reduced motion is not requested.

The provider coordinates multiple scroll-lock consumers
and destroys its instance when reduced motion is requested.

Native scrolling remains available.

## Progressive Enhancement

Essential clinic information should be present in
server-rendered HTML.

Provide native fallbacks for mobile navigation,
FAQ disclosures and the medical disclaimer.

JavaScript-dependent search and filtering may be unavailable
when JavaScript is disabled. The treatment catalogue
must remain browsable through ordinary links.

## Browser Acceptance

Verify:

- Keyboard-only navigation.
- Focus trapping and restoration.
- Escape dismissal.
- Mobile-to-desktop breakpoint changes.
- Reduced-motion preference changes.
- Native content fallbacks.
- Narrow and short mobile viewports.
- Visible focus indicators.
- Browser console errors.
- Screen-reader semantics.
- Forced-colour mode where available.

## Validation Status

Automated HTTP regression tests verify routes, links,
image resources and indexing configuration.

They do not verify complete accessibility conformance.

Browser acceptance and assistive-technology testing
remain required before public release.

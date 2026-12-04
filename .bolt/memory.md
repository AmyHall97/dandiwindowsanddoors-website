# Project memory

## Product intent & audience

- Static marketing site with at least two pages: `/` (home) and `/price-guide`.
- Includes a price guide page and dark CTA band ("Ready to talk it through?" / "Know your budget…") driving visitors to a conversation/contact action; also references GoHighLevel (GHL) embeds, suggesting lead capture via GHL forms/calendars.
- Site structure appears hand-built: HTML pages plus a shared `styles.css`.

## Brand personality & voice

- Friendly, conversational tone (e.g., "Ready to talk it through?", "Know your budget…") — approachable, budget-transparent, discussion-led rather than hard-sell.

## Visual design & UX direction

- Has a dark call-to-action band (`.cta-band`) with centered heading and button; lead paragraph uses a muted light green/gray (`#d3dbd6`) on the dark background, capped line length via `max-width`.
- Design intent: centered content within the CTA band across breakpoints; paragraphs constrained in width but centered horizontally (`margin-inline: auto` pattern).
- Palette hints: muted green/gray tones on dark backgrounds suggest a calm, natural brand palette.

## Decisions, constraints & rationale

- User enforces strict scoping on edits: only the named file may change; no edits to HTML, copy, colors, links, or GHL embeds; no new sections/links/buttons.
- Fix pattern established: minimal additive CSS rules placed directly after the related existing rule (e.g., `.cta-band .lead { margin-inline: auto; }` added after its `color` rule) to preserve reviewability.
- Verification expectation: user wants confirmed centering of heading/paragraph/button in the CTA band on both `/` and `/price-guide`, mobile and desktop.

## Open questions & assumptions

- Assistant cannot visually render pages in its environment; visual QA on the CTA band (both pages, both breakpoints) is left to the user — consider this a standing limitation for CSS fixes.
- Exact brand colors, fonts, and full page inventory beyond `/` and `/price-guide` are not yet known.
- Whether other `.lead`-style blocks elsewhere have the same max-width-without-auto-margins pattern (possible future consistency fix, pending user request).
# Project memory

## Product intent & audience

- Static marketing site with at least two pages: `/` (home) and `/price-guide`.
- `/price-guide` offers window/door supply-and-fit packages: 3 price cards — Small Terraced House (5 windows, 2 doors, £4,500–£7,000), Semi-Detached 2–3 bed (7–8 windows, 2 doors, £5,800–£9,000, "Most popular" badge), Larger Detached 4 bed (10–12 windows, 2 doors, £9,500–£14,950) — each "Supplied & fitted".
- Page includes a booking calendar; card buttons scroll to it and pre-select the chosen option, suggesting GHL lead capture (forms/calendars).
- Site structure is hand-built: HTML pages plus a shared `styles.css`.

## Brand personality & voice

- Friendly, conversational tone (e.g., "Ready to talk it through?", "Know your budget…") — approachable, budget-transparent, discussion-led rather than hard-sell.

## Visual design & UX direction

- Dark call-to-action band (`.cta-band`) with centered heading, paragraph, and button; muted light green/gray (`#d3dbd6`) lead text on dark background, constrained line length with `margin-inline: auto`.
- Price cards: consistent card style; grid was 4 columns, now 3 columns on desktop so cards fill the row evenly; cards stack on mobile.
- Palette hints: muted green/gray tones on dark backgrounds suggest a calm, natural brand palette.

## Decisions, constraints & rationale

- User enforces strict scoping on edits: only named files/elements may change; unrelated HTML, copy, colors, links, and embeds stay untouched; no new sections/links/buttons beyond the request.
- Fix pattern established: minimal additive CSS rules placed directly after the related existing rule (e.g., `.cta-band .lead { margin-inline: auto; }` added after its `color` rule) to preserve reviewability.
- Card content is user-supplied data; placeholders (e.g., "XX%") should be removed, not restyled.

## Open questions & assumptions

- Assistant cannot visually render pages; visual QA (CTA band centering on both pages/breakpoints; how the 3-card row sits) is left to the user — a standing limitation.
- Exact brand colors, fonts, and full page inventory beyond `/` and `/price-guide` are not yet known.
- Whether other `.lead`-style blocks elsewhere share the max-width-without-auto-margins pattern (possible future consistency fix, pending user request).
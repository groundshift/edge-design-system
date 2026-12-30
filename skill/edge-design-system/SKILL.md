---
name: edge-design-system
description: Groundshift's Edge design system. Use when making anything that should look like Groundshift, including app screens, dashboards, mockups, pitch decks, web pages, social posts and diagrams, or when asked about Groundshift colours, fonts, gradients, logos or components.
---

# Edge design system

Edge is one brand in two modes. Choose the mode before anything else:

- **Edge Mono**, for working: app screens, dashboards, forms, tables, internal tools.
- **Edge Classic**, for persuading: decks, web pages, social posts, events.

If the request fits neither, ask who will see it. Someone doing a task gets Mono, and someone being won over gets Classic.

## Steps

1. Read `references/DESIGN.md`: the shared section, then the section for your mode.
2. Take exact values from `references/edge.tokens.json`. For a web page, inline `references/edge.css`, plus `references/edge-classic.css` for Classic.
3. For a Classic gradient, use the image in `assets/gradients`, never a hand-written CSS gradient. Where a page cannot load files, embed the image as a data URI. If the person wants a new gradient, follow "Make a new gradient" in `references/DESIGN.md` and run `scripts/gradients.py` from this skill. Look at the result before you show it.
4. Load the fonts with the link in `DESIGN.md`. Without it the browser silently shows its own fonts.
5. Build it, look at the result, and go through the checks below.

## Checks

**Both modes**
- Every corner is square. Circles are only for avatars in Mono, and for photos or diagrams in Classic.
- Every colour is in the tokens.
- Icons are SVG, not typed arrow characters.

**Edge Mono**
- No orange, no gradient, no serif.
- Green, amber and red appear only as a status. Terracotta appears only in money charts.
- Numbers are IBM Plex Mono with tabular figures.

**Edge Classic**
- The main headline is Host Grotesk. Instrument Serif is only for item headings, prices and one statement.
- Instrument Serif is never bold and never smaller than 18pt on a slide.
- A heading with any Thai is IBM Plex Sans Thai 500 for the whole line, never slanted or mixed with Instrument Serif, with a line height of 1.4.
- One gradient, with the text on its dark part. Text on solid ember is dark.
- A heading is at least twice the size of the text under it.

The latest version is at https://github.com/groundshift/edge-design-system.

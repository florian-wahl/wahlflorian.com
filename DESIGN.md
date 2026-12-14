# DESIGN.md

The site uses the **Florian Wahl Design System**: pixel-art JRPG windows, hard
pixel frames and the Sweetie-16 palette, dark by default. The full brand book
(tokens, type, components, voice, iconography, the Bit mascot) lives in the
Design System artifact: https://claude.ai/artifact/GFToxcsQbpboijZJaEcEEg

This file holds the rules that reviews enforce. If code and the artifact
disagree, the artifact wins; fix the code.

## Where the system lives in code

- `styles/ds/tokens.css` and `styles/ds/components.css` are copied **verbatim**
  from the artifact (`project/tokens.css`, `project/components/bundle.css`,
  minus its font `@import`). Never edit them by hand; when the artifact changes,
  copy them again.
- `tailwind.config.js` maps every colour token to its CSS variable
  (`bg-surface`, `text-muted`, `border-line`, …), plus `font-display/body/hud/code`
  and `shadow-px`. Both themes follow the variables, so components use **no
  `dark:` variants**.
- Site-only additions (the MENU panel under 1024px, the bio dialogue and Bit's blink, chip centring, the teal
  essay chip, the wider timeline column, phone-width scaling, the post body) sit in
  `styles/globals.css`, built from the same variables.
- Fonts are hosted Google Fonts, linked in `pages/_document.tsx`.
- `components/ds.tsx` holds the page rhythm: `Section` (1280px column, 40px
  side padding, 56px vertical, 3px rule or `band`) and `SectionHeader`.

## Rules

1. **Tokens only.** No hex values or Tailwind palette colours in components.
   Each colour has one job: `gold` primary fill and label marker, `link` links
   and secondary buttons and active nav, `cyan` ARTICLE/ESSAY chips, `ruby` errors
   only, `window*` dialogue windows. Gold and cyan are fills, never text.
2. **Square corners, 3px frames.** `radius` is 0. Cards, buttons, inputs and
   windows take a 3px `line` frame; tags and label markers 2px.
3. **Hard shadows**, zero blur, in `shadow-ink`: 4px at rest, 6px on hover with a
   (-2px, -2px) lift, 2px pressed. Use the `fw-` classes, don't hand-roll them.
4. **Type lanes.** Jersey 10 (`font-display`) for headlines, nav, buttons, company
   names and titles, never below 24px. Atkinson Hyperlegible (`font-body`) for
   running text. VT323 (`font-hud`) for labels, tags, chips, dates and dialogue.
   JetBrains Mono for code in posts only.
5. **Framed means clickable.** Buttons (`fw-btn`), linked cards (`a.fw-card`).
   A designation like "PRODUCT LEADER" is a `fw-label`, never a framed box.
6. **Arrows.** Primary internal actions start with ▶. Other internal links end
   with a typed →. Links that leave the site carry `fw-out` (the pixel ↗).
7. **One window per section** (`fw-window`), where a voice speaks: the hero
   aside, contact, the advisory sign-off. Never nest windows or put long body
   copy in one.
8. **Game humour is seasoning.** Navigation and page names stay plain. The
   footer's "GAME SAVED ✓", window asides and the 404 are where jokes live.
9. **Icons:** the pixel set in `components/PixelIcons.tsx` and
   `components/SocialLinks.tsx`, inline SVG with `currentColor`, at 16/24/32px.
   No emoji, no outline icons.
10. **Bit the bulldog** (`public/mascot/`) appears on the 404, as the favicon,
    and in an avatar card in the home page's bio text box
    (`components/BioDialogue.tsx`), where he blinks: the sleepy drawing flashes
    over the awake one. Never in the header, never beside the wordmark, never
    redrawn or recoloured, shown at whole multiples of 24×21.
11. **Dark is the default theme** (`defaultTheme="dark"`, `attribute="data-theme"`
    in `pages/_app.tsx`). Light stays available via the toggle; every change must
    look right in both.
12. **Motion is stepped**, not eased, and everything stops under
    `prefers-reduced-motion`.

## Share cards

`tools/og-cards.js` draws the 1200×630 Open Graph cards in the dark theme,
reading its colours from `styles/ds/tokens.css` and its fonts from the
`@fontsource` Jersey 10, VT323 and Atkinson Hyperlegible packages.

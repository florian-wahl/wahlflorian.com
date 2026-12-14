# DESIGN.md

The site uses the **pixel-art design system**: 8-bit, hard edges, dark-first.
The full brand book (tokens, type, components, iconography) lives in the
Design System artifact: https://claude.ai/artifact/GFToxcsQbpboijZJaEcEEg

This file holds the rules that reviews enforce. If code and the artifact
disagree, the artifact wins; fix the code.

## Rules

1. **No radii.** `border-radius: 0` everywhere. Sharp corners are the aesthetic.
2. **Two tones plus one accent.** Black on white (light), white on `#0a0a0a`
   (dark). The only chromatic colour is `accent`, aliased to Tailwind yellow in
   `tailwind.config.js` (`colors.accent`). Use `accent-400` for fills,
   `accent-600` / `dark:accent-400` for labels, links and icons, `accent-300`
   for hover fills. Never write a hue name (`yellow-*`) or a raw hex in a
   component: `styles/globals.css` uses `theme('colors.accent.*')` and
   `tools/og-cards.js` reads the same config, so swapping the accent is a
   one-line change.
3. **Borders are the foreground colour.** 4px (`pixel-border`, `pixel-card`,
   `pixel-button`), 2px for tag pills and inset cards. Black on light, white
   on dark. No grey borders.
4. **Hard shadows only, and they stay black in both themes.** Zero blur, fixed
   offsets: 2/4/6/8/10px. Defined in the `.pixel-*` classes in
   `styles/globals.css`; use those classes, don't hand-roll shadows.
5. **One card style:** `pixel-card`. **One button style:** `pixel-button`,
   yellow-400 fill for primary, white fill for secondary, black text on both.
6. **Uppercase chrome.** Headings, nav, CTAs, labels and metadata are
   uppercase with `pixel-text` / `font-mono`. Body copy stays sentence case.
   CTAs end in ` →`. Tagline pills end in a period.
7. **Pixel icons only.** `components/PixelIcons.tsx` (HackerNoon pixel set)
   and the brand marks in `components/SocialLinks.tsx`. Solid fill,
   `currentColor`, no stroke icons, no emoji.
8. **Flat backgrounds.** No gradients except the 2px scanline pattern on the
   hero. No blur or glass.
9. **Motion is linear or hard cubic-bezier.** No bounce or spring. Hover lifts
   by `(-2px, -2px)` and grows the shadow; press returns to `(0, 0)`.
10. **Layout:** `max-w-6xl mx-auto px-4` per section, `py-20` vertical rhythm,
    page title = huge uppercase `pixel-text` H1 plus a sentence-case mono
    caption ("EXPERIENCE" / "Career Timeline").
11. **Dark is the default theme** (`defaultTheme="dark"` in `pages/_app.tsx`).
    Light stays available via the toggle; every change must look right in both.

## Known contrast debt

With the accent set to yellow, `accent-600` text on white is ~2.9:1, below WCAG
AA for body text. It is kept to match the system and is on the list for the
accent review. Don't use it for running text; keep it to short uppercase labels.

## Share cards

`tools/og-cards.js` draws the 1200×630 Open Graph cards in this system's dark
theme. Change the card layout there and keep it in step with these rules.

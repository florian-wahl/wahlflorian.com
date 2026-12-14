// Colours, fonts and shadows point at the design-system CSS variables in
// styles/ds/tokens.css, so both themes follow automatically: no `dark:` variants.
const v = (name) => `var(--${name})`;
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: Object.fromEntries(
        [
          "bg", "surface", "band", "tag-bg", "ink", "muted", "line", "shadow-ink",
          "link", "window", "window-ink", "window-rule", "gold", "cyan", "ruby",
          "ruby-text", "coral", "coral-text", "teal", "on-fill", "ruby-ink",
        ].map((n) => [n, v(n)])
      ),
      fontFamily: {
        display: v("font-display"),
        body: v("font-body"),
        hud: v("font-hud"),
        code: v("font-code"),
      },
      boxShadow: { px: v("shadow"), "px-sm": v("shadow-sm"), "px-lg": v("shadow-lg") },
      borderWidth: { 3: "3px" },
      maxWidth: { page: "1280px" },
    },
  },
  plugins: [],
};

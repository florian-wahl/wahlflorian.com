#!/usr/bin/env node
/**
 * Generates the social share cards (Open Graph / Twitter, 1200x630 PNG).
 *
 *   node tools/og-cards.js
 *
 * Writes `public/og/<slug>.png` for every `posts/*.md` and `public/og/default.png`
 * for every non-article page. Runs automatically via `predev` and `prebuild`.
 *
 * The output is build output: gitignored, never hand-edited. Change the layout
 * here and re-run. Output is deterministic (no timestamps), so the same posts
 * produce byte-identical files.
 *
 * Layout is built from plain objects and handed to satori (layout -> SVG), then
 * resvg turns the SVG into a PNG. No JSX and no browser. The look is the design
 * system's dark theme: Sweetie-16 navy ground, 3px frames, hard zero-blur
 * shadows, Jersey 10 headlines, VT323 labels and chips, Atkinson body. Colours
 * are read from styles/ds/tokens.css; fonts are the static latin .woff files
 * from @fontsource, since satori can't read woff2.
 */

const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");
const satori = require("satori").default || require("satori");
const { Resvg } = require("@resvg/resvg-js");
const sharp = require("sharp");

/* ---------- Tokens (dark theme, from styles/ds/tokens.css) ---------- */

const ROOT = path.join(__dirname, "..");
const css = fs.readFileSync(path.join(ROOT, "styles", "ds", "tokens.css"), "utf8");
const darkBlock = css.slice(css.indexOf(":root, [data-theme=\"dark\"]"), css.indexOf("[data-theme=\"light\"]"));
const token = (name) => {
  const m = darkBlock.match(new RegExp(`--${name}:\\s*([^;]+);`));
  if (!m) throw new Error(`token --${name} missing from tokens.css`);
  return m[1].trim();
};
const T = Object.fromEntries(
  ["bg", "surface", "ink", "muted", "line", "shadow-ink", "window", "window-ink", "window-rule", "gold", "cyan", "on-fill"].map((n) => [n, token(n)])
);

const W = 1200;
const H = 630;

const POSTS = path.join(ROOT, "posts");
const OUT = path.join(ROOT, "public", "og");

/* ---------- Fonts ---------- */

const font = (pkg, file) => fs.readFileSync(path.join(ROOT, "node_modules", "@fontsource", pkg, "files", file));

const FONTS = [
  { name: "Jersey 10", data: font("jersey-10", "jersey-10-latin-400-normal.woff"), weight: 400, style: "normal" },
  { name: "VT323", data: font("vt323", "vt323-latin-400-normal.woff"), weight: 400, style: "normal" },
  { name: "Atkinson", data: font("atkinson-hyperlegible", "atkinson-hyperlegible-latin-400-normal.woff"), weight: 400, style: "normal" },
  { name: "Atkinson", data: font("atkinson-hyperlegible", "atkinson-hyperlegible-latin-700-normal.woff"), weight: 700, style: "normal" },
];

/* ---------- Layout helpers ---------- */

// satori requires an explicit display on every multi-child element.
const el = (type, style, children) => ({
  type,
  props: { style: { display: "flex", ...style }, children },
});

const display = (size, color = T.ink, extra = {}) => ({ fontFamily: "Jersey 10", fontSize: size, lineHeight: 0.9, color, textTransform: "uppercase", ...extra });
const hud = (size, color = T.ink, extra = {}) => ({ fontFamily: "VT323", fontSize: size, lineHeight: 1, color, ...extra });
const body = (size, color = T.ink, extra = {}) => ({ fontFamily: "Atkinson", fontSize: size, lineHeight: 1.45, color, ...extra });

// fw-label: gold square marker + uppercase VT323.
const label = (text) =>
  el("div", { alignItems: "center" }, [
    el("div", { width: 20, height: 20, background: T.gold, border: `3px solid ${T.line}`, marginRight: 16 }),
    el("div", hud(40, T.ink, { letterSpacing: 3, textTransform: "uppercase" }), text),
  ]);

// fw-chip
const chip = (text, fill) => el("div", { ...hud(36, T["on-fill"], { textTransform: "uppercase" }), background: fill, padding: "2px 14px" }, text);

const footer = () =>
  el("div", { justifyContent: "space-between", alignItems: "center", borderTop: `3px solid ${T.line}`, paddingTop: 24 }, [
    el("div", display(44), "Florian Wahl"),
    el("div", hud(32, T.muted), "WAHLFLORIAN.COM"),
  ]);

const page = (children) =>
  el("div", { width: W, height: H, padding: 56, boxSizing: "border-box", flexDirection: "column", background: T.bg }, children);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(value) {
  const d = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(d.getTime())) return "";
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

const titleSize = (len) => (len <= 40 ? 104 : len <= 70 ? 88 : 72);

/* ---------- Cards ---------- */

function articleCard(title, date) {
  return page([
    el("div", { justifyContent: "space-between", alignItems: "center" }, [
      chip("Essay", T.cyan),
      ...(date ? [el("div", hud(36, T.muted), date)] : []),
    ]),
    el("div", { flex: 1, alignItems: "center" }, [
      el("div", display(titleSize(title.length), T.ink, { maxWidth: 1060 }), title),
    ]),
    footer(),
  ]);
}

async function defaultCard() {
  const png = await sharp(path.join(ROOT, "public", "headshot.webp")).resize(224, 224).png().toBuffer();
  const src = `data:image/png;base64,${png.toString("base64")}`;

  // fw-window: navy fill, dark 3px frame, 2px inner rule, 4px hard drop.
  const windowBox = el(
    "div",
    { background: T["shadow-ink"], padding: 3, boxShadow: `8px 8px 0 ${T["shadow-ink"]}` },
    [
      el("div", { background: T.window, border: `2px solid ${T["window-rule"]}`, padding: 24, alignItems: "flex-start" }, [
        el("div", { border: `3px solid ${T["window-ink"]}` }, [{ type: "img", props: { src, width: 224, height: 224 } }]),
      ]),
    ]
  );

  return page([
    el("div", { flex: 1, alignItems: "center", justifyContent: "space-between" }, [
      el("div", { flexDirection: "column", alignItems: "flex-start" }, [
        label("Product Leader"),
        el("div", display(176, T.ink, { lineHeight: 0.82, marginTop: 28, flexDirection: "column" }), [
          el("div", {}, "Florian"),
          el("div", {}, "Wahl"),
        ]),
        el("div", body(30, T.muted, { maxWidth: 600, marginTop: 28 }), "Fintech infrastructure: open banking, payments, and data access."),
      ]),
      windowBox,
    ]),
    el("div", { justifyContent: "flex-end" }, [el("div", hud(32, T.muted), "WAHLFLORIAN.COM")]),
  ]);
}

/* ---------- Render ---------- */

async function render(tree, file) {
  const svg = await satori(tree, { width: W, height: H, fonts: FONTS });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: W } }).render().asPng();
  fs.writeFileSync(path.join(OUT, file), png);
  console.log(`og/${file}`);
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });

  const slugs = fs.readdirSync(POSTS).filter((f) => f.endsWith(".md")).sort();
  for (const f of slugs) {
    const { data } = matter(fs.readFileSync(path.join(POSTS, f), "utf8"));
    await render(articleCard(String(data.title || ""), formatDate(data.date)), f.replace(/\.md$/, ".png"));
  }
  await render(await defaultCard(), "default.png");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

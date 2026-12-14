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
 * resvg turns the SVG into a PNG. No JSX and no browser. The look is the pixel
 * system's dark theme: near-black ground, white 4px frames, hard zero-blur
 * shadows, the yellow-400 accent, uppercase Inter with 0.05em tracking. Fonts
 * are the static latin .woff files from @fontsource, since satori can't read
 * woff2 or variable fonts.
 */

const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");
const satori = require("satori").default || require("satori");
const { Resvg } = require("@resvg/resvg-js");
const sharp = require("sharp");

/* ---------- Tokens (pixel system, dark theme) ---------- */

const BG = "#0a0a0a"; // bg (dark)
const ELEV = "#1a1a1a"; // bg-elev-1 (dark): pixel-card fill
const FG = "#ffffff"; // fg (dark)
const MUTED = "#9ca3af"; // fg-muted (dark)
const BORDER = "#ffffff"; // border (dark)
const ACCENT = require("../tailwind.config.js").theme.extend.colors.accent[400]; // accent-400
const SHADOW = "#000000"; // shadows stay black in both themes
const TRACK = "0.05em"; // tracking-pixel

const W = 1200;
const H = 630;
const PAD = 64;

const ROOT = path.join(__dirname, "..");
const POSTS = path.join(ROOT, "posts");
const OUT = path.join(ROOT, "public", "og");

/* ---------- Fonts ---------- */

const font = (file) =>
  fs.readFileSync(path.join(ROOT, "node_modules", "@fontsource", "inter", "files", file));

const FONTS = [
  { name: "Inter", data: font("inter-latin-400-normal.woff"), weight: 400, style: "normal" },
  { name: "Inter", data: font("inter-latin-700-normal.woff"), weight: 700, style: "normal" },
];

/* ---------- Layout helpers ---------- */

// satori requires an explicit display on every multi-child element.
const el = (type, style, children) => ({
  type,
  props: { style: { display: "flex", ...style }, children },
});

const text = (size, weight, color, extra = {}) => ({
  fontFamily: "Inter",
  fontWeight: weight,
  fontSize: size,
  color,
  ...extra,
});

// The designation badge: accent fill, black text, 4px frame, hard shadow.
const badge = (label) =>
  el(
    "div",
    {
      ...text(24, 700, "#000000", { letterSpacing: TRACK, textTransform: "uppercase" }),
      background: ACCENT,
      border: "4px solid #000000",
      boxShadow: `4px 4px 0 ${SHADOW}`,
      padding: "10px 20px",
    },
    label
  );

const meta = (label) =>
  el("div", text(24, 700, ACCENT, { letterSpacing: TRACK, textTransform: "uppercase" }), label);

const footer = () =>
  el("div", { justifyContent: "space-between", alignItems: "center", marginTop: 32 }, [
    el("div", text(26, 700, FG, { letterSpacing: TRACK }), "FLORIAN WAHL"),
    el("div", text(24, 400, MUTED, { letterSpacing: TRACK }), "WAHLFLORIAN.COM"),
  ]);

// Page ground with faint scanlines, framing a single pixel-card.
const card = (children) =>
  el(
    "div",
    {
      width: W,
      height: H,
      padding: 40,
      boxSizing: "border-box",
      background: BG,
      backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
    },
    [
      el(
        "div",
        {
          flex: 1,
          flexDirection: "column",
          padding: PAD - 40,
          background: ELEV,
          border: `4px solid ${BORDER}`,
          boxShadow: `8px 8px 0 ${SHADOW}`,
        },
        children
      ),
    ]
  );

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(value) {
  const d = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(d.getTime())) return "";
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

const titleSize = (len) => (len <= 50 ? 64 : len <= 80 ? 54 : 46);

/* ---------- Cards ---------- */

function articleCard(title, date) {
  return card([
    el("div", { justifyContent: "space-between", alignItems: "center" }, [
      badge("Article"),
      ...(date ? [meta(date)] : []),
    ]),
    el("div", { flex: 1 }),
    el(
      "div",
      text(titleSize(title.length), 700, FG, {
        lineHeight: 1.1,
        letterSpacing: TRACK,
        textTransform: "uppercase",
        maxWidth: 1000,
      }),
      title
    ),
    el("div", { flex: 1 }),
    el("div", { width: "100%", height: 4, background: BORDER }),
    footer(),
  ]);
}

async function defaultCard() {
  const png = await sharp(path.join(ROOT, "public", "headshot.webp"))
    .resize(336, 336)
    .png()
    .toBuffer();
  const src = `data:image/png;base64,${png.toString("base64")}`;

  return card([
    el("div", { flex: 1, alignItems: "center", justifyContent: "space-between" }, [
      el("div", { flexDirection: "column", alignItems: "flex-start" }, [
        badge("Product Leader"),
        el(
          "div",
          text(108, 700, FG, { lineHeight: 1, letterSpacing: TRACK, marginTop: 32, flexDirection: "column" }),
          [el("div", {}, "FLORIAN"), el("div", {}, "WAHL")]
        ),
        el(
          "div",
          text(26, 400, MUTED, { lineHeight: 1.5, maxWidth: 560, marginTop: 24 }),
          "Fintech infrastructure: open banking, payments, and data access."
        ),
      ]),
      el(
        "div",
        { border: `4px solid ${BORDER}`, boxShadow: `8px 8px 0 ${SHADOW}`, background: BG, padding: 12 },
        [{ type: "img", props: { src, width: 336, height: 336 } }]
      ),
    ]),
    el("div", { justifyContent: "flex-end" }, [
      el("div", text(24, 400, MUTED, { letterSpacing: TRACK }), "WAHLFLORIAN.COM"),
    ]),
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

// Generates public/images/og-solis-insurify.png (1200x630) — the Open Graph /
// Twitter share card. Run once (or after a logo change):  node scripts/generate-og-image.mjs
//
// There was no usable share image in the repo (public/images/share.png is 24x24),
// so this composites the real header logo onto a brand-coloured card.
import sharp from "sharp";
import { existsSync } from "node:fs";

const LOGO = "public/images/insurify.png";
const OUT = "public/images/og-solis-insurify.png";
const W = 1200;
const H = 630;

if (!existsSync(LOGO)) {
  console.error(`og-image: ${LOGO} not found`);
  process.exit(1);
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const background = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#FFF4E7"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect x="0" y="${H - 16}" width="${W}" height="16" fill="#F26422"/>
  <text x="80" y="400" font-family="Helvetica, Arial, sans-serif" font-size="46"
        font-weight="700" fill="#2D3691">${esc("Health · Life · Motor · Travel")}</text>
  <text x="80" y="462" font-family="Helvetica, Arial, sans-serif" font-size="46"
        font-weight="700" fill="#2D3691">${esc("Group · Personal Accident")}</text>
  <text x="80" y="530" font-family="Helvetica, Arial, sans-serif" font-size="28"
        fill="#4b5563">${esc("IRDAI-registered insurance advisory · Gurugram")}</text>
</svg>`);

const logo = await sharp(LOGO).resize({ width: 520 }).toBuffer();

await sharp(background)
  .composite([{ input: logo, top: 150, left: 80 }])
  .png()
  .toFile(OUT);

const { width, height } = await sharp(OUT).metadata();
console.log(`og-image: wrote ${OUT} (${width}x${height})`);

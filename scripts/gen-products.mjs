import { writeFile, mkdir } from "node:fs/promises";

const OUT = "../zerdali/public/products";
await mkdir(OUT, { recursive: true });

/* Each product image: 800x800 SVG, blue gradient bg, big white glyph.
   `glyph` is an inline SVG path/shape string drawn in the center. */
const products = {
  "cable-cu": {
    bg1: "#1d4ed8",
    bg2: "#0b1733",
    glyph: `
      <circle cx="400" cy="400" r="150" fill="none" stroke="#facc15" stroke-width="26" stroke-linecap="round" stroke-dasharray="700 200"/>
      <circle cx="400" cy="400" r="95" fill="none" stroke="#dbeafe" stroke-width="18"/>
      <path d="M400 250 v300" stroke="#facc15" stroke-width="14"/>`,
  },
  "breaker": {
    bg1: "#1e40af",
    bg2: "#0b1733",
    glyph: `
      <rect x="255" y="210" width="290" height="380" rx="26" fill="#e2e8f0"/>
      <rect x="290" y="250" width="220" height="120" rx="12" fill="#1d4ed8"/>
      <rect x="315" y="410" width="170" height="120" rx="14" fill="#0f172a"/>
      <circle cx="400" cy="470" r="38" fill="#facc15"/>
      <rect x="290" y="560" width="60" height="26" rx="8" fill="#94a3b8"/>
      <rect x="370" y="560" width="60" height="26" rx="8" fill="#94a3b8"/>
      <rect x="450" y="560" width="60" height="26" rx="8" fill="#94a3b8"/>`,
  },
  "led-bulb": {
    bg1: "#2563eb",
    bg2: "#0b1733",
    glyph: `
      <path d="M400 180 a120 120 0 0 1 120 120 c0 62-40 88-52 130 h-136 c-12-42-52-68-52-130 a120 120 0 0 1 120-120 z" fill="#fef9c3"/>
      <rect x="336" y="440" width="128" height="56" rx="12" fill="#cbd5e1"/>
      <rect x="348" y="500" width="104" height="26" rx="10" fill="#94a3b8"/>
      <rect x="356" y="530" width="88" height="26" rx="10" fill="#64748b"/>
      <path d="M340 320 q60 -46 120 0" fill="none" stroke="#eab308" stroke-width="14"/>
      <path d="M400 250 v90" stroke="#facc15" stroke-width="12" stroke-linecap="round"/>`,
  },
  "socket": {
    bg1: "#1d4ed8",
    bg2: "#0b1733",
    glyph: `
      <rect x="230" y="230" width="340" height="340" rx="34" fill="#f1f5f9"/>
      <rect x="262" y="262" width="276" height="276" rx="22" fill="none" stroke="#cbd5e1" stroke-width="8"/>
      <circle cx="400" cy="400" r="86" fill="#e2e8f0" stroke="#94a3b8" stroke-width="8"/>
      <rect x="370" y="330" width="14" height="60" rx="7" fill="#0f172a"/>
      <rect x="416" y="330" width="14" height="60" rx="7" fill="#0f172a"/>
      <circle cx="400" cy="440" r="14" fill="#0f172a"/>`,
  },
  "switch": {
    bg1: "#1e40af",
    bg2: "#0b1733",
    glyph: `
      <rect x="220" y="250" width="360" height="300" rx="30" fill="#f8fafc"/>
      <rect x="250" y="280" width="300" height="240" rx="18" fill="#e2e8f0"/>
      <rect x="310" y="320" width="180" height="120" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="6"/>
      <circle cx="400" cy="380" r="26" fill="#1d4ed8"/>
      <rect x="360" y="460" width="80" height="12" rx="6" fill="#94a3b8"/>`,
  },
  "plasterboard": {
    bg1: "#1e3a8a",
    bg2: "#0b1733",
    glyph: `
      <rect x="230" y="250" width="340" height="300" rx="14" fill="#fef3c7"/>
      <rect x="230" y="250" width="340" height="300" rx="14" fill="none" stroke="#e2e8f0" stroke-width="14"/>
      <path d="M230 330 h340 M230 410 h340 M230 490 h340" stroke="#e0d5b7" stroke-width="10"/>
      <path d="M340 250 v300 M460 250 v300" stroke="#e0d5b7" stroke-width="10"/>
      <circle cx="400" cy="400" r="58" fill="#1d4ed8" opacity="0.9"/>
      <path d="M372 400 l20 22 l36 -44" fill="none" stroke="#facc15" stroke-width="14" stroke-linecap="round"/>`,
  },
  "conduit": {
    bg1: "#2563eb",
    bg2: "#0b1733",
    glyph: `
      <rect x="180" y="330" width="440" height="140" rx="60" fill="#e2e8f0"/>
      <rect x="180" y="330" width="440" height="140" rx="60" fill="none" stroke="#94a3b8" stroke-width="10"/>
      <rect x="240" y="360" width="80" height="80" rx="12" fill="#facc15"/>
      <rect x="480" y="360" width="80" height="80" rx="12" fill="#facc15"/>
      <path d="M330 400 h160" stroke="#cbd5e1" stroke-width="16" stroke-dasharray="26 18"/>`,
  },
  "spotlight": {
    bg1: "#1e40af",
    bg2: "#0b1733",
    glyph: `
      <circle cx="400" cy="330" r="130" fill="#1d4ed8"/>
      <circle cx="400" cy="330" r="86" fill="#fef9c3"/>
      <circle cx="400" cy="330" r="50" fill="#facc15"/>
      <rect x="350" y="450" width="100" height="90" rx="16" fill="#cbd5e1"/>
      <rect x="320" y="536" width="160" height="34" rx="14" fill="#94a3b8"/>
      <path d="M400 130 v50" stroke="#facc15" stroke-width="14" stroke-linecap="round"/>`,
  },
  "junction-box": {
    bg1: "#1d4ed8",
    bg2: "#0b1733",
    glyph: `
      <rect x="250" y="250" width="300" height="300" rx="28" fill="#e2e8f0"/>
      <rect x="280" y="280" width="240" height="240" rx="18" fill="none" stroke="#94a3b8" stroke-width="8"/>
      <circle cx="330" cy="330" r="16" fill="#1d4ed8"/>
      <circle cx="470" cy="330" r="16" fill="#1d4ed8"/>
      <circle cx="330" cy="470" r="16" fill="#1d4ed8"/>
      <circle cx="470" cy="470" r="16" fill="#1d4ed8"/>
      <path d="M400 330 v140" stroke="#cbd5e1" stroke-width="12"/>
      <circle cx="400" cy="400" r="28" fill="#facc15"/>`,
  },
  "tape": {
    bg1: "#2563eb",
    bg2: "#0b1733",
    glyph: `
      <circle cx="400" cy="400" r="150" fill="#facc15"/>
      <circle cx="400" cy="400" r="92" fill="#0b1733"/>
      <circle cx="400" cy="400" r="60" fill="#e2e8f0"/>
      <path d="M400 250 v-34 M400 550 v40" stroke="#facc15" stroke-width="22" stroke-linecap="round"/>
      <path d="M310 400 h-60" stroke="#fef9c3" stroke-width="20" stroke-linecap="round"/>`,
  },
  "led-strip": {
    bg1: "#1e3a8a",
    bg2: "#0b1733",
    glyph: `
      <rect x="150" y="360" width="500" height="80" rx="14" fill="#f8fafc"/>
      <rect x="180" y="386" width="60" height="28" rx="6" fill="#facc15"/>
      <rect x="270" y="386" width="60" height="28" rx="6" fill="#facc15"/>
      <rect x="360" y="386" width="60" height="28" rx="6" fill="#facc15"/>
      <rect x="450" y="386" width="60" height="28" rx="6" fill="#facc15"/>
      <rect x="540" y="386" width="60" height="28" rx="6" fill="#facc15"/>
      <path d="M200 300 q100 -60 200 0 q100 60 200 0" fill="none" stroke="#60a5fa" stroke-width="14" stroke-linecap="round"/>`,
  },
  "drill-pack": {
    bg1: "#1e40af",
    bg2: "#0b1733",
    glyph: `
      <path d="M270 300 h240 v110 h-70 l-20 60 h-80 l-20 -60 h-50 z" fill="#e2e8f0"/>
      <rect x="470" y="330" width="90" height="30" rx="12" fill="#94a3b8"/>
      <rect x="330" y="480" width="70" height="140" rx="18" fill="#1d4ed8"/>
      <rect x="320" y="600" width="120" height="34" rx="14" fill="#0f172a"/>
      <circle cx="330" cy="360" r="18" fill="#facc15"/>`,
  },
  "downlight": {
    bg1: "#2563eb",
    bg2: "#0b1733",
    glyph: `
      <ellipse cx="400" cy="300" rx="160" ry="60" fill="#cbd5e1"/>
      <rect x="240" y="300" width="320" height="90" fill="#e2e8f0"/>
      <ellipse cx="400" cy="390" rx="160" ry="60" fill="#fef9c3"/>
      <ellipse cx="400" cy="390" rx="110" ry="38" fill="#facc15"/>
      <path d="M400 180 v60" stroke="#facc15" stroke-width="12" stroke-linecap="round"/>`,
  },
};

for (const [name, p] of Object.entries(products)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${p.bg1}"/>
      <stop offset="100%" stop-color="${p.bg2}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#g)"/>
  <circle cx="140" cy="120" r="200" fill="#ffffff" opacity="0.05"/>
  <circle cx="690" cy="700" r="240" fill="#facc15" opacity="0.07"/>
  ${p.glyph}
</svg>`;
  await writeFile(`${OUT}/${name}.svg`, svg);
  console.log("wrote", name + ".svg");
}

/* Hero / decorative slides */
await writeFile(
  "../zerdali/public/products/_placeholder.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#0b1733"/>
  </linearGradient></defs>
  <rect width="800" height="800" fill="url(#g)"/>
  <circle cx="400" cy="360" r="130" fill="none" stroke="#60a5fa" stroke-width="18" stroke-dasharray="40 26"/>
  <rect x="330" y="470" width="140" height="26" rx="13" fill="#facc15"/>
  <rect x="350" y="520" width="100" height="20" rx="10" fill="#93c5fd" opacity="0.7"/>
</svg>`
);
console.log("wrote _placeholder.svg");
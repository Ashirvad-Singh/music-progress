import fs from "fs";
import path from "path";
import { Resvg } from "@resvg/resvg-js";

const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 380" width="800" height="760" fill="none">
  <defs>
    <linearGradient id="mpCrownGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F3E5AB" />
      <stop offset="25%" stop-color="#DFCA88" />
      <stop offset="55%" stop-color="#C5A859" />
      <stop offset="85%" stop-color="#9C7E33" />
      <stop offset="100%" stop-color="#735A1E" />
    </linearGradient>
    <linearGradient id="mpCrownShine" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#FFF8E7" />
      <stop offset="40%" stop-color="#DFCA88" />
      <stop offset="80%" stop-color="#C5A859" />
      <stop offset="100%" stop-color="#5E4A16" />
    </linearGradient>
    <linearGradient id="mpRibbonShine" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#9C7E33" />
      <stop offset="20%" stop-color="#DFCA88" />
      <stop offset="50%" stop-color="#FFF2D1" />
      <stop offset="80%" stop-color="#DFCA88" />
      <stop offset="100%" stop-color="#9C7E33" />
    </linearGradient>
    <filter id="mpGlow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000000" flood-opacity="0.25" />
    </filter>
  </defs>

  <g transform="translate(100, 0)">
    {/* Scaled from 200x190 to center in 400x380 */}
    <g transform="scale(2)" filter="url(#mpGlow)">
      {/* Top Cross Finial */}
      <path
        d="M100 8v22M90 18h20"
        stroke="url(#mpCrownShine)"
        stroke-width="3.5"
        stroke-linecap="square"
      />
      <circle cx="100" cy="18" r="3" fill="url(#mpCrownShine)" />
      {/* Orb at base of cross */}
      <circle cx="100" cy="33" r="6.5" fill="url(#mpCrownGold)" stroke="#3E3215" stroke-width="1.2" />
      <circle cx="98.5" cy="31.5" r="2" fill="#FFF7DC" />

      {/* Velvet Inner Cap Backing */}
      <path
        d="M40 94c3-32 30-48 60-48s57 16 60 48c-20 6-40 8-60 8s-40-2-60-8z"
        fill="#38151D"
        fill-opacity="0.85"
      />

      {/* Center Arch */}
      <path
        d="M100 39.5v52"
        stroke="url(#mpCrownGold)"
        stroke-width="3.2"
        stroke-dasharray="2 4"
      />
      {/* Left Outer Arch */}
      <path
        d="M100 39.5c-30 0-66 18-64 54"
        stroke="url(#mpCrownGold)"
        stroke-width="3.8"
        stroke-linecap="round"
      />
      {/* Left Inner Arch */}
      <path
        d="M100 39.5c-18 2-38 20-36 53"
        stroke="url(#mpCrownGold)"
        stroke-width="3"
      />
      {/* Right Outer Arch */}
      <path
        d="M100 39.5c30 0 66 18 64 54"
        stroke="url(#mpCrownGold)"
        stroke-width="3.8"
        stroke-linecap="round"
      />
      {/* Right Inner Arch */}
      <path
        d="M100 39.5c18 2 38 20 36 53"
        stroke="url(#mpCrownGold)"
        stroke-width="3"
      />

      {/* Pearls along outer arches */}
      <circle cx="82" cy="45" r="2.4" fill="#FFFBE6" stroke="#4B3A14" stroke-width="0.5" />
      <circle cx="67" cy="54" r="2.4" fill="#FFFBE6" stroke="#4B3A14" stroke-width="0.5" />
      <circle cx="53" cy="67" r="2.5" fill="#FFFBE6" stroke="#4B3A14" stroke-width="0.5" />
      <circle cx="43" cy="82" r="2.5" fill="#FFFBE6" stroke="#4B3A14" stroke-width="0.5" />

      <circle cx="118" cy="45" r="2.4" fill="#FFFBE6" stroke="#4B3A14" stroke-width="0.5" />
      <circle cx="133" cy="54" r="2.4" fill="#FFFBE6" stroke="#4B3A14" stroke-width="0.5" />
      <circle cx="147" cy="67" r="2.5" fill="#FFFBE6" stroke="#4B3A14" stroke-width="0.5" />
      <circle cx="157" cy="82" r="2.5" fill="#FFFBE6" stroke="#4B3A14" stroke-width="0.5" />

      {/* Crown Cresting / Fleurs-de-lis */}
      {/* Center fleur */}
      <path
        d="M100 70l6 14-6 5-6-5 6-14zM100 72c-5 6-13 8-12 16h24c1-8-7-10-12-16z"
        fill="url(#mpCrownGold)"
        stroke="#413110"
        stroke-width="1"
      />
      {/* Left fleur */}
      <path
        d="M65 76c-4 5-10 6-9 14h18c1-7-5-9-9-14z"
        fill="url(#mpCrownGold)"
        stroke="#413110"
        stroke-width="1"
      />
      {/* Right fleur */}
      <path
        d="M135 76c4 5 10 6 9 14h-18c-1-7 5-9 9-14z"
        fill="url(#mpCrownGold)"
        stroke="#413110"
        stroke-width="1"
      />
      {/* Far side ornaments */}
      <circle cx="37" cy="94" r="4.5" fill="url(#mpCrownGold)" stroke="#413110" />
      <circle cx="163" cy="94" r="4.5" fill="url(#mpCrownGold)" stroke="#413110" />

      {/* Circlet Headband (Jeweled Base of Crown) */}
      <path
        d="M32 96c22-4 45-6 68-6s46 2 68 6l-3 15c-21-4-43-6-65-6s-44 2-65 6l-3-15z"
        fill="url(#mpCrownGold)"
        stroke="#2A2210"
        stroke-width="1.5"
      />
      {/* Jewels on Headband */}
      <ellipse cx="100" cy="103" rx="5" ry="4" fill="#A81D2C" stroke="#FFF7DC" stroke-width="0.9" />
      <polygon points="76,99 82,103 76,107 70,103" fill="#1C4B7D" stroke="#FFF7DC" stroke-width="0.8" />
      <polygon points="124,99 130,103 124,107 118,103" fill="#1C4B7D" stroke="#FFF7DC" stroke-width="0.8" />
      <circle cx="53" cy="104" r="2.8" fill="#1E653A" stroke="#FFF7DC" stroke-width="0.8" />
      <circle cx="147" cy="104" r="2.8" fill="#1E653A" stroke="#FFF7DC" stroke-width="0.8" />

      {/* Ermine Fur Base Band */}
      <path
        d="M30 113c23-4 46-5 70-5s47 1 70 5c-1 6-2 9-5 10-21-3-43-5-65-5s-44 2-65 5c-3-1-4-4-5-10z"
        fill="#FAF6ED"
        stroke="#2A2210"
        stroke-width="1.2"
      />
      {/* Ermine Spots */}
      <path d="M55 116l1.5 3h-3zM100 115l1.5 3h-3zM145 116l1.5 3h-3z" fill="#1E1E1E" />

      {/* Heraldic Ribbon / Banner */}
      {/* Banner Tails / Folds */}
      <path
        d="M12 142l16-14v16l-16-2z"
        fill="#9C7E33"
        stroke="#38290B"
        stroke-width="1"
      />
      <path
        d="M188 142l-16-14v16l16-2z"
        fill="#9C7E33"
        stroke="#38290B"
        stroke-width="1"
      />

      {/* Main Ribbon Body */}
      <path
        d="M20 144c25-7 54-10 80-10s55 3 80 10l-6 22c-24-7-49-10-74-10s-50 3-74 10l-6-22z"
        fill="url(#mpRibbonShine)"
        stroke="#2A2210"
        stroke-width="1.8"
      />

      {/* Banner Inner Trim */}
      <path
        d="M26 146c24-6 49-9 74-9s50 3 74 9"
        stroke="#FFF2D1"
        stroke-width="1"
        stroke-opacity="0.8"
      />
      <path
        d="M26 162c24-6 49-9 74-9s50 3 74 9"
        stroke="#5E4A16"
        stroke-width="1"
      />

      {/* Text inside Ribbon: MUSIC PROWESS */}
      <text
        x="100"
        y="157"
        text-anchor="middle"
        fill="#181714"
        font-family="'Liberation Serif', 'Cinzel', 'Times New Roman', 'Playfair Display', serif"
        font-weight="bold"
        font-size="11.5"
        letter-spacing="2.8"
      >
        MUSIC PROWESS
      </text>

      {/* Baroque Scroll Flourish Underneath Ribbon */}
      <path
        d="M62 170c12 4 25 6 38 6s26-2 38-6c-8 6-18 9-28 9s-20-3-28-9z"
        fill="url(#mpCrownGold)"
        stroke="#38290B"
        stroke-width="1"
      />
      <circle cx="100" cy="179" r="2.2" fill="url(#mpCrownShine)" />
      <path
        d="M86 174c-6 2-13 4-20 4M114 174c6 2 13 4 20 4"
        stroke="url(#mpCrownGold)"
        stroke-width="1.4"
        stroke-linecap="round"
      />
    </g>
  </g>
</svg>`;

const outputDir = path.resolve("public/assets");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// 1. Write official SVG
const svgPath = path.join(outputDir, "music-prowess-logo.svg");
fs.writeFileSync(svgPath, svgContent);
console.log("Saved SVG to", svgPath);

// 2. Render High-Res PNG (800x760)
const resvg = new Resvg(svgContent, {
  fitTo: { mode: "width", value: 800 },
  background: "transparent",
});
const pngData = resvg.render();
const pngBuffer = pngData.asPng();

const pngPath1 = path.join(outputDir, "music-prowess-logo.png");
const pngPath2 = path.join(outputDir, "royal-crown-vintage-logo.png");
const pngPath3 = path.join(outputDir, "Royal Crown Vintage Logo (1).png");
fs.writeFileSync(pngPath1, pngBuffer);
fs.writeFileSync(pngPath2, pngBuffer);
fs.writeFileSync(pngPath3, pngBuffer);
console.log("Saved PNGs to public/assets");

// 3. Favicon PNG (128x128)
const faviconResvg = new Resvg(svgContent, {
  fitTo: { mode: "width", value: 128 },
  background: "transparent",
});
const faviconBuffer = faviconResvg.render().asPng();
fs.writeFileSync(path.resolve("public/favicon.png"), faviconBuffer);
fs.writeFileSync(path.resolve("public/favicon.ico"), faviconBuffer);
fs.writeFileSync(path.resolve("public/favicon.svg"), svgContent);
console.log("Saved favicons");

// 4. OpenGraph Social Card (1200x630)
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" fill="none">
  <rect width="1200" height="630" fill="#17181C" />
  <circle cx="600" cy="240" r="380" fill="#C5A859" fill-opacity="0.08" filter="blur(80px)" />
  <circle cx="600" cy="230" r="220" fill="#DFCA88" fill-opacity="0.05" filter="blur(40px)" />
  
  <g transform="translate(450, 40) scale(1.5)">
    ${svgContent.replace(/<svg[^>]*>/, '').replace(/<\/svg>/, '')}
  </g>

  <text x="600" y="440" text-anchor="middle" fill="#FFFFFF" font-family="'Liberation Serif', 'Cinzel', serif" font-weight="bold" font-size="44" letter-spacing="6">
    MUSIC PROWESS
  </text>
  <text x="600" y="485" text-anchor="middle" fill="#C5A859" font-family="'Liberation Sans', sans-serif" font-weight="600" font-size="20" letter-spacing="4">
    LEARN • PLAY • PERFORM
  </text>
  <text x="600" y="525" text-anchor="middle" fill="#A4ABB8" font-family="'Liberation Sans', sans-serif" font-size="17" letter-spacing="1">
    Music Classes &amp; Studio • Sector 77, Noida
  </text>
  <text x="600" y="565" text-anchor="middle" fill="#7C8494" font-family="'Liberation Sans', sans-serif" font-size="15" letter-spacing="1">
    Vocals • Guitar • Keyboard • Tabla • Cajon • +91 98719 97081
  </text>
</svg>`;

const ogResvg = new Resvg(ogSvg, {
  fitTo: { mode: "width", value: 1200 },
});
const ogBuffer = ogResvg.render().asPng();
fs.writeFileSync(path.join(outputDir, "og-image.png"), ogBuffer);
fs.writeFileSync(path.resolve("public/og-image.png"), ogBuffer);
console.log("Saved OpenGraph image");

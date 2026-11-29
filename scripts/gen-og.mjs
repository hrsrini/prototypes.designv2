/**
 * Generates public/og-image.png (1200x630) from an SVG template.
 * Run once with: node scripts/gen-og.mjs
 */
import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, '..', 'public', 'og-image.png');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <!-- Background -->
  <rect width="1200" height="630" fill="#FAFAF8"/>

  <!-- Subtle dot grid -->
  <defs>
    <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="#EDE8F7" opacity="0.7"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#dots)"/>

  <!-- Left accent bar -->
  <rect x="80" y="140" width="4" height="80" fill="#3d1a6e" rx="2"/>

  <!-- Wordmark: prototypes -->
  <text x="104" y="200" font-family="Georgia, 'Times New Roman', serif" font-size="52" font-weight="400" fill="#1a1a2e">prototypes</text>
  <!-- dot -->
  <text x="453" y="200" font-family="Georgia, 'Times New Roman', serif" font-size="52" font-weight="400" fill="#F5A623">.</text>
  <!-- design -->
  <text x="468" y="200" font-family="Georgia, 'Times New Roman', serif" font-size="52" font-weight="700" font-style="italic" fill="#1a1a2e">design</text>

  <!-- Tagline -->
  <text x="104" y="270" font-family="'Helvetica Neue', Arial, sans-serif" font-size="22" fill="#6B6880" letter-spacing="0.02em">AI-led automation · Google Workspace · Microsoft 365</text>

  <!-- Divider -->
  <rect x="104" y="310" width="400" height="1" fill="#E5E3DC"/>

  <!-- Sub-line -->
  <text x="104" y="358" font-family="Georgia, 'Times New Roman', serif" font-size="20" font-style="italic" fill="#3d1a6e">Every workflow deserves a prototype first. Ours ship.</text>

  <!-- Bottom label -->
  <text x="104" y="520" font-family="'Helvetica Neue', Arial, sans-serif" font-size="14" fill="#A0A0B8" letter-spacing="0.08em">PROTOTYPES.DESIGN · AI-LED AUTOMATION CONSULTING</text>
</svg>`;

await sharp(Buffer.from(svg))
  .resize(1200, 630)
  .png()
  .toFile(outPath);

console.log('OG image written to', outPath);

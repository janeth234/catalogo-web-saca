import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const dirs = [
  path.join(rootDir, 'public', 'brand'),
  path.join(rootDir, 'public', 'products'),
  path.join(rootDir, 'public', 'categories'),
  path.join(rootDir, 'public', 'banners'),
];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Favicon SVG
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="14" fill="#1D3557"/>
  <path d="M14 46 L32 14 L50 46 Z" fill="#D62828"/>
  <circle cx="32" cy="35" r="7" fill="#F4A300"/>
  <path d="M26 46 L32 35 L38 46 Z" fill="#FFFFFF"/>
</svg>`;
fs.writeFileSync(path.join(rootDir, 'public', 'favicon.svg'), faviconSvg);

// Logo SVG (Chamo Import)
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80" width="320" height="80">
  <!-- Iso / Icon -->
  <g transform="translate(10, 10)">
    <rect width="60" height="60" rx="14" fill="#1D3557"/>
    <path d="M15 48 L30 18 L45 48 Z" fill="#D62828"/>
    <circle cx="30" cy="36" r="6" fill="#F4A300"/>
    <path d="M24 48 L30 36 L36 48 Z" fill="#FFFFFF"/>
  </g>
  <!-- Text Brand -->
  <text x="82" y="44" font-family="Poppins, Arial, sans-serif" font-weight="800" font-size="28" fill="#1D3557" letter-spacing="-0.5">CHAMO</text>
  <text x="195" y="44" font-family="Poppins, Arial, sans-serif" font-weight="800" font-size="28" fill="#D62828" letter-spacing="-0.5">IMPORT</text>
  <text x="84" y="62" font-family="Inter, Arial, sans-serif" font-weight="600" font-size="11" fill="#475569" letter-spacing="1.5">DISTRIBUIDORA MAYORISTA</text>
</svg>`;

fs.writeFileSync(path.join(rootDir, 'public', 'brand', 'logo.svg'), logoSvg);
// Also save logo.png as svg-based or base64
fs.writeFileSync(path.join(rootDir, 'public', 'brand', 'logo.png'), Buffer.from(logoSvg));

console.log('Brand assets generated successfully.');

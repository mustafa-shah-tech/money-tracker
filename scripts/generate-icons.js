const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const { execFileSync } = require('node:child_process');

const ICONS_DIR = path.join(__dirname, '..', 'assets', 'icons');
if (!fs.existsSync(ICONS_DIR)) {
  fs.mkdirSync(ICONS_DIR, { recursive: true });
}

// 1. Generate SVG Contents
function getSvgContent({ size = 512, maskable = false }) {
  // Safe zone for maskable icons is 80% circle (radius = size * 0.4)
  // Scale for standard icon: 17, centered
  // Scale for maskable icon: 14, centered
  const scale = maskable ? (size * 0.58) / 24 : (size * 0.72) / 24;
  const flaskWidth = 24 * scale;
  const flaskHeight = 24 * scale;
  const offsetX = (size - flaskWidth) / 2;
  const offsetY = (size - flaskHeight) / 2;

  // Background rect
  const bgCornerRadius = maskable ? 0 : Math.round(size * 0.22);
  const bgSize = size;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <defs>
    <!-- Background Gradients -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1E3A8A" />
      <stop offset="50%" stop-color="#1E40AF" />
      <stop offset="100%" stop-color="#0F172A" />
    </linearGradient>
    <radialGradient id="radialGlow" cx="30%" cy="25%" r="70%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.35" />
      <stop offset="60%" stop-color="#1D4ED8" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0.1" />
    </linearGradient>

    <!-- Liquid Gradient (Emerald / Cyan wealth) -->
    <linearGradient id="liquidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#10B981" />
      <stop offset="55%" stop-color="#059669" />
      <stop offset="100%" stop-color="#0284C7" />
    </linearGradient>
    <linearGradient id="glassGrad" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#E2E8F0" />
    </linearGradient>

    <!-- Filter for subtle outer glow on the beaker -->
    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Background Layer -->
  <rect x="0" y="0" width="${bgSize}" height="${bgSize}" rx="${bgCornerRadius}" ry="${bgCornerRadius}" fill="url(#bgGrad)" />
  <rect x="0" y="0" width="${bgSize}" height="${bgSize}" rx="${bgCornerRadius}" ry="${bgCornerRadius}" fill="url(#radialGlow)" />
  ${!maskable ? `<rect x="1" y="1" width="${size - 2}" height="${size - 2}" rx="${bgCornerRadius - 1}" ry="${bgCornerRadius - 1}" fill="none" stroke="url(#borderGrad)" stroke-width="2" />` : ''}

  <!-- Beaker / Flask Graphic Group -->
  <g transform="translate(${offsetX.toFixed(2)}, ${offsetY.toFixed(2)}) scale(${scale.toFixed(4)})" filter="url(#softGlow)">
    <!-- Liquid Content -->
    <path d="M 6.8 14.2 Q 12 15 17.2 14.2 A 6.5 6.5 0 0 1 6.8 14.2 Z" fill="url(#liquidGrad)" opacity="0.95" />
    <!-- Liquid Meniscus Line -->
    <path d="M 6.8 14.2 Q 12 15 17.2 14.2" stroke="#6EE7B7" stroke-width="0.8" stroke-linecap="round" fill="none" />

    <!-- Currency Sign ($) inside liquid -->
    <text x="12" y="18.2" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-weight="800" font-size="4.2" fill="#FFFFFF" fill-opacity="0.96" letter-spacing="-0.02em">$</text>

    <!-- Lab Bubbles rising in solution -->
    <circle cx="9.2" cy="15.2" r="0.6" fill="#A7F3D0" opacity="0.85" />
    <circle cx="14.8" cy="15.8" r="0.45" fill="#A7F3D0" opacity="0.75" />
    <circle cx="11.2" cy="13.2" r="0.4" fill="#6EE7B7" opacity="0.9" />

    <!-- Measurement Gradation Ticks on Neck -->
    <line x1="10.8" y1="4.6" x2="12" y2="4.6" stroke="#93C5FD" stroke-width="0.55" stroke-linecap="round" opacity="0.75" />
    <line x1="10.8" y1="6.6" x2="12.5" y2="6.6" stroke="#93C5FD" stroke-width="0.55" stroke-linecap="round" opacity="0.85" />
    <line x1="10.8" y1="8.6" x2="12" y2="8.6" stroke="#93C5FD" stroke-width="0.55" stroke-linecap="round" opacity="0.75" />

    <!-- Outer Glass Flask Beaker (Lucide/Feather inspired) -->
    <path d="M 8.5 2 h 7" stroke="url(#glassGrad)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    <path d="M 10 2 v 7.31" stroke="url(#glassGrad)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    <path d="M 14 9.3 V 2" stroke="url(#glassGrad)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    <path d="M 14 9.3 a 6.5 6.5 0 1 1 -4 0" stroke="url(#glassGrad)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" />

    <!-- Glass Specular Reflection Highlight -->
    <path d="M 7.6 12 A 5.5 5.5 0 0 1 10.4 8" stroke="#FFFFFF" stroke-width="0.7" stroke-linecap="round" opacity="0.45" fill="none" />
  </g>
</svg>`;
}

// 2. Write SVG files
const iconSvg = getSvgContent({ size: 512, maskable: false });
const icon192Svg = getSvgContent({ size: 192, maskable: false });
const icon512Svg = getSvgContent({ size: 512, maskable: false });
const iconMaskableSvg = getSvgContent({ size: 512, maskable: true });

fs.writeFileSync(path.join(ICONS_DIR, 'icon.svg'), iconSvg, 'utf8');
fs.writeFileSync(path.join(ICONS_DIR, 'icon-192.svg'), icon192Svg, 'utf8');
fs.writeFileSync(path.join(ICONS_DIR, 'icon-512.svg'), icon512Svg, 'utf8');
fs.writeFileSync(path.join(ICONS_DIR, 'icon-maskable.svg'), iconMaskableSvg, 'utf8');
console.log('Generated vector SVG icons in icons/ directory.');

// 3. Write Interactive HTML Canvas Generator
const generatorHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Lab Money Tracker - PWA Icon Generator</title>
  <style>
    :root {
      --bg: #0F172A;
      --card: #1E293B;
      --text: #F8FAFC;
      --text-muted: #94A3B8;
      --border: rgba(255, 255, 255, 0.12);
      --primary: #1E40AF;
      --primary-hover: #1D4ED8;
      --income: #10B981;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      padding: 32px 20px;
      min-height: 100vh;
    }
    .container { max-width: 900px; margin: 0 auto; }
    header { text-align: center; margin-bottom: 32px; }
    h1 { font-size: 26px; font-weight: 700; margin-bottom: 8px; }
    p { color: var(--text-muted); font-size: 14px; }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 20px;
      margin-bottom: 32px;
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      position: relative;
    }
    .card h2 { font-size: 16px; margin-bottom: 4px; }
    .card .meta { font-size: 12px; color: var(--text-muted); margin-bottom: 16px; }
    .canvas-box {
      background: rgba(0, 0, 0, 0.2);
      border-radius: 8px;
      padding: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 160px;
      width: 100%;
      margin-bottom: 16px;
    }
    canvas { display: block; max-width: 100%; height: auto; }
    .btn {
      background: var(--primary);
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: background 0.15s ease;
    }
    .btn:hover { background: var(--primary-hover); }
    .btn-all {
      background: var(--income);
      padding: 12px 24px;
      font-size: 15px;
      margin: 0 auto;
      display: flex;
    }
    .btn-all:hover { background: #059669; }
    .safe-zone-overlay {
      position: relative;
      display: inline-block;
    }
    .safe-circle {
      position: absolute;
      top: 10%;
      left: 10%;
      width: 80%;
      height: 80%;
      border: 2px dashed rgba(239, 68, 68, 0.7);
      border-radius: 50%;
      pointer-events: none;
      box-shadow: 0 0 0 9999px rgba(0,0,0,0.15);
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>Lab Money Tracker - App Icon Generator</h1>
      <p>Vector SVGs and crisp high-DPI raster PNGs for iOS Safari &amp; Android PWA Home Screen</p>
    </header>

    <div class="grid">
      <!-- 512x512 Standard -->
      <div class="card">
        <h2>icon-512.png</h2>
        <div class="meta">512 × 512 • Standard PWA Icon</div>
        <div class="canvas-box">
          <canvas id="canvas-512" width="512" height="512" style="width: 140px; height: 140px;"></canvas>
        </div>
        <button class="btn" onclick="downloadIcon('canvas-512', 'icon-512.png')">Download PNG</button>
      </div>

      <!-- 192x192 Standard -->
      <div class="card">
        <h2>icon-192.png</h2>
        <div class="meta">192 × 192 • Android Home Screen</div>
        <div class="canvas-box">
          <canvas id="canvas-192" width="192" height="192" style="width: 140px; height: 140px;"></canvas>
        </div>
        <button class="btn" onclick="downloadIcon('canvas-192', 'icon-192.png')">Download PNG</button>
      </div>

      <!-- 512x512 Maskable -->
      <div class="card">
        <h2>icon-maskable.png</h2>
        <div class="meta">512 × 512 • Adaptive (80% Safe Zone)</div>
        <div class="canvas-box">
          <div class="safe-zone-overlay" style="width: 140px; height: 140px;">
            <canvas id="canvas-maskable" width="512" height="512" style="width: 140px; height: 140px;"></canvas>
            <div class="safe-circle" title="80% Maskable Safe Zone"></div>
          </div>
        </div>
        <button class="btn" onclick="downloadIcon('canvas-maskable', 'icon-maskable.png')">Download PNG</button>
      </div>

      <!-- 180x180 Apple Touch Icon -->
      <div class="card">
        <h2>apple-touch-icon.png</h2>
        <div class="meta">180 × 180 • iOS Safari Home Screen</div>
        <div class="canvas-box">
          <canvas id="canvas-180" width="180" height="180" style="width: 140px; height: 140px;"></canvas>
        </div>
        <button class="btn" onclick="downloadIcon('canvas-180', 'apple-touch-icon.png')">Download PNG</button>
      </div>
    </div>

    <div style="text-align: center;">
      <button class="btn btn-all" onclick="downloadAll()">Export All PNG Icons</button>
    </div>
  </div>

  <script>
    function renderToCanvas(canvasId, svgString) {
      const canvas = document.getElementById(canvasId);
      const ctx = canvas.getContext('2d');
      const img = new Image();
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
      };
      img.src = url;
    }

    const svg512 = ${JSON.stringify(icon512Svg)};
    const svg192 = ${JSON.stringify(icon192Svg)};
    const svgMaskable = ${JSON.stringify(iconMaskableSvg)};
    const svg180 = ${JSON.stringify(getSvgContent({ size: 180, maskable: false }))};

    renderToCanvas('canvas-512', svg512);
    renderToCanvas('canvas-192', svg192);
    renderToCanvas('canvas-maskable', svgMaskable);
    renderToCanvas('canvas-180', svg180);

    function downloadIcon(canvasId, filename) {
      const canvas = document.getElementById(canvasId);
      const a = document.createElement('a');
      a.download = filename;
      a.href = canvas.toDataURL('image/png');
      a.click();
    }

    function downloadAll() {
      downloadIcon('canvas-512', 'icon-512.png');
      setTimeout(() => downloadIcon('canvas-192', 'icon-192.png'), 200);
      setTimeout(() => downloadIcon('canvas-maskable', 'icon-maskable.png'), 400);
      setTimeout(() => downloadIcon('canvas-180', 'apple-touch-icon.png'), 600);
    }
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'generate-icons.html'), generatorHtml, 'utf8');
console.log('Generated scripts/generate-icons.html');

// 4. Pure Node.js PNG Rasterizer with Zlib
// CRC32 table
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
  }
  crcTable[n] = c;
}

function crc32(buf) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) {
    crc = (crc >>> 8) ^ crcTable[(crc ^ buf[i]) & 0xFF];
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function makeChunk(type, data) {
  const len = data.length;
  const buf = Buffer.alloc(8 + len + 4);
  buf.writeUInt32BE(len, 0);
  buf.write(type, 4, 4, 'ascii');
  data.copy(buf, 8);
  const crcData = buf.subarray(4, 8 + len);
  buf.writeUInt32BE(crc32(crcData), 8 + len);
  return buf;
}

function createPng(width, height, rgbaBuffer) {
  const bpp = 4;
  const stride = width * bpp;
  const rowLen = 1 + stride;
  const rawData = Buffer.alloc(rowLen * height);
  const candidates = [Buffer.alloc(stride), Buffer.alloc(stride), Buffer.alloc(stride), Buffer.alloc(stride), Buffer.alloc(stride)];

  for (let y = 0; y < height; y++) {
    const rowStart = y * stride;
    const prevStart = (y - 1) * stride;

    let bestFilter = 0;
    let bestScore = Infinity;

    for (let f = 0; f <= 4; f++) {
      const cand = candidates[f];
      let score = 0;
      for (let x = 0; x < stride; x++) {
        const cur = rgbaBuffer[rowStart + x];
        const a = x >= bpp ? rgbaBuffer[rowStart + x - bpp] : 0;
        const b = y > 0 ? rgbaBuffer[prevStart + x] : 0;
        const c = (x >= bpp && y > 0) ? rgbaBuffer[prevStart + x - bpp] : 0;

        let pred = 0;
        if (f === 1) pred = a;
        else if (f === 2) pred = b;
        else if (f === 3) pred = (a + b) >> 1;
        else if (f === 4) {
          const p = a + b - c;
          const pa = Math.abs(p - a);
          const pb = Math.abs(p - b);
          const pc = Math.abs(p - c);
          pred = (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c);
        }

        const val = (cur - pred) & 0xFF;
        cand[x] = val;
        score += val < 128 ? val : 256 - val;
      }
      if (score < bestScore) {
        bestScore = score;
        bestFilter = f;
      }
    }

    const outOffset = y * rowLen;
    rawData[outOffset] = bestFilter;
    candidates[bestFilter].copy(rawData, outOffset + 1);
  }

  const deflated = zlib.deflateSync(rawData, { level: 9 });
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8;
  ihdrData[9] = 6;
  ihdrData[10] = 0;
  ihdrData[11] = 0;
  ihdrData[12] = 0;

  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdrData),
    makeChunk('IDAT', deflated),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

// Procedural rendering of the Lab Money Tracker beaker icon to RGBA buffer
function renderIconRgba(size, maskable = false) {
  const buf = Buffer.alloc(size * size * 4);
  const cx = size / 2;
  const cy = size / 2;
  const cornerRadius = maskable ? 0 : size * 0.22;

  // Helper colors
  const colBgTop = [30, 58, 138];    // #1E3A8A
  const colBgMid = [30, 64, 175];    // #1E40AF
  const colBgBot = [15, 23, 42];     // #0F172A
  const colLiquidTop = [16, 185, 129]; // #10B981
  const colLiquidBot = [2, 132, 199];  // #0284C7
  const colMeniscus = [110, 231, 183]; // #6EE7B7
  const colGlass = [248, 250, 252];    // #F8FAFC

  const scale = maskable ? (size * 0.58) / 24 : (size * 0.72) / 24;
  const offsetX = (size - 24 * scale) / 2;
  const offsetY = (size - 24 * scale) / 2;

  // Distance to rounded rect
  function distRoundRect(x, y, w, h, r) {
    const qx = Math.abs(x - w / 2) - (w / 2 - r);
    const qy = Math.abs(y - h / 2) - (h / 2 - r);
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
  }

  // Point to line segment distance
  function distToSegment(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const l2 = dx * dx + dy * dy;
    if (l2 === 0) return Math.hypot(px - x1, py - y1);
    let t = ((px - x1) * dx + (py - y1) * dy) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;

      // 1. Background Mask
      let bgAlpha = 1.0;
      if (!maskable) {
        const d = distRoundRect(x + 0.5, y + 0.5, size, size, cornerRadius);
        if (d > 0.5) {
          buf[idx + 3] = 0;
          continue;
        } else if (d > -0.5) {
          bgAlpha = Math.max(0, Math.min(1, 0.5 - d));
        }
      }

      // Linear Gradient (diag)
      const tDiag = (x + y) / (size * 2);
      let r, g, b;
      if (tDiag < 0.5) {
        const t = tDiag * 2;
        r = colBgTop[0] * (1 - t) + colBgMid[0] * t;
        g = colBgTop[1] * (1 - t) + colBgMid[1] * t;
        b = colBgTop[2] * (1 - t) + colBgMid[2] * t;
      } else {
        const t = (tDiag - 0.5) * 2;
        r = colBgMid[0] * (1 - t) + colBgBot[0] * t;
        g = colBgMid[1] * (1 - t) + colBgBot[1] * t;
        b = colBgMid[2] * (1 - t) + colBgBot[2] * t;
      }

      // Radial top glow
      const distGlow = Math.hypot(x - size * 0.3, y - size * 0.25) / (size * 0.7);
      if (distGlow < 1.0) {
        const glowFactor = (1.0 - distGlow) * 0.35;
        r = r * (1 - glowFactor) + 59 * glowFactor;
        g = g * (1 - glowFactor) + 130 * glowFactor;
        b = b * (1 - glowFactor) + 246 * glowFactor;
      }

      // 2. Beaker Coordinates
      const lx = (x - offsetX) / scale;
      const ly = (y - offsetY) / scale;

      // Circle bulb center is at (12, 15.485), radius 6.5
      const bulbDist = Math.hypot(lx - 12, ly - 15.485);
      const inBulb = bulbDist < 6.5;

      // Liquid: in bulb and ly >= 14.2
      if (inBulb && ly >= 14.2 && ly <= 22.0) {
        const tLiq = (ly - 14.2) / (22.0 - 14.2);
        let lr = colLiquidTop[0] * (1 - tLiq) + colLiquidBot[0] * tLiq;
        let lg = colLiquidTop[1] * (1 - tLiq) + colLiquidBot[1] * tLiq;
        let lb = colLiquidTop[2] * (1 - tLiq) + colLiquidBot[2] * tLiq;

        // Dollar sign glyph approximation
        // Dollar bar: vertical line lx ~ 12, ly between 15.8 and 19.8
        const inDollarBar = Math.abs(lx - 12) < 0.28 && ly >= 16.0 && ly <= 19.6;
        // Dollar 'S' curve
        const inDollarS = (
          (Math.abs(lx - 12) < 1.2 && (Math.abs(ly - 16.5) < 0.35 || Math.abs(ly - 17.8) < 0.35 || Math.abs(ly - 19.1) < 0.35)) ||
          (lx >= 10.8 && lx <= 11.5 && ly >= 16.5 && ly <= 17.8) ||
          (lx >= 12.5 && lx <= 13.2 && ly >= 17.8 && ly <= 19.1)
        );

        if (inDollarBar || inDollarS) {
          lr = 255; lg = 255; lb = 255;
        }

        // Bubbles
        if (Math.hypot(lx - 9.2, ly - 15.2) < 0.6 || Math.hypot(lx - 14.8, ly - 15.8) < 0.45 || Math.hypot(lx - 11.2, ly - 13.2) < 0.4) {
          lr = 167; lg = 243; lb = 208;
        }

        // Blend liquid over background (0.95 opacity)
        const aLiq = 0.95;
        r = r * (1 - aLiq) + lr * aLiq;
        g = g * (1 - aLiq) + lg * aLiq;
        b = b * (1 - aLiq) + lb * aLiq;
      }

      // Meniscus line at ly ~ 14.2 (parabolic sag: y = 14.2 + 0.8 * (1 - ((lx - 12)/5.2)^2))
      if (lx >= 6.8 && lx <= 17.2) {
        const meniscusY = 14.2 + 0.6 * (1 - Math.pow((lx - 12) / 5.2, 2));
        const dMeniscus = Math.abs(ly - meniscusY);
        if (dMeniscus < 0.4) {
          const aM = (1 - dMeniscus / 0.4) * 0.9;
          r = r * (1 - aM) + colMeniscus[0] * aM;
          g = g * (1 - aM) + colMeniscus[1] * aM;
          b = b * (1 - aM) + colMeniscus[2] * aM;
        }
      }

      // Outer glass strokes
      // Stroke width 1.8 units = 0.9 half-width
      const strokeRadius = 0.9;
      let minGlassDist = 999;

      // Top lip: segment (8.5, 2) to (15.5, 2)
      minGlassDist = Math.min(minGlassDist, distToSegment(lx, ly, 8.5, 2, 15.5, 2));
      // Left neck: segment (10, 2) to (10, 9.31)
      minGlassDist = Math.min(minGlassDist, distToSegment(lx, ly, 10, 2, 10, 9.31));
      // Right neck: segment (14, 2) to (14, 9.3)
      minGlassDist = Math.min(minGlassDist, distToSegment(lx, ly, 14, 2, 14, 9.3));
      // Bulb arc: from (14, 9.3) to (10, 9.3)
      if (ly >= 9.3) {
        minGlassDist = Math.min(minGlassDist, Math.abs(bulbDist - 6.5));
      }

      if (minGlassDist < strokeRadius) {
        const aG = Math.max(0, Math.min(1, (strokeRadius - minGlassDist) / 0.5));
        r = r * (1 - aG) + colGlass[0] * aG;
        g = g * (1 - aG) + colGlass[1] * aG;
        b = b * (1 - aG) + colGlass[2] * aG;
      }

      // Specular highlight: left shoulder arc
      if (lx >= 7.6 && lx <= 10.4 && ly >= 8 && ly <= 12) {
        const dSpec = Math.abs(Math.hypot(lx - 12, ly - 13.5) - 5.5);
        if (dSpec < 0.4) {
          const aS = (1 - dSpec / 0.4) * 0.45;
          r = r * (1 - aS) + 255 * aS;
          g = g * (1 - aS) + 255 * aS;
          b = b * (1 - aS) + 255 * aS;
        }
      }

      buf[idx] = Math.round(r);
      buf[idx + 1] = Math.round(g);
      buf[idx + 2] = Math.round(b);
      buf[idx + 3] = Math.round(bgAlpha * 255);
    }
  }

  return buf;
}

// 5. Generate and Save PNG files
const pngSizes = [
  { name: 'icon-512.png', size: 512, maskable: false },
  { name: 'icon-192.png', size: 192, maskable: false },
  { name: 'icon-maskable.png', size: 512, maskable: true },
  { name: 'apple-touch-icon.png', size: 180, maskable: false },
  { name: 'favicon.png', size: 32, maskable: false }
];

for (const item of pngSizes) {
  console.log(`Rasterizing ${item.name} (${item.size}x${item.size})...`);
  const rgba = renderIconRgba(item.size, item.maskable);
  const pngData = createPng(item.size, item.size, rgba);
  fs.writeFileSync(path.join(ICONS_DIR, item.name), pngData);
}

// Write apple-touch-icon.png and favicon.ico in root as well for maximum browser compatibility
fs.copyFileSync(path.join(ICONS_DIR, 'apple-touch-icon.png'), path.join(__dirname, '..', 'apple-touch-icon.png'));
fs.copyFileSync(path.join(ICONS_DIR, 'favicon.png'), path.join(__dirname, '..', 'favicon.ico'));

console.log('All icons generated successfully!');

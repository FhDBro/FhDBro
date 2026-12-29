import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DARK_DIR = path.join(ROOT_DIR, 'assets', 'dark');
const LIGHT_DIR = path.join(ROOT_DIR, 'assets', 'light');

const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const THEMES = {
  dark: {
    cardBgTop: '#232220',
    cardBgBottom: '#171719',
    cardBorderColor: '#F9F7F3',
    cardBorderStartOp: '0.24',
    cardBorderEndOp: '0.10',
    pillBorder: 'rgba(249,247,243,0.16)',
    rimOpacity: '0.36',
    textPrimary: '#F9F7F3',
    textSecondary: '#C7C1B8',
    textAccent: '#F28B55',
    shadowOpacity: '0.32',
    orbOpacity: '0.18',
    sheenOpacity: '0.12',
    scallopStroke: 'rgba(255,255,255,0.36)',
    chipStroke: 'rgba(255,255,255,0.28)',
    heroRing: 'rgba(249,247,243,0.24)',
    heroEdge: 'rgba(249,247,243,0.44)',
  },
  light: {
    cardBgTop: '#FFFFFF',
    cardBgBottom: '#F3EFE7',
    cardBorderColor: '#1D1E22',
    cardBorderStartOp: '0.18',
    cardBorderEndOp: '0.09',
    pillBorder: 'rgba(29,30,34,0.14)',
    rimOpacity: '0.96',
    textPrimary: '#1D1E22',
    textSecondary: '#57534E',
    textAccent: '#B3430E',
    shadowOpacity: '0.11',
    orbOpacity: '0.07',
    sheenOpacity: '0.14',
    scallopStroke: 'rgba(255,255,255,0.72)',
    chipStroke: 'rgba(255,255,255,0.42)',
    heroRing: 'rgba(29,30,34,0.20)',
    heroEdge: 'rgba(29,30,34,0.36)',
  },
};

const PALETTE = {
  terracotta: { from: '#E86A2C', to: '#A63A0A', mid: '#E86A2C' },
  cobalt: { from: '#3B6FD8', to: '#1E4799', mid: '#3B6FD8' },
  pine: { from: '#2E8B73', to: '#1A5C4B', mid: '#2E8B73' },
  graphite: { from: '#4B4B52', to: '#1D1E22', mid: '#4B4B52' },
};

const BADGES = [
  {
    name: 'torkodevs',
    label: 'Torko Devs',
    width: 124,
    palette: PALETTE.terracotta,
    sheenDelay: '0s',
    iconSvg:
      '<path d="M4 5h16v4.2h-5.6V19H9.6V9.2H4z" fill="#FFFFFF"/>',
  },
  {
    name: 'visacrafts',
    label: 'VisaCrafts',
    width: 118,
    palette: PALETTE.cobalt,
    sheenDelay: '1.2s',
    iconSvg:
      '<circle cx="12" cy="12" r="8.5" fill="none" stroke="#FFFFFF" stroke-width="2"/><path d="M3.5 12h17M12 3.5a12.5 12.5 0 0 1 0 17M12 3.5a12.5 12.5 0 0 0 0 17" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>',
  },
  {
    name: 'email',
    label: 'Email',
    width: 90,
    palette: PALETTE.graphite,
    sheenDelay: '2.4s',
    iconSvg:
      '<rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="none" stroke="#FFFFFF" stroke-width="2"/><path d="M3.5 6.8L12 13l8.5-6.2" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
];

const PILLS = [
  {
    name: 'ts',
    label: 'TypeScript',
    width: 124,
    palette: PALETTE.cobalt,
    spinDuration: '11s',
    spinDelay: '-0.8s',
    iconSvg:
      '<path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6z" fill="#FFFFFF"/>',
  },
  {
    name: 'astro',
    label: 'Astro',
    width: 92,
    palette: PALETTE.terracotta,
    spinDuration: '10.5s',
    spinDelay: '-2.9s',
    iconSvg:
      '<path d="M12 3l6.5 16-6.5-3.2L5.5 19 12 3z" fill="#FFFFFF"/>',
  },
  {
    name: 'nextjs',
    label: 'Next.js',
    width: 102,
    palette: PALETTE.graphite,
    spinDuration: '12s',
    spinDelay: '-5.1s',
    iconSvg:
      '<path d="M6.5 18V6h2l7.5 10V6h1.5v12h-2L8 8v10z" fill="#FFFFFF"/>',
  },
  {
    name: 'cloudflare',
    label: 'Cloudflare',
    width: 122,
    palette: PALETTE.terracotta,
    spinDuration: '11.5s',
    spinDelay: '-7.4s',
    iconSvg:
      '<path d="M7 17h10.5a3.5 3.5 0 0 0 .5-6.95A5.5 5.5 0 0 0 7.2 8.9 3.8 3.8 0 0 0 7 17z" fill="#FFFFFF"/>',
  },
  {
    name: 'networking',
    label: 'Networking',
    width: 128,
    palette: PALETTE.pine,
    spinDuration: '10s',
    spinDelay: '-9.2s',
    iconSvg:
      '<circle cx="12" cy="5.5" r="2.3" fill="#FFFFFF"/><circle cx="6" cy="17.5" r="2.3" fill="#FFFFFF"/><circle cx="18" cy="17.5" r="2.3" fill="#FFFFFF"/><path d="M12 7.8v3.4M12 11.2L6.9 15.6M12 11.2l5.1 4.4" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round"/>',
  },
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Generates a closed, C1-continuous, 12-fold rotationally symmetric scalloped path
 * centered strictly at (cx, cy).
 */
function buildScallopPath(cx, cy, outerR = 13.8, innerR = 11.4, lobes = 12) {
  const samples = lobes * 4;
  const rMid = (outerR + innerR) / 2;
  const rAmp = (outerR - innerR) / 2;
  const pts = [];

  for (let i = 0; i < samples; i += 1) {
    const theta = (i * 2 * Math.PI) / samples;
    const r = rMid + rAmp * Math.cos(lobes * theta);
    pts.push({
      x: cx + r * Math.cos(theta),
      y: cy + r * Math.sin(theta),
    });
  }

  const f = (n) => n.toFixed(2);
  let d = `M ${f(pts[0].x)} ${f(pts[0].y)}`;

  for (let i = 0; i < samples; i += 1) {
    const p0 = pts[(i - 1 + samples) % samples];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % samples];
    const p3 = pts[(i + 2) % samples];

    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${f(c1x)} ${f(c1y)}, ${f(c2x)} ${f(c2y)}, ${f(p2.x)} ${f(p2.y)}`;
  }

  return `${d} Z`;
}

function renderHeroHeader(mode) {
  const t = THEMES[mode];
  const uid = `hero_${mode}`;
  const width = 328;
  const height = 62;
  const cx = 62;
  const cy = 31;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Co-founder at Torko Devs, Web, Cloud &amp; Networking">
  <defs>
    <style>
      @keyframes ${uid}_orbit {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes ${uid}_pulse {
        0%, 100% { opacity: 0.55; }
        50% { opacity: 1; }
      }
      .${uid}_ring {
        transform-box: view-box;
        transform-origin: ${cx}px ${cy}px;
        animation: ${uid}_orbit 14s linear infinite;
      }
      .${uid}_node_pulse {
        animation: ${uid}_pulse 6s ease-in-out infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation: none !important;
          transition: none !important;
        }
      }
    </style>
  </defs>

  <!-- Frameless animated network-lattice emblem -->
  <g class="${uid}_ring">
    <circle cx="${cx}" cy="${cy}" r="16.5" fill="none" stroke="${t.heroRing}" stroke-width="1.2" stroke-dasharray="14 8 6 8" stroke-linecap="round"/>
  </g>
  <g stroke="${t.heroEdge}" stroke-width="1.4" stroke-linecap="round">
    <line x1="${cx}" y1="${cy - 10}" x2="${cx - 9.5}" y2="${cy + 7}"/>
    <line x1="${cx}" y1="${cy - 10}" x2="${cx + 9.5}" y2="${cy + 7}"/>
    <line x1="${cx - 9.5}" y1="${cy + 7}" x2="${cx + 9.5}" y2="${cy + 7}"/>
  </g>
  <circle cx="${cx - 9.5}" cy="${cy + 7}" r="3.1" fill="${PALETTE.cobalt.from}"/>
  <circle cx="${cx + 9.5}" cy="${cy + 7}" r="3.1" fill="${PALETTE.pine.from}"/>
  <circle class="${uid}_node_pulse" cx="${cx}" cy="${cy - 10}" r="3.6" fill="${PALETTE.terracotta.from}"/>

  <!-- Legible typographic lockup -->
  <text x="90" y="26" font-family="${FONT_STACK}" font-size="15.5" font-weight="600" letter-spacing="-0.2" fill="${t.textPrimary}">Co-founder at <tspan fill="${t.textAccent}">Torko Devs</tspan></text>
  <text x="90" y="47" font-family="${FONT_STACK}" font-size="14" font-weight="500" letter-spacing="-0.1" fill="${t.textSecondary}">Web, Cloud &amp; Networking</text>
</svg>
`;
}

function renderBadge(badge, mode) {
  const t = THEMES[mode];
  const uid = `bd_${badge.name}_${mode}`;
  const pad = 3;
  const innerH = 38;
  const totalW = badge.width + pad * 2;
  const totalH = innerH + pad * 2;
  const rx = 12;
  const chipX = pad + 7;
  const chipY = pad + 7;
  const travelEnd = badge.width + 80;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}" role="img" aria-label="${escapeXml(badge.label)}">
  <defs>
    <style>
      @keyframes ${uid}_sheen {
        0% { transform: translateX(-60px); }
        22%, 100% { transform: translateX(${travelEnd}px); }
      }
      .${uid}_sweep {
        transform: translateX(-60px);
        animation: ${uid}_sheen 9s ease-in-out infinite;
        animation-delay: ${badge.sheenDelay};
      }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation: none !important;
          transition: none !important;
        }
        .${uid}_sweep {
          opacity: 0;
        }
      }
    </style>

    <clipPath id="${uid}_clip">
      <rect x="${pad}" y="${pad}" width="${badge.width}" height="${innerH}" rx="${rx}"/>
    </clipPath>

    <linearGradient id="${uid}_bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.cardBgTop}"/>
      <stop offset="100%" stop-color="${t.cardBgBottom}"/>
    </linearGradient>

    <linearGradient id="${uid}_border" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.cardBorderColor}" stop-opacity="${t.cardBorderStartOp}"/>
      <stop offset="50%" stop-color="${badge.palette.mid}" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="${t.cardBorderColor}" stop-opacity="${t.cardBorderEndOp}"/>
    </linearGradient>

    <linearGradient id="${uid}_chip" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${badge.palette.from}"/>
      <stop offset="100%" stop-color="${badge.palette.to}"/>
    </linearGradient>

    <radialGradient id="${uid}_orb" cx="20%" cy="50%" r="55%">
      <stop offset="0%" stop-color="${badge.palette.mid}" stop-opacity="${t.orbOpacity}"/>
      <stop offset="100%" stop-color="${badge.palette.mid}" stop-opacity="0"/>
    </radialGradient>

    <linearGradient id="${uid}_sheenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="${t.sheenOpacity}"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>

    <linearGradient id="${uid}_rim" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="20%" stop-color="#FFFFFF" stop-opacity="${t.rimOpacity}"/>
      <stop offset="80%" stop-color="#FFFFFF" stop-opacity="${t.rimOpacity}"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>

    <filter id="${uid}_shadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="1" stdDeviation="1.2" flood-color="#000000" flood-opacity="${t.shadowOpacity}"/>
    </filter>
  </defs>

  <g filter="url(#${uid}_shadow)">
    <rect x="${pad}" y="${pad}" width="${badge.width}" height="${innerH}" rx="${rx}" fill="url(#${uid}_bg)"/>
  </g>

  <g clip-path="url(#${uid}_clip)">
    <circle cx="${pad + 22}" cy="${pad + 19}" r="32" fill="url(#${uid}_orb)"/>
    <g class="${uid}_sweep">
      <polygon points="0,0 38,0 22,${totalH} -16,${totalH}" fill="url(#${uid}_sheenGrad)"/>
    </g>
  </g>

  <rect x="${pad + 0.6}" y="${pad + 0.6}" width="${badge.width - 1.2}" height="${innerH - 1.2}" rx="${rx - 0.6}" fill="none" stroke="url(#${uid}_border)" stroke-width="1.2"/>
  <path d="M ${pad + rx} ${pad + 1.2} H ${pad + badge.width - rx}" stroke="url(#${uid}_rim)" stroke-width="0.9" stroke-linecap="round"/>

  <rect x="${chipX}" y="${chipY}" width="24" height="24" rx="7" fill="url(#${uid}_chip)"/>
  <rect x="${chipX + 0.4}" y="${chipY + 0.4}" width="23.2" height="23.2" rx="6.6" fill="none" stroke="${t.chipStroke}" stroke-width="0.7"/>
  <g transform="translate(${chipX + 4}, ${chipY + 4}) scale(0.6667)">
    ${badge.iconSvg}
  </g>

  <text x="${pad + 39}" y="${pad + 23.5}" font-family="${FONT_STACK}" font-size="13" font-weight="600" letter-spacing="-0.15" fill="${t.textPrimary}">${escapeXml(badge.label)}</text>
</svg>
`;
}

function renderPill(pill, mode) {
  const t = THEMES[mode];
  const uid = `pl_${pill.name}_${mode}`;
  const pad = 3;
  const innerH = 42;
  const totalW = pill.width + pad * 2;
  const totalH = innerH + pad * 2;
  const rx = 21;
  const cx = pad + 21;
  const cy = pad + 21;
  const scallopPath = buildScallopPath(cx, cy, 13.8, 11.4, 12);
  const iconSize = 15;
  const iconScale = (iconSize / 24).toFixed(4);
  const iconTx = (cx - iconSize / 2).toFixed(2);
  const iconTy = (cy - iconSize / 2).toFixed(2);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}" role="img" aria-label="${escapeXml(pill.label)}">
  <defs>
    <style>
      @keyframes ${uid}_spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .${uid}_medallion {
        transform-box: view-box;
        transform-origin: ${cx}px ${cy}px;
        animation: ${uid}_spin ${pill.spinDuration} linear infinite;
        animation-delay: ${pill.spinDelay};
      }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation: none !important;
          transition: none !important;
        }
      }
    </style>

    <clipPath id="${uid}_clip">
      <rect x="${pad}" y="${pad}" width="${pill.width}" height="${innerH}" rx="${rx}"/>
    </clipPath>

    <linearGradient id="${uid}_bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.cardBgTop}"/>
      <stop offset="100%" stop-color="${t.cardBgBottom}"/>
    </linearGradient>

    <linearGradient id="${uid}_med" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${pill.palette.from}"/>
      <stop offset="100%" stop-color="${pill.palette.to}"/>
    </linearGradient>

    <radialGradient id="${uid}_orb" cx="16%" cy="50%" r="55%">
      <stop offset="0%" stop-color="${pill.palette.mid}" stop-opacity="${t.orbOpacity}"/>
      <stop offset="100%" stop-color="${pill.palette.mid}" stop-opacity="0"/>
    </radialGradient>

    <linearGradient id="${uid}_rim" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="22%" stop-color="#FFFFFF" stop-opacity="${t.rimOpacity}"/>
      <stop offset="78%" stop-color="#FFFFFF" stop-opacity="${t.rimOpacity}"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>

    <filter id="${uid}_shadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="1" stdDeviation="1.1" flood-color="#000000" flood-opacity="${t.shadowOpacity}"/>
    </filter>
  </defs>

  <g filter="url(#${uid}_shadow)">
    <rect x="${pad}" y="${pad}" width="${pill.width}" height="${innerH}" rx="${rx}" fill="url(#${uid}_bg)"/>
  </g>

  <g clip-path="url(#${uid}_clip)">
    <circle cx="${cx}" cy="${cy}" r="30" fill="url(#${uid}_orb)"/>
  </g>

  <rect x="${pad + 0.6}" y="${pad + 0.6}" width="${pill.width - 1.2}" height="${innerH - 1.2}" rx="${rx - 0.6}" fill="none" stroke="${t.pillBorder}" stroke-width="1.1"/>
  <path d="M ${pad + rx} ${pad + 1.2} H ${pad + pill.width - rx}" stroke="url(#${uid}_rim)" stroke-width="0.9" stroke-linecap="round"/>

  <g class="${uid}_medallion">
    <path d="${scallopPath}" fill="url(#${uid}_med)" stroke="${t.scallopStroke}" stroke-width="0.9"/>
  </g>

  <g transform="translate(${iconTx}, ${iconTy}) scale(${iconScale})">
    ${pill.iconSvg}
  </g>

  <text x="${pad + 41}" y="${pad + 25.5}" font-family="${FONT_STACK}" font-size="13" font-weight="600" letter-spacing="-0.1" fill="${t.textPrimary}">${escapeXml(pill.label)}</text>
</svg>
`;
}

function assertCleanSvg(filename, content) {
  const withoutXmlns = content.replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, '');
  const forbiddenPatterns = [
    { name: 'em dash (U+2014)', re: /\u2014/ },
    { name: 'SMIL animate', re: /<animate/i },
    { name: 'script tag', re: /<script/i },
    { name: 'inline event handler', re: /\son[a-z]+\s*=/i },
    { name: 'foreignObject', re: /<foreignObject/i },
    { name: 'remote URL', re: /https?:\/\//i },
  ];

  for (const check of forbiddenPatterns) {
    if (check.re.test(withoutXmlns)) {
      throw new Error(`Sanitization check failed (${check.name}) in ${filename}`);
    }
  }
  if (!content.includes('prefers-reduced-motion: reduce')) {
    throw new Error(`Missing prefers-reduced-motion rule in ${filename}`);
  }
}

function main() {
  fs.mkdirSync(DARK_DIR, { recursive: true });
  fs.mkdirSync(LIGHT_DIR, { recursive: true });

  let count = 0;

  for (const mode of ['dark', 'light']) {
    const outDir = mode === 'dark' ? DARK_DIR : LIGHT_DIR;

    const heroFile = path.join(outDir, 'hero-header.svg');
    const heroSvg = renderHeroHeader(mode);
    assertCleanSvg(heroFile, heroSvg);
    fs.writeFileSync(heroFile, heroSvg, 'utf8');
    count += 1;

    for (const badge of BADGES) {
      const file = path.join(outDir, `badge-${badge.name}.svg`);
      const svg = renderBadge(badge, mode);
      assertCleanSvg(file, svg);
      fs.writeFileSync(file, svg, 'utf8');
      count += 1;
    }

    for (const pill of PILLS) {
      const file = path.join(outDir, `pill-${pill.name}.svg`);
      const svg = renderPill(pill, mode);
      assertCleanSvg(file, svg);
      fs.writeFileSync(file, svg, 'utf8');
      count += 1;
    }
  }

  console.log(`Generated ${count} validated SVGs in assets/dark and assets/light.`);
}

main();

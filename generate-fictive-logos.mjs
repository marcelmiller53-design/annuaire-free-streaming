import { writeFileSync, existsSync, mkdirSync } from 'fs';

const brandsDir = 'public/images/brands';
if (!existsSync(brandsDir)) mkdirSync(brandsDir, { recursive: true });

// 12 services avec logo fictif basé sur leur nom
const services = [
  { slug: 'xumo-play', name: 'Xumo Play', initial: 'X', color: '#7c3aed', icon: 'play' },
  { slug: 'sling-freestream', name: 'Sling Freestream', initial: 'S', color: '#be123c', icon: 'sling' },
  { slug: 'fandango-at-home-free', name: 'Fandango at Home Free', initial: 'F', color: '#15803d', icon: 'ticket-home' },
  { slug: 'the-cw', name: 'The CW', initial: 'C', color: '#a16207', icon: 'broadcast' },
  { slug: 'kino-cult', name: 'Kino Cult', initial: 'K', color: '#a16207', icon: 'film-cult' },
  { slug: 'zeam', name: 'Zeam', initial: 'Z', color: '#0b7285', icon: 'stream' },
  { slug: 'tastemade', name: 'Tastemade', initial: 'T', color: '#1d4ed8', icon: 'chef' },
  { slug: 'alter', name: 'Alter', initial: 'A', color: '#b45309', icon: 'morph' },
  { slug: 'glewedtv', name: 'GlewedTV', initial: 'G', color: '#9d174d', icon: 'tv-glue' },
  { slug: 'my5', name: 'My5', initial: 'M', color: '#e85d04', icon: 'five' },
  { slug: '10', name: '10', initial: '1', color: '#1d4ed8', icon: 'ten' },
  { slug: '7plus', name: '7plus', initial: '7', color: '#7c3aed', icon: 'plus' },
];

function iconPath(icon) {
  const cx = 100, cy = 100;
  switch (icon) {
    case 'play': // triangle play inside circle
      return `<path d="M${cx-22} ${cy-18} L${cx+18} ${cy} L${cx-22} ${cy+18} Z" fill="white"/>`;
    case 'sling': // Y shape sling
      return `<path d="M${cx-20} ${cy-15} L${cx} ${cy+15} L${cx+20} ${cy-15}" stroke="white" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="${cx}" cy="${cy-8}" r="6" fill="white"/>`;
    case 'ticket-home': // ticket + home roof
      return `<rect x="${cx-16}" y="${cy-14}" width="32" height="28" rx="4" fill="none" stroke="white" stroke-width="5"/><path d="M${cx-14} ${cy-10} L${cx} ${cy-18} L${cx+14} ${cy-10}" stroke="white" stroke-width="5" fill="none"/>`;
    case 'broadcast': // tower with signal waves
      return `<rect x="${cx-4}" y="${cy-22}" width="8" height="14" fill="white"/><path d="M${cx-18} ${cy-8} Q${cx} ${cy-16} ${cx+18} ${cy-8}" stroke="white" stroke-width="4" fill="none"/><path d="M${cx-10} ${cy-2} Q${cx} ${cy-6} ${cx+10} ${cy-2}" stroke="white" stroke-width="3" fill="none"/>`;
    case 'film-cult': // film reel + mask eyes
      return `<circle cx="${cx}" cy="${cy}" r="18" fill="none" stroke="white" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="6" fill="white"/><circle cx="${cx-14}" cy="${cy-6}" r="4" fill="white"/><circle cx="${cx+14}" cy="${cy-6}" r="4" fill="white"/>`;
    case 'stream': // three wave lines
      return `<path d="M${cx-24} ${cy} Q${cx-12} ${cy-10} ${cx} ${cy} Q${cx+12} ${cy+10} ${cx+24} ${cy}" stroke="white" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${cx-24} ${cy+10} Q${cx-12} ${cy} ${cx} ${cy+10} Q${cx+12} ${cy+20} ${cx+24} ${cy+10}" stroke="white" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>`;
    case 'chef': // chef hat + spoon
      return `<path d="M${cx-14} ${cy+4} L${cx} ${cy-16} L${cx+14} ${cy+4}" fill="white"/><path d="M${cx+6} ${cy+4} L${cx+16} ${cy-6}" stroke="white" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${cx+18}" cy="${cy-8}" r="4" fill="white"/>`;
    case 'morph': // butterfly / transformation
      return `<path d="M${cx-16} ${cy-8} Q${cx-8} ${cy-16} ${cx} ${cy} Q${cx+8} ${cy-16} ${cx+16} ${cy-8}" stroke="white" stroke-width="6" fill="none"/><path d="M${cx-16} ${cy+8} Q${cx-8} ${cy+16} ${cx} ${cy} Q${cx+8} ${cy+16} ${cx+16} ${cy+8}" stroke="white" stroke-width="6" fill="none"/><circle cx="${cx}" cy="${cy}" r="4" fill="white"/>`;
    case 'tv-glue': // TV screen with glue drop
      return `<rect x="${cx-16}" y="${cy-14}" width="32" height="24" rx="4" fill="none" stroke="white" stroke-width="5"/><rect x="${cx-6}" y="${cy+6}" width="12" height="10" fill="white"/><path d="M${cx} ${cy+16} Q${cx+4} ${cy+10} ${cx} ${cy+6}" stroke="white" stroke-width="4" fill="none"/>`;
    case 'five': // five dots in quincunx
      return `<circle cx="${cx-14}" cy="${cy-10}" r="5" fill="white"/><circle cx="${cx+14}" cy="${cy-10}" r="5" fill="white"/><circle cx="${cx}" cy="${cy}" r="5" fill="white"/><circle cx="${cx-14}" cy="${cy+10}" r="5" fill="white"/><circle cx="${cx+14}" cy="${cy+10}" r="5" fill="white"/>`;
    case 'ten': // binary 1 and 0
      return `<rect x="${cx-10}" y="${cy-14}" width="6" height="28" fill="white"/><rect x="${cx+4}" y="${cy-14}" width="14" height="6" fill="white"/><rect x="${cx+4}" y="${cy+8}" width="14" height="6" fill="white"/><rect x="${cx+16}" y="${cy-14}" width="6" height="28" fill="white"/>`;
    case 'plus': // 7 + plus sign
      return `<path d="M${cx-14} ${cy-14} L${cx+10} ${cy-14} L${cx-2} ${cy+14}" stroke="white" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M${cx} ${cy+4} V${cy+16} M${cx-6} ${cy+10} H${cx+6}" stroke="white" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    default: return `<text x="${cx}" y="${cy+8}" font-family="Arial" font-size="40" font-weight="bold" fill="white" text-anchor="middle">${services.find(s=>s.icon===icon)?.initial||'?'}</text>`;
  }
}

function makeSvg(svc) {
  const { name, initial, color, icon } = svc;
  const cx = 200, cy = 200;
  // Determine text color (white or black) based on background brightness
  const rgb = color.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  const brightness = (parseInt(rgb[1],16)*299 + parseInt(rgb[2],16)*587 + parseInt(rgb[3],16)*114) / 1000;
  const textColor = brightness > 150 ? '#111827' : '#ffffff';

  return `<svg width="${cx}" height="${cy}" viewBox="0 0 ${cx} ${cy}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad-${svc.slug}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${shade(color, -20)};stop-opacity:1" />
    </linearGradient>
    <filter id="shadow-${svc.slug}" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-opacity="0.35"/>
    </filter>
  </defs>
  <!-- Background rounded square -->
  <rect width="${cx}" height="${cy}" rx="32" fill="url(#grad-${svc.slug})" filter="url(#shadow-${svc.slug})"/>
  <!-- Initial letter -->
  <text x="${cx/2}" y="${cy/2 + 10}" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="900" fill="${textColor}" text-anchor="middle" dominant-baseline="middle">${initial}</text>
  <!-- Symbolic icon -->
  <g transform="translate(0, 22)">${iconPath(icon)}</g>
  <!-- Service name -->
  <text x="${cx/2}" y="${cy - 14}" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" fill="${textColor}" text-anchor="middle" opacity="0.95">${name}</text>
</svg>`;
}

function shade(color, percent) {
  const rgb = color.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  const p = percent / 100;
  const r = Math.round(Math.min(255, Math.max(0, parseInt(rgb[1],16)*(1+p))));
  const g = Math.round(Math.min(255, Math.max(0, parseInt(rgb[2],16)*(1+p))));
  const b = Math.round(Math.min(255, Math.max(0, parseInt(rgb[3],16)*(1+p))));
  const toHex = n => n.toString(16).padStart(2,'0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

let total = 0;
for (const svc of services) {
  const svg = makeSvg(svc);
  const path = `${brandsDir}/${svc.slug}.svg`;
  writeFileSync(path, svg);
  total++;
  console.log(`✓ ${svc.slug}.svg (${svg.length} bytes)`);
}

console.log(`\nGénéré ${total} logos fictifs dans ${brandsDir}/`);
console.log('\nIMPORTANT : Mettez à jour les références de logo dans src/data/services-extra.ts :');
console.log('- xumo-play: .jpg → .svg');
console.log('- sling-freestream: .png → .svg');
console.log('- fandango-at-home-free: .png → .svg');
console.log('- the-cw: .png → .svg');
console.log('- kino-cult: .png → .svg');
console.log('- zeam: .jpg → .svg');
console.log('- tastemade: .svg (remplacer)');
console.log('- alter: .jpg → .svg');
console.log('- glewedtv: .svg (remplacer)');
console.log('- my5: .png → .svg');
console.log('- 10: .png → .svg');
console.log('- 7plus: .png → .svg');

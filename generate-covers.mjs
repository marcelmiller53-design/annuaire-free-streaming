// Génère src/data/cardCovers.ts : assignation aléatoire (graine fixe) des images
// de public/images/zapis-imgi aux cartes des services, en commençant par
// youtube-free-movies. Le pool est mélangé puis cyclé : chaque image est utilisée.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const slugsCore = [...readFileSync('src/data/services.ts', 'utf8').matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
const slugsExtra = [...readFileSync('src/data/services-extra.ts', 'utf8').matchAll(/"slug":\s*"([^"]+)"/g)].map((m) => m[1]);
const allSlugs = [...slugsCore, ...slugsExtra];

const first = 'youtube-free-movies';
const order = [first, ...allSlugs.filter((s) => s !== first)];

const files = readdirSync('public/images/zapis-imgi')
  .filter((f) => /\.(webp|jpg|jpeg|png|avif)$/i.test(f))
  .sort();

// RNG seedé (mulberry32) : aléatoire mais reproductible à chaque build.
// Change cette graine pour refaire l'attribution aléatoire.
let state = 20261221;
function rand() {
  state |= 0; state = (state + 0x6d2b79f5) | 0;
  let t = Math.imul(state ^ (state >>> 15), 1 | state);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
function shuffled(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let pool = shuffled(files);
const map = new Map();
order.forEach((slug, i) => {
  if (i > 0 && i % pool.length === 0) pool = shuffled(files);
  map.set(slug, `/images/zapis-imgi/${pool[i % pool.length]}`);
});

const lines = [...map.entries()].map(([slug, src]) => `  '${slug}': '${src}',`);
const out = `// Couvertures aléatoires des cartes services, tirées de public/images/zapis-imgi.
// Généré par generate-covers.mjs (graine fixe) : youtube-free-movies en premier,
// puis les autres services dans l'ordre des données. Chaque image est utilisée.
export const cardCovers: Record<string, string> = {
${lines.join('\n')}
};
`;
writeFileSync('src/data/cardCovers.ts', out);
console.log(`Services: ${order.length}, images: ${files.length}`);
console.log(`youtube-free-movies -> ${map.get(first)}`);
console.log(`tubi -> ${map.get('tubi')}`);

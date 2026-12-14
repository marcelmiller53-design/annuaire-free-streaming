import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'fs';

const brandsDir = 'public/images/brands';
if (!existsSync(brandsDir)) mkdirSync(brandsDir, { recursive: true });

// Read logo references from data files to know which extensions are needed
const src1 = readFileSync('src/data/services.ts', 'utf8');
const src2 = readFileSync('src/data/services-extra.ts', 'utf8');
const all = src1 + src2;

const logoMatches = all.match(/"logo":\s*"([^"]+)"/g);
const needed = {};
logoMatches.forEach(l => {
  const m = l.match(/"logo":\s*"\/images\/brands\/([^\/]+)\.([a-z]+)"/);
  if (m) {
    const slug = m[1];
    const ext = m[2];
    if (!needed[slug]) needed[slug] = new Set();
    needed[slug].add(ext);
  }
});

const services = [
  { slug: 'tubi', name: 'Tubi', initial: 'T', color: '#e85d04' },
  { slug: 'the-roku-channel', name: 'The Roku Channel', initial: 'R', color: '#0b7285' },
  { slug: 'internet-archive', name: 'Internet Archive', initial: 'A', color: '#1864ab' },
  { slug: 'youtube-free-movies', name: 'YouTube Free Movies', initial: 'Y', color: '#c92a2a' },
  { slug: 'pluto-tv', name: 'Pluto TV', initial: 'P', color: '#0ca678' },
  { slug: 'plex', name: 'Plex', initial: 'P', color: '#212529' },
  { slug: 'popcornflix', name: 'Popcornflix', initial: 'P', color: '#0b7285' },
  { slug: 'fawesome', name: 'Fawesome', initial: 'F', color: '#1d4ed8' },
  { slug: 'xumo-play', name: 'Xumo Play', initial: 'X', color: '#7c3aed' },
  { slug: 'sling-freestream', name: 'Sling Freestream', initial: 'S', color: '#be123c' },
  { slug: 'samsung-tv-plus', name: 'Samsung TV Plus', initial: 'S', color: '#047857' },
  { slug: 'lg-channels', name: 'LG Channels', initial: 'L', color: '#b45309' },
  { slug: 'vizio-watchfree-plus', name: 'Vizio WatchFree+', initial: 'V', color: '#0f766e' },
  { slug: 'tcl-tv-plus', name: 'TCL tv+', initial: 'T', color: '#4338ca' },
  { slug: 'google-tv-freeplay', name: 'Google TV Freeplay', initial: 'G', color: '#9d174d' },
  { slug: 'fandango-at-home-free', name: 'Fandango at Home Free', initial: 'F', color: '#15803d' },
  { slug: 'the-cw', name: 'The CW', initial: 'C', color: '#a16207' },
  { slug: 'stirr', name: 'Stirr', initial: 'S', color: '#e85d04' },
  { slug: 'freecast', name: 'FreeCast', initial: 'F', color: '#0b7285' },
  { slug: 'distrotv', name: 'DistroTV', initial: 'D', color: '#1d4ed8' },
  { slug: 'mometu', name: 'Mometu', initial: 'M', color: '#7c3aed' },
  { slug: 'cineverse', name: 'Cineverse', initial: 'C', color: '#be123c' },
  { slug: 'shout-factory-tv', name: 'Shout! Factory TV', initial: 'S', color: '#047857' },
  { slug: 'filmrise', name: 'FilmRise', initial: 'F', color: '#b45309' },
  { slug: 'asiancrush', name: 'AsianCrush', initial: 'A', color: '#0f766e' },
  { slug: 'midnight-pulp', name: 'Midnight Pulp', initial: 'M', color: '#4338ca' },
  { slug: 'retrocrush', name: 'RetroCrush', initial: 'R', color: '#9d174d' },
  { slug: 'dove-channel', name: 'Dove Channel', initial: 'D', color: '#15803d' },
  { slug: 'kino-cult', name: 'Kino Cult', initial: 'K', color: '#a16207' },
  { slug: 'documentary-plus', name: 'Documentary+', initial: 'D', color: '#e85d04' },
  { slug: 'kartoon-channel', name: 'Kartoon Channel', initial: 'K', color: '#0b7285' },
  { slug: 'happykids', name: 'HappyKids', initial: 'H', color: '#1d4ed8' },
  { slug: 'kidoodle-tv', name: 'Kidoodle.TV', initial: 'K', color: '#7c3aed' },
  { slug: 'toon-goggles', name: 'Toon Goggles', initial: 'T', color: '#be123c' },
  { slug: 'sensical', name: 'Sensical', initial: 'S', color: '#047857' },
  { slug: 'bounce', name: 'Bounce', initial: 'B', color: '#b45309' },
  { slug: 'grit', name: 'Grit', initial: 'G', color: '#0f766e' },
  { slug: 'laff', name: 'Laff', initial: 'L', color: '#4338ca' },
  { slug: 'ion-plus', name: 'ION Plus', initial: 'I', color: '#9d174d' },
  { slug: 'nosey', name: 'Nosey', initial: 'N', color: '#15803d' },
  { slug: 'very-local', name: 'Very Local', initial: 'V', color: '#a16207' },
  { slug: 'haystack-news', name: 'Haystack News', initial: 'H', color: '#e85d04' },
  { slug: 'zeam', name: 'Zeam', initial: 'Z', color: '#0b7285' },
  { slug: 'tastemade', name: 'Tastemade', initial: 'T', color: '#1d4ed8' },
  { slug: 'outside-tv', name: 'Outside TV', initial: 'O', color: '#7c3aed' },
  { slug: 'vix', name: 'ViX', initial: 'V', color: '#be123c' },
  { slug: 'canela-tv', name: 'Canela.TV', initial: 'C', color: '#047857' },
  { slug: 'public-domain-movies', name: 'Public Domain Movies', initial: 'P', color: '#b45309' },
  { slug: 'pbs', name: 'PBS', initial: 'P', color: '#0f766e' },
  { slug: 'pbs-kids', name: 'PBS Kids', initial: 'P', color: '#4338ca' },
  { slug: 'nasa-plus', name: 'NASA+', initial: 'N', color: '#9d174d' },
  { slug: 'kanopy', name: 'Kanopy', initial: 'K', color: '#15803d' },
  { slug: 'hoopla', name: 'Hoopla', initial: 'H', color: '#a16207' },
  { slug: 'libby', name: 'Libby', initial: 'L', color: '#e85d04' },
  { slug: 'beamafilm', name: 'Beamafilm', initial: 'B', color: '#0b7285' },
  { slug: 'filmfriend', name: 'Filmfriend', initial: 'F', color: '#1d4ed8' },
  { slug: 'filmzie', name: 'Filmzie', initial: 'F', color: '#7c3aed' },
  { slug: 'revry', name: 'Revry', initial: 'R', color: '#be123c' },
  { slug: 'dust', name: 'Dust', initial: 'D', color: '#047857' },
  { slug: 'alter', name: 'Alter', initial: 'A', color: '#b45309' },
  { slug: 'short-of-the-week', name: 'Short of the Week', initial: 'S', color: '#0f766e' },
  { slug: 'open-culture', name: 'Open Culture', initial: 'O', color: '#4338ca' },
  { slug: 'glewedtv', name: 'GlewedTV', initial: 'G', color: '#9d174d' },
  { slug: 'viki', name: 'Viki', initial: 'V', color: '#15803d' },
  { slug: 'iqiyi', name: 'iQIYI', initial: 'I', color: '#a16207' },
  { slug: 'wetv', name: 'WeTV', initial: 'W', color: '#e85d04' },
  { slug: 'ondemandkorea', name: 'OnDemandKorea', initial: 'O', color: '#0b7285' },
  { slug: 'mx-player', name: 'MX Player', initial: 'M', color: '#1d4ed8' },
  { slug: 'jiocinema', name: 'JioCinema', initial: 'J', color: '#7c3aed' },
  { slug: 'sonyliv', name: 'SonyLIV', initial: 'S', color: '#be123c' },
  { slug: 'zee5', name: 'ZEE5', initial: 'Z', color: '#047857' },
  { slug: 'globoplay', name: 'Globoplay', initial: 'G', color: '#b45309' },
  { slug: 'puhutv', name: 'Puhutv', initial: 'P', color: '#0f766e' },
  { slug: 'shahid', name: 'Shahid', initial: 'S', color: '#4338ca' },
  { slug: 'tver', name: 'TVer', initial: 'T', color: '#9d174d' },
  { slug: 'abema', name: 'Abema', initial: 'A', color: '#15803d' },
  { slug: 'arte', name: 'ARTE', initial: 'A', color: '#a16207' },
  { slug: 'france-tv', name: 'France.tv', initial: 'F', color: '#e85d04' },
  { slug: 'tf1-plus', name: 'TF1+', initial: 'T', color: '#0b7285' },
  { slug: 'm6-plus', name: 'M6+', initial: 'M', color: '#1d4ed8' },
  { slug: 'zdf', name: 'ZDF', initial: 'Z', color: '#7c3aed' },
  { slug: 'ard-mediathek', name: 'ARD Mediathek', initial: 'A', color: '#be123c' },
  { slug: 'raiplay', name: 'RaiPlay', initial: 'R', color: '#047857' },
  { slug: 'mediaset-infinity', name: 'Mediaset Infinity', initial: 'M', color: '#b45309' },
  { slug: 'la7play', name: 'La7Play', initial: 'L', color: '#0f766e' },
  { slug: 'rtve-play', name: 'RTVE Play', initial: 'R', color: '#4338ca' },
  { slug: 'atresplayer', name: 'Atresplayer', initial: 'A', color: '#9d174d' },
  { slug: 'mediaset-infinity-espana', name: 'Mediaset Infinity España', initial: 'M', color: '#15803d' },
  { slug: 'npo-start', name: 'NPO Start', initial: 'N', color: '#a16207' },
  { slug: 'vrt-max', name: 'VRT MAX', initial: 'V', color: '#e85d04' },
  { slug: 'rtbf-auvio', name: 'RTBF Auvio', initial: 'R', color: '#0b7285' },
  { slug: 'rtp-play', name: 'RTP Play', initial: 'R', color: '#1d4ed8' },
  { slug: 'play-srf', name: 'Play SRF', initial: 'P', color: '#7c3aed' },
  { slug: 'orf-on', name: 'ORF ON', initial: 'O', color: '#be123c' },
  { slug: 'svt-play', name: 'SVT Play', initial: 'S', color: '#047857' },
  { slug: 'nrk-tv', name: 'NRK TV', initial: 'N', color: '#b45309' },
  { slug: 'drtv', name: 'DRTV', initial: 'D', color: '#0f766e' },
  { slug: 'yle-areena', name: 'Yle Areena', initial: 'Y', color: '#4338ca' },
  { slug: 'bbc-iplayer', name: 'BBC iPlayer', initial: 'B', color: '#9d174d' },
  { slug: 'itvx', name: 'ITVX', initial: 'I', color: '#15803d' },
  { slug: 'channel-4', name: 'Channel 4', initial: 'C', color: '#a16207' },
  { slug: 'my5', name: 'My5', initial: 'M', color: '#e85d04' },
  { slug: 'u', name: 'U', initial: 'U', color: '#0b7285' },
  { slug: 'rte-player', name: 'RTÉ Player', initial: 'R', color: '#1d4ed8' },
  { slug: 'virgin-media-play', name: 'Virgin Media Play', initial: 'V', color: '#7c3aed' },
  { slug: 'tvp-vod', name: 'TVP VOD', initial: 'T', color: '#be123c' },
  { slug: 'player', name: 'Player', initial: 'P', color: '#047857' },
  { slug: 'polsat-box-go', name: 'Polsat Box Go', initial: 'P', color: '#b45309' },
  { slug: 'ivysilani', name: 'iVysilani', initial: 'I', color: '#0f766e' },
  { slug: 'netzkino', name: 'Netzkino', initial: 'N', color: '#4338ca' },
  { slug: 'rakuten-tv', name: 'Rakuten TV', initial: 'R', color: '#9d174d' },
  { slug: 'cbc-gem', name: 'CBC Gem', initial: 'C', color: '#15803d' },
  { slug: 'abc-iview', name: 'ABC iview', initial: 'A', color: '#a16207' },
  { slug: 'sbs-on-demand', name: 'SBS On Demand', initial: 'S', color: '#e85d04' },
  { slug: '9now', name: '9Now', initial: '9', color: '#0b7285' },
  { slug: '10', name: '10', initial: '1', color: '#1d4ed8' },
  { slug: '7plus', name: '7plus', initial: '7', color: '#7c3aed' },
];

function makeSvg(initial, color, name) {
  const textColor = '#ffffff';
  const fontSize = 60;
  const width = 200;
  const height = 200;
  const cx = width / 2;
  const cy = height / 2;
  const bg = `<circle cx="${cx}" cy="${cy}" r="85" fill="${color}" />`;
  const text = `<text x="${cx}" y="${cy + fontSize / 3}" font-family="Arial, Helvetica, sans-serif" font-size="${fontSize}" font-weight="bold" fill="${textColor}" text-anchor="middle" dominant-baseline="middle">${initial}</text>`;
  const label = `<text x="${cx}" y="${height - 20}" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="600" fill="${color}" text-anchor="middle">${name}</text>`;
  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">${bg}${text}${label}</svg>`;
}

let total = 0;
for (const svc of services) {
  const exts = needed[svc.slug] || new Set(['svg']);
  const svg = makeSvg(svc.initial, svc.color, svc.name);
  for (const ext of exts) {
    writeFileSync(`${brandsDir}/${svc.slug}.${ext}`, svg);
    total++;
  }
}

console.log(`Généré ${total} fichiers logo pour ${services.length} services dans ${brandsDir}/`);
const missing = services.filter(s => !needed[s.slug]);
if (missing.length > 0) {
  console.log('Services sans référence de logo:', missing.map(s => s.slug));
}

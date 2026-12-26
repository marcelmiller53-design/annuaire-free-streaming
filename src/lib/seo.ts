// Règles SEO partagées : titres courts, descriptions uniques de 140 à 160 caractères
// et dates ISO pour les données structurées.
import type { Service } from '../data/services';

const MONTHS: Record<string, string> = {
  January: '01', February: '02', March: '03', April: '04', May: '05', June: '06',
  July: '07', August: '08', September: '09', October: '10', November: '11', December: '12',
};

/** "14 December 2026" -> "2026-12-14" (format accepté par schema.org). */
export function isoFromLongDate(value: string): string {
  const match = value.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
  if (!match || !MONTHS[match[2]]) return value;
  return `${match[3]}-${MONTHS[match[2]]}-${match[1].padStart(2, '0')}`;
}

/** "2026-12-26" -> "26 December 2026" (date lisible pour les visiteurs). */
export function formatIsoDate(value: string): string {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return value;
  const month = Object.keys(MONTHS).find((name) => MONTHS[name] === match[2]);
  if (!month) return value;
  return `${Number(match[3])} ${month} ${match[1]}`;
}

/**
 * Titre de fiche : 43 caractères au maximum, pour que le titre final
 * (avec « | Free Streaming » ajouté par le gabarit) tienne dans 60 caractères.
 */
export function serviceTitle(service: Service): string {
  const name = service.name;
  const cat = service.catalogFilter === 'movies' ? 'Free Movies' : 'Free Movies & TV';
  const accessTag =
    service.accessFilter === 'no-account' ? 'No Account'
      : service.accessFilter === 'free-account' ? 'Free Account'
        : service.accessFilter === 'library-card' ? 'Library Card'
          : '';
  const adsTag = service.adsFilter === 'with-ads' ? 'With Ads' : 'No Ads';
  const candidates = [
    accessTag && `${name}: ${cat}, ${accessTag}`,
    `${name}: ${cat}, ${adsTag}`,
    service.adsFilter === 'none-expected' ? `${name}: Free ${cat.replace('Free ', '')}, No Ads` : `${name}: ${cat}`,
    `${name}: Legal Free Streaming`,
    `${name} Free Streaming`,
  ].filter((candidate): candidate is string => Boolean(candidate));
  return candidates.find((candidate) => candidate.length <= 43) ?? `${name} Free Streaming`;
}

const COUNTRY_LABELS: Record<string, string> = {
  'United States': 'the US',
  'United States and Latin America': 'the US and Latin America',
  'United States (also Canada, United Kingdom and Mexico)': 'the US, Canada, UK and Mexico',
  'United States (available worldwide)': 'the US and worldwide',
  'United States, Canada and United Kingdom': 'the US, Canada and UK',
  'United States, Canada, United Kingdom, Australia and New Zealand': 'the US, Canada, UK, Australia and NZ',
  'United States, Canada, Australia and New Zealand': 'the US, Canada, Australia and NZ',
  'Australia and New Zealand': 'Australia and NZ',
  'Many countries': 'many countries',
  'Worldwide': '',
};

const MODEL_SHORT: Record<string, string> = {
  'Ad-supported streaming': 'Ad-supported streaming',
  'Official free movies with ads': 'Official free movies with ads',
  'Ad-supported streaming and FAST channels': 'Ad-supported streaming and FAST channels',
  'Public service or public-domain streaming': 'Public-service and public-domain streaming',
  'Library streaming': 'Library streaming',
};

const MODEL_LEAN: Record<string, string> = {
  'Ad-supported streaming': 'Ad-supported',
  'Official free movies with ads': 'Free movies with ads',
  'Ad-supported streaming and FAST channels': 'Ad-supported streaming and FAST channels',
  'Public service or public-domain streaming': 'Public-service streaming',
  'Library streaming': 'Library streaming',
};

const ACCESS_SHORT: Record<Service['accessFilter'], string> = {
  'no-account': 'No account needed',
  'free-account': 'Free account required or optional',
  'library-card': 'Free with a participating library card',
  'to-check': 'Account rules to confirm in a US test',
};

// Les libellés longs (plusieurs pays ou cartes de bibliothèque) sont rédigés à la main
// pour rester entre 140 et 160 caractères.
const DESCRIPTION_OVERRIDES: Record<string, string> = {
  'pluto-tv': 'Pluto TV: ad-supported streaming and FAST channels in the US. Account rules to confirm in a US test; official site only, checked 14 December 2026.',
  'kanopy': 'Kanopy: library streaming in the US, Canada, UK, Australia and NZ. Free with a library card, no ads expected. Official site only; checked 14 Dec 2026.',
  'hoopla': 'Hoopla: library streaming in the US, Canada, Australia and NZ. Free with a library card, no ads expected. Official site only; checked 14 December 2026.',
  'libby': 'Libby: library streaming in many countries. Free with a participating library card, no ads expected. Official site only; checked 14 December 2026.',
  'beamafilm': 'Beamafilm: library streaming in Australia and NZ. Free with a library card, no ads expected. Official site only; access and ads checked 14 December 2026.',
  'filmfriend': 'Filmfriend: library streaming in Germany. Free with a participating library card, no ads expected. Official site only; access and ads checked 14 December 2026.',
  'npo-start': 'NPO Start: public-service streaming in the Netherlands. Free account required or optional, no ads expected. Official site only; checked 14 Dec 2026.',
  'vrt-max': 'VRT MAX: public-service streaming in Belgium (Flanders). Free account required or optional, no ads expected. Official site only; checked 14 Dec 2026.',
  'rtbf-auvio': 'RTBF Auvio: public-service streaming in Belgium (Wallonia). Free account required or optional, no ads expected. Official site only; checked 14 Dec 2026.',
  'orf-on': 'ORF ON: public-service streaming in Austria. Free account required or optional, no ads expected. Official site only; checked 14 December 2026.',
  'bbc-iplayer': 'BBC iPlayer: public-service streaming in the United Kingdom. Free account required or optional, no ads expected. Official site only; checked 14 Dec 2026.',
};

const SUFFIXES = [
  ' Official site only, no mirrors; access and ads checked 14 December 2026.',
  ' Official site only; access and ads checked 14 December 2026.',
  ' Official site only; checked 14 December 2026.',
  ' Official site only; checked 14 Dec 2026.',
];

function placeLabel(service: Service): string {
  const label = COUNTRY_LABELS[service.country] ?? service.country;
  return label ? `in ${label}` : 'worldwide';
}

function adsExtra(service: Service): string {
  return service.model.startsWith('Public service') || service.model === 'Library streaming' ? ' No ads expected.' : '';
}

/**
 * Description de fiche : unique, factuelle, entre 140 et 160 caractères.
 * Le texte vient uniquement des champs documentés du service.
 */
export function serviceDescription(service: Service): string {
  const override = DESCRIPTION_OVERRIDES[service.slug];
  if (override) return override;

  const place = placeLabel(service);
  const access = ACCESS_SHORT[service.accessFilter];
  const extra = adsExtra(service);
  const catalog = service.catalogFilter === 'movies' ? 'Movies' : 'Movies and TV';
  const model = MODEL_SHORT[service.model] ?? service.model;
  const leanModel = MODEL_LEAN[service.model] ?? model;
  const fullBase = `${service.name}: ${model}. ${catalog} available ${place}. ${access}.${extra}`;
  const leanSubject = service.model === 'Official free movies with ads'
    ? leanModel
    : `${leanModel} ${service.catalogFilter === 'movies' ? 'movies' : 'movies and TV'}`;
  const leanBase = `${service.name}: ${leanSubject} ${place}. ${access}.${extra}`;

  const candidates = [fullBase, leanBase].flatMap((base) => SUFFIXES.map((suffix) => base + suffix));
  const fitting = candidates.filter((candidate) => candidate.length >= 140 && candidate.length <= 160);
  if (fitting.length > 0) {
    return fitting.sort((a, b) => Math.abs(a.length - 154) - Math.abs(b.length - 154))[0];
  }
  return `${leanBase}${SUFFIXES[SUFFIXES.length - 1]}`;
}

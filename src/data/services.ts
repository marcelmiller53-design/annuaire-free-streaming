// Données de l'annuaire.
// Les champs keyword viennent des recherches OpenSEO États-Unis déjà faites
// (volume mensuel, difficulté sur 100, coût par clic en dollars).
// Les champs de test ont été revérifiés le 14 décembre 2026 depuis la Pologne,
// dans la limite de ce que cette machine permet : aucun contournement de
// géoblocage, aucun compte inventé, aucune carte bancaire.

import { extraServices } from './services-extra';

export type ServiceSource = { label: string; url: string };

export type Service = {
  slug: string;
  name: string;
  initial: string;
  color: string;
  officialUrl: string;
  tagline: string;
  summary: string;
  model: string;
  catalog: string;
  catalogFilter: 'movies' | 'movies-tv';
  accessLabel: string;
  accessFilter: 'no-account' | 'free-account' | 'library-card' | 'to-check';
  adsLabel: string;
  adsFilter: 'with-ads' | 'none-expected' | 'to-check';
  devices: string;
  country: string;
  status: string;
  statusTone: 'tested' | 'partial' | 'blocked';
  checkedOn: string;
  testNote: string;
  logo: string;
  logoAlt: string;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  sources: ServiceSource[];
  keyword?: { term: string; volume: number; difficulty: number; cpc: string };
  highlights: string[];
  steps: string[];
};

const coreServices: Service[] = [
  {
    slug: 'tubi',
    name: 'Tubi',
    initial: 'T',
    color: '#e85d04',
    officialUrl: 'https://tubitv.com',
    tagline: 'Watch free movies and TV online',
    summary:
      'A legal, ad-supported streaming service for movies and TV shows in the United States. Its official pages confirm the free model, the device list and the absence of an ad-free tier; playback itself is blocked from Europe.',
    model: 'Ad-supported streaming',
    catalog: 'Movies and TV shows',
    catalogFilter: 'movies-tv',
    accessLabel: 'Free, no credit card; account optional for watchlist',
    accessFilter: 'no-account',
    adsLabel: 'Ad-supported, no ad-free option (official FAQ)',
    adsFilter: 'with-ads',
    devices: 'Android, iOS, Roku, Apple TV, Fire TV, Xbox, PlayStation, smart TVs and the web',
    country: 'United States',
    status: 'Official sources checked, playback blocked here',
    statusTone: 'blocked',
    checkedOn: '14 December 2026',
    testNote:
      'Checked from Poland: tubitv.com redirected to gdpr.tubi.tv, which states that Tubi is not available in Europe. The official home and help pages confirm a free, ad-supported catalogue with no credit card and no ad-free option. US playback and the exact ad load still need a hands-on test.',
    logo: '/images/brands/tubi.ico',
    logoAlt: 'Tubi logo',
    image: '/images/services/tubi-cover.jpg',
    imageAlt: 'Tubi free movies and TV catalogue cover with film posters',
    sources: [
      { label: 'Tubi official home page', url: 'https://tubitv.com/' },
      { label: 'Tubi Help Center: why does Tubi have ads?', url: 'https://tubitv.com/help-center' },
      { label: 'Tubi supported devices', url: 'https://tubitv.com/static/devices' },
    ],
    keyword: { term: 'tubi free movies', volume: 823000, difficulty: 8, cpc: '1.03' },
    highlights: [
      'Official pages say thousands of movies and TV shows, free with ads and no subscription.',
      'No ad-free tier: Tubi says advertising pays for the catalogue.',
      'Apps on Android, iOS, Roku, Apple TV, Fire TV, Xbox, PlayStation, smart TVs and the web.',
    ],
    steps: [
      'Open tubitv.com from the United States or use the app on a supported device.',
      'Start a title without an account; create a free account only to sync a watchlist.',
      'Expect ad breaks: Tubi has no paid ad-free option.',
      'Use the official help centre for device activation and account questions.',
    ],
  },
  {
    slug: 'the-roku-channel',
    name: 'The Roku Channel',
    initial: 'R',
    color: '#0b7285',
    officialUrl: 'https://therokuchannel.roku.com',
    tagline: 'Free movies and TV, with ads',
    summary:
      'Roku’s free destination for movies, shows, live news and kids TV, next to paid Roku Subscriptions. Roku support documents a free tier that can be watched without signing in, in four countries only.',
    model: 'Ad-supported streaming',
    catalog: 'Movies, TV shows and live channels',
    catalogFilter: 'movies-tv',
    accessLabel: 'No sign-in needed for free content; free Roku account optional',
    accessFilter: 'no-account',
    adsLabel: 'Ad-supported free tier; Roku Subscriptions are paid and separate',
    adsFilter: 'with-ads',
    devices: 'Roku devices, web at app.roku.com, phones and tablets, Google TV, Samsung TV, Fire TV',
    country: 'United States (also Canada, United Kingdom and Mexico)',
    status: 'Official sources checked, region-limited',
    statusTone: 'partial',
    checkedOn: '14 December 2026',
    testNote:
      'Checked from Poland: therokuchannel.roku.com redirected to app.roku.com and the free catalogue did not load. Roku support says Roku Free TV is available on Roku devices in the United States, Canada, the United Kingdom and Mexico, and that free content can be watched without signing in. A US playback test is still required.',
    logo: '/images/brands/the-roku-channel.png',
    logoAlt: 'Roku logo',
    image: '/images/services/the-roku-channel.webp',
    imageAlt: 'The Roku Channel official logo card',
    imageCredit: 'Official Roku marketing image from roku.com',
    sources: [
      { label: 'The Roku Channel on roku.com', url: 'https://www.roku.com/whats-on/the-roku-channel' },
      { label: 'Roku support: how to get Roku Free TV', url: 'https://support.roku.com/article/get-the-roku-channel' },
      { label: 'The Roku Channel terms', url: 'https://docs.roku.com/doc/therokuchannel-userstermsandconditions/en-us' },
    ],
    keyword: { term: 'the roku channel free movies', volume: 33100, difficulty: 12, cpc: '2.05' },
    highlights: [
      'Free movies, shows, live news and kids TV alongside paid Roku Subscriptions.',
      'Roku support says free content can be watched without signing in; an account is optional.',
      'Roku Originals are part of the free catalogue.',
    ],
    steps: [
      'Open app.roku.com in a browser, or install The Roku Channel on a Roku device.',
      'Choose free content: signing in is optional for the free tier.',
      'Create a free Roku account only if you want your watchlist synced across devices.',
      'Keep paid Roku Subscriptions separate from the free catalogue when you compare costs.',
    ],
  },
  {
    slug: 'youtube-free-movies',
    name: 'YouTube Free Movies',
    initial: 'Y',
    color: '#c92a2a',
    officialUrl: 'https://www.youtube.com/feed/storefront',
    tagline: 'Official free movies on YouTube',
    summary:
      'YouTube’s Films storefront hosts official free movies with ads in some countries. Availability depends on the country and the title, and the storefront returned no films from Poland.',
    model: 'Official free movies with ads',
    catalog: 'Movies',
    catalogFilter: 'movies',
    accessLabel: 'No account needed to watch public videos',
    accessFilter: 'no-account',
    adsLabel: 'Ad-supported; catalogue varies by country',
    adsFilter: 'with-ads',
    devices: 'Web, mobile apps, smart TVs and streaming devices',
    country: 'United States',
    status: 'Official storefront checked, not available here',
    statusTone: 'blocked',
    checkedOn: '14 December 2026',
    testNote:
      'Checked from Poland: the Films storefront loaded and displayed “Films are not available”. Official help pages confirm that the film catalogue depends on country and title. US availability and the ad load still need a hands-on test.',
    logo: '/images/brands/youtube-free-movies.ico',
    logoAlt: 'YouTube logo',
    sources: [
      { label: 'YouTube Films storefront', url: 'https://www.youtube.com/feed/storefront' },
      { label: 'YouTube Help: buy or rent movies and TV shows', url: 'https://support.google.com/youtube/answer/9674101?hl=en' },
    ],
    keyword: { term: 'youtube free movies', volume: 135000, difficulty: 35, cpc: '0.70' },
    highlights: [
      'Official uploads from studios only, never third-party rips.',
      'Free titles are ad-supported; paid purchases and rentals are separate.',
      'Availability depends on the country and the title.',
    ],
    steps: [
      'Open the Films storefront from the United States, or search an official movie channel.',
      'Check that the title is marked free, not rent or buy, before pressing play.',
      'Watch from an official channel and note the ads.',
      'Report a title that disappears or becomes paid, because catalogues rotate.',
    ],
  },
  {
    slug: 'pluto-tv',
    name: 'Pluto TV',
    initial: 'P',
    color: '#0ca678',
    officialUrl: 'https://pluto.tv',
    tagline: 'Free movies, TV and live channels',
    summary:
      'A free ad-supported service mixing live channels and on-demand movies and shows. Its international page refused access from Poland, so access and advertising remain to be confirmed in the United States.',
    model: 'Ad-supported streaming and FAST channels',
    catalog: 'Movies, TV shows and live channels',
    catalogFilter: 'movies-tv',
    accessLabel: 'Free; account requirement to confirm in a US test',
    accessFilter: 'to-check',
    adsLabel: 'Ad-supported free model; exact load to measure in the US',
    adsFilter: 'with-ads',
    devices: 'Web, mobile apps, smart TVs and streaming devices',
    country: 'United States',
    status: 'Official site checked, unavailable here',
    statusTone: 'blocked',
    checkedOn: '14 December 2026',
    testNote:
      'Checked from Poland: pluto.tv redirected to its international page and displayed “Pluto TV is not available in your location”. The support site is reachable and documents accounts and devices, but access and ad load in the US remain unverified.',
    logo: '/images/brands/pluto-tv.ico',
    logoAlt: 'Pluto TV logo',
    sources: [
      { label: 'Pluto TV official site', url: 'https://pluto.tv/' },
      { label: 'Pluto TV support', url: 'https://support.pluto.tv/s/' },
    ],
    keyword: { term: 'pluto tv free movies', volume: 27100, difficulty: 32, cpc: '0.52' },
    highlights: [
      'Live FAST channels alongside on-demand movies and shows.',
      'Free ad-supported model; no subscription in the free tier.',
      'Account and sign-in path still to confirm from the United States.',
    ],
    steps: [
      'Open pluto.tv from the United States or use the app on a supported device.',
      'Note whether playback starts without an account.',
      'Watch an on-demand movie and a live channel to compare ad breaks.',
      'Save dated screenshots of the guide and the player.',
    ],
  },
  {
    slug: 'plex',
    name: 'Plex',
    initial: 'P',
    color: '#212529',
    officialUrl: 'https://www.plex.tv/watch-free/',
    tagline: 'Free movies and TV with ads',
    summary:
      'Plex offers free ad-supported movies, shows and live TV next to its personal media features. Unlike the US-only services, the free catalogue opened and played from Poland without an account.',
    model: 'Ad-supported streaming',
    catalog: 'Movies, TV shows and live TV',
    catalogFilter: 'movies-tv',
    accessLabel: 'No account needed to start; free account optional for resume',
    accessFilter: 'no-account',
    adsLabel: 'Ad-supported; a promo played before the feature in our test',
    adsFilter: 'with-ads',
    devices: 'Web, Apple, Android, smart TVs and streaming devices',
    country: 'United States (available worldwide)',
    status: 'Playback tested from Poland',
    statusTone: 'tested',
    checkedOn: '14 December 2026',
    testNote:
      'Checked from Poland: watch.plex.tv loaded the free catalogue and a title opened in the player without signing in. A short promo played first. We did not watch a full film, measure every ad break, or test the paid Plex Pass.',
    logo: '/images/brands/plex.png',
    logoAlt: 'Plex logo',
    image: '/images/services/plex-watch-free.jpg',
    imageAlt: 'Official Plex Watch Free marketing image with movie posters',
    imageCredit: 'Official Plex marketing image from plex.tv/watch-free',
    sources: [
      { label: 'Plex Watch Free', url: 'https://www.plex.tv/watch-free/' },
      { label: 'Plex free streaming catalogue', url: 'https://watch.plex.tv/' },
    ],
    keyword: { term: 'plex free movies', volume: 49500, difficulty: 46, cpc: '1.16' },
    highlights: [
      'Free ad-supported movies, shows and live TV.',
      'Works worldwide according to Plex; playback opened from Poland in our test.',
      'Personal media libraries and Plex Pass are separate from the free catalogue.',
    ],
    steps: [
      'Open watch.plex.tv or the Plex app.',
      'Pick a free title; playback can start without signing in.',
      'Create a free account only if you want your place and watchlist synced.',
      'Do not confuse the free catalogue with Plex Pass or your own media server.',
    ],
  },
];

export const services: Service[] = [...coreServices, ...extraServices];

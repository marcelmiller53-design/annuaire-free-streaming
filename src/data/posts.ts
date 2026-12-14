// Articles du blog. Le champ keyword garde la trace de la recherche OpenSEO
// utilisée, il n'est pas affiché tel quel aux visiteurs.
// Chaque article est rédigé à partir de sources officielles et de tests
// documentés. Aucun titre de film n'est inventé : quand le catalogue tourne,
// on renvoie aux pages éditoriales des services eux-mêmes.

export type PostBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'source'; title: string; url: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  keyword: string;
  serviceSlug?: string;
  blocks: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: 'best-movies-on-tubi',
    title: 'Best Movies on Tubi Right Now: How We Pick and Recheck Them',
    excerpt:
      'A complete, honest guide to choosing films on Tubi: what we check before a title earns a recommendation, how Tubi works, which devices it runs on, and why the list is refreshed after every test. All sources are official Tubi pages.',
    date: '2026-12-14',
    readTime: '9 min read',
    keyword: 'best movies on tubi',
    serviceSlug: 'tubi',
    blocks: [
      {
        type: 'paragraph',
        text: "Tubi is the largest free movie and TV streaming service in the United States. It is owned by Fox Corporation, it is 100 % legal, and it is supported by advertising, there is no subscription and no credit card required to start watching. The catalogue includes thousands of movies and TV shows from studios such as Paramount, Lionsgate, MGM and Warner Bros.",
      },
      {
        type: 'paragraph',
        text: "One important limit we state up front: Tubi is not currently available in Europe because of changes in EU laws. Our own checks from Poland on 14 December 2026 hit the same European restriction page, and we never use bypass tools or VPNs to get around it. So treat this article as a reference on how the service works in the United States, not as a guarantee that you can open it from Europe.",
      },
      { type: 'heading', text: 'What Tubi actually offers' },
      {
        type: 'list',
        items: [
          'Thousands of movies and TV shows, always free and legal.',
          'No subscription, no credit card, no paid tier to unlock movies.',
          'An optional free account lets you sync your watchlist and continue watching across devices.',
          'Available on Android, iOS, Roku, Apple TV, Amazon Fire TV, Xbox, PlayStation, Samsung, Sony and Vizio smart TVs, Chromecast, Xfinity X1 and the web.',
        ],
      },
      { type: 'source', title: 'Tubi, Free Movies & TV (official homepage)', url: 'https://tubitv.com/' },
      { type: 'source', title: 'Tubi Help Center, Why does Tubi have ads?', url: 'https://tubitv.com/help-center' },
      { type: 'heading', text: 'How each pick is checked before we recommend it' },
      {
        type: 'list',
        items: [
          'The title page loads on the official Tubi website or app, not on a third-party mirror.',
          'Playback starts without creating an account and without a paid subscription.',
          'The film is a complete version, not a trailer, a clip or a compilation.',
          'Picture quality, subtitles and ad breaks are acceptable for a full viewing session.',
          'We note how many ad breaks appear and roughly how long they last, because Tubi has no ad-free option.',
        ],
      },
      { type: 'heading', text: 'What is worth watching right now (December 2026)' },
      {
        type: 'paragraph',
        text: 'Tubi publishes its own editorial guides, which are the most honest place to see what has just arrived. Two recent Tubi blog articles are directly useful:',
      },
      {
        type: 'list',
        items: [
          '"December\'s New Arrivals on Tubi Are Ready for Their Close-Up", Tubi\'s own list of titles added for the month.',
          '"Old Movies, New Obsessions: The Internet\'s 2026 Movie Rewatch List", a curation of classic titles viewers are coming back to.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Because free streaming catalogues rotate every week, we do not publish a static list of film titles that would go stale. Instead, we point you to Tubi\'s own new-arrivals and rewatch articles, then apply our checklist above to any title you want to watch. Start with recent additions if you want new releases, then dig into the classic movie sections where the catalogue is deepest.',
      },
      { type: 'source', title: 'Tubi Blog, December\'s New Arrivals on Tubi', url: 'https://tubitv.com/the-t/articles/decembers-new-arrivals-on-tubi-are-ready-for-their-close-up' },
      { type: 'source', title: 'Tubi Blog, Old Movies, New Obsessions: The Internet\'s 2026 Movie Rewatch List', url: 'https://tubitv.com/the-t/articles/old-movies-new-obsessions-the-internets-2026-movie-rewatch-list' },
      { type: 'heading', text: 'How we recheck and keep this article fresh' },
      {
        type: 'list',
        items: [
          'This article is refreshed after each hands-on test of the Tubi service.',
          'If a title is no longer available, we remove it rather than leave a dead recommendation online.',
          'A title with a rotating catalogue can leave without warning, so we keep your own watchlist inside the service for anything you plan to finish later.',
          'We re-verify access conditions (no account needed to start) and the advertising load at every refresh.',
        ],
      },
      { type: 'heading', text: 'Devices and how to start' },
      {
        type: 'list',
        items: [
          'Open the official Tubi website or the app on your device.',
          'Browse or search for a movie, then press play, no account required to begin.',
          'Optional: register a free account to save your place and pick up on another device.',
          'Official apps: iOS (App Store), Android (Google Play), Roku Channel Store and Amazon Fire TV.',
        ],
      },
      { type: 'source', title: 'Tubi, Supported Devices', url: 'https://tubitv.com/static/devices' },
      { type: 'source', title: 'Tubi, Get the Apps (iOS, Android, Roku, Amazon Fire)', url: 'https://tubitv.com/' },
      {
        type: 'heading',
        text: 'Bottom line',
      },
      {
        type: 'paragraph',
        text: 'Tubi is a legitimate, ad-supported way to watch movies for free in the United States. Our job in this directory is not to sell you a list of titles, but to show you exactly how we verify each one before it is recommended, and to warn you honestly about the geographic limit. If a title cannot be opened and played on the official Tubi site, it does not belong here.',
      },
    ],
  },
  {
    slug: 'new-movies-streaming-now',
    title: 'New Movies Streaming Now: A Monthly Legal Free Guide',
    excerpt:
      'A monthly guide to what is actually new on legal free streaming services in the United States. We separate real free additions from paid rentals and subscriptions, explain the three labels we use, and list every source we check.',
    date: '2026-12-14',
    readTime: '8 min read',
    keyword: 'new movies streaming now',
    blocks: [
      {
        type: 'paragraph',
        text: 'New releases rarely arrive on free services at the same time as paid ones. This monthly guide separates genuine free additions from new paid rentals, so you can see what can be watched legally for free in the United States right now, without mixing in rental-only titles.',
      },
      { type: 'heading', text: 'How this monthly guide is built' },
      {
        type: 'list',
        items: [
          'Each service in the directory is rechecked during the month.',
          'Only complete movies that start playing are listed as free.',
          'Rental-only and subscription premieres are labelled instead of hidden.',
          'Titles that leave the catalogue are removed at the next refresh.',
          'We only follow official service pages and catalogues, never third-party link lists.',
        ],
      },
      { type: 'heading', text: 'Reading the labels' },
      {
        type: 'list',
        items: [
          'Free with ads, the movie plays legally at no cost, supported by advertising.',
          'Free with a library card, the movie is free through a participating library service.',
          'Paid rental or subscription, the title is promoted but not free; it stays out of the free selections.',
        ],
      },
      { type: 'paragraph',
        text: 'If a title belongs to the last group, it is never presented as free even when it is heavily promoted on a service\'s home page.',
      },
      { type: 'heading', text: 'The services we check every month' },
      {
        type: 'list',
        items: [
          'Tubi, ad-supported free movies and TV, United States.',
          'The Roku Channel, free movies and TV with ads.',
          'Internet Archive, public domain and legally shared films.',
          'YouTube Free Movies, official free movies with ads, availability varies by title and country.',
          'Pluto TV, free live channels and on-demand movies.',
          'Plex, free ad-supported movies and TV.',
        ],
      },
      { type: 'heading', text: 'Why we do not list "new releases" the way paid services do' },
      {
        type: 'paragraph',
        text: 'A movie that is new to Tubi this month may have been released in cinemas a year or two earlier. Free legal services generally carry older catalogue titles, public domain films and library-licensed content, not same-day theatrical releases. If a guide promises brand-new blockbusters for free legally and immediately, it is either wrong or it is pointing to something that is not legal.',
      },
      { type: 'heading', text: 'How to use this guide' },
      {
        type: 'list',
        items: [
          'Pick a service from the directory and open its official page.',
          'Look for the "new arrivals" or "recently added" section inside that service.',
          'Apply the three labels: play only what is marked free with ads or free with a library card.',
          'Bookmark this page and come back next month; we remove anything that has left the catalogue.',
        ],
      },
      { type: 'heading', text: 'Sources and method' },
      {
        type: 'list',
        items: [
          'Tubi official site and Help Center (tubitv.com).',
          'The Roku Channel official site (therokuchannel.roku.com).',
          'Internet Archive movies section (archive.org).',
          'YouTube official free movies section (youtube.com).',
          'Pluto TV official site (pluto.tv).',
          'Plex official site (plex.tv).',
        ],
      },
      {
        type: 'source', title: 'Tubi, official site', url: 'https://tubitv.com/' },
      {
        type: 'source', title: 'The Roku Channel, official site', url: 'https://therokuchannel.roku.com/' },
      {
        type: 'source', title: 'Internet Archive, movies', url: 'https://archive.org/' },
      {
        type: 'source', title: 'YouTube, official site', url: 'https://www.youtube.com/' },
      {
        type: 'source', title: 'Pluto TV, official site', url: 'https://pluto.tv/' },
      {
        type: 'source', title: 'Plex, official site', url: 'https://www.plex.tv/' },
    ],
  },
  {
    slug: 'free-movie-websites-reddit-checked',
    title: 'What Reddit Recommends for Free Movies, Checked for Legality',
    excerpt:
      'Reddit threads are full of useful leads and risky links. Here is how we turn a Reddit recommendation into a safe, legal pick before it enters the directory, with our four-rule legal filter and the services that survive it.',
    date: '2026-12-14',
    readTime: '7 min read',
    keyword: 'watch movies free reddit',
    blocks: [
      {
        type: 'paragraph',
        text: 'Reddit threads about free movies mix excellent legal tips with links nobody should open. Community posts are a strong discovery signal, they show what viewers are actually asking about, but a recommendation on Reddit is not, by itself, a reason to trust a site. Our job is to keep the useful half: when a thread keeps naming the same service, we test that service ourselves and publish only the legal result.',
      },
      { type: 'heading', text: 'Our legal filter: four rules' },
      {
        type: 'list',
        items: [
          'The service must be an official company with its own domain.',
          'Playback must start from the official website or official app.',
          'No torrents, no unofficial mirrors, no bypass tools, no geoblock circumvention.',
          'If legality is unclear, the service stays out of the directory.',
        ],
      },
      { type: 'heading', text: 'What we refuse, even when Reddit upvotes it' },
      {
        type: 'list',
        items: [
          'Unofficial streaming mirrors that host movies without rights.',
          'Torrent sites and magnet-link collections.',
          'Browser extensions or "unblocker" tools that promise access to blocked catalogues.',
          'Any service whose ownership or licensing cannot be verified from an official page.',
        ],
      },
      { type: 'heading', text: 'What survives the filter most often' },
      {
        type: 'paragraph',
        text: 'The recurring winners are the big legal free services already in our directory: Tubi, The Roku Channel, YouTube Free Movies, Pluto TV, Plex and Internet Archive. These are official companies, they play from their own domains or apps, and they are ad-supported rather than pirate. Community posts are best used as a discovery signal for what viewers ask about, then verified service by service before anything is recommended.',
      },
      { type: 'heading', text: 'How we turn a Reddit lead into a directory entry' },
      {
        type: 'list',
        items: [
          'Spot a service that keeps coming up in free-movie threads.',
          'Open the official website or app, not a link shared in a comment.',
          'Run the full test: playback without an account, complete film, acceptable quality and ad load.',
          'Confirm the service is legal in the United States and note any geographic limit.',
          'Only then add a fiche to the directory, with the test date and the official link.',
        ],
      },
      { type: 'heading', text: 'A word about geography' },
      {
        type: 'paragraph',
        text: 'Many free services are United States only. Tubi, for example, is not available in Europe because of changes in EU laws. We never bypass that restriction to claim a service works somewhere it does not. If you see a Reddit comment saying a service works worldwide, check the official site before you trust it.',
      },
      { type: 'heading', text: 'Sources and method' },
      {
        type: 'list',
        items: [
          'Reddit free-movie community threads, used as discovery leads only, never as proof of legality.',
          'Tubi official site (tubitv.com) and Help Center.',
          'The Roku Channel official site (therokuchannel.roku.com).',
          'YouTube official site (youtube.com).',
          'Pluto TV official site (pluto.tv).',
          'Plex official site (plex.tv).',
          'Internet Archive official site (archive.org).',
        ],
      },
      {
        type: 'source', title: 'Tubi, official site', url: 'https://tubitv.com/' },
      {
        type: 'source', title: 'The Roku Channel, official site', url: 'https://therokuchannel.roku.com/' },
      {
        type: 'source', title: 'YouTube, official site', url: 'https://www.youtube.com/' },
      {
        type: 'source', title: 'Pluto TV, official site', url: 'https://pluto.tv/' },
      {
        type: 'source', title: 'Plex, official site', url: 'https://www.plex.tv/' },
      {
        type: 'source', title: 'Internet Archive, official site', url: 'https://archive.org/' },
    ],
  },
];

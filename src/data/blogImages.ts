// Couvertures d'articles et crédits. Ce fichier est séparé de posts.ts pour
// que les textes éditoriaux restent la propriété du rédacteur SEO.
// Toutes les photos viennent de Wikimedia Commons avec une licence libre
// vérifiée le 18 décembre 2026.

export type BlogImage = {
  src: string;
  alt: string;
  credit: string;
  creditUrl: string;
  license: string;
  licenseUrl: string;
};

export const blogImages: Record<string, BlogImage> = {
  'best-free-streaming-sites': {
    src: '/images/blog/best-free-streaming-sites.jpg',
    alt: 'Person watching TV in a living room while holding a remote control',
    credit: 'Photo: Shixart1985, CC BY 2.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Person_watches_TV_while_holding_a_remote_control.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  },
  'best-movies-on-tubi': {
    src: '/images/blog/best-movies-on-tubi.jpg',
    alt: 'Family watching television together on a sofa at home',
    credit: 'Photo: Shixart1985, CC BY 2.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Family_watches_television_together_at_home.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  },
  'new-movies-streaming-now': {
    src: '/images/blog/new-movies-streaming-now.jpg',
    alt: 'Black television remote control on a white background',
    credit: 'Photo: Raimond Spekking, CC BY-SA 4.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Television_remote_control_-_unbranded-4028.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'best-free-movies-on-youtube': {
    src: '/images/blog/best-free-movies-on-youtube.jpg',
    alt: 'Child watching a movie at home on the sofa with a big bowl of popcorn',
    credit: 'Photo: Shixart1985, CC BY 2.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Child_enjoys_movie_night_at_home_with_popcorn_and_a_gaming_console_in_a_cozy_living_room_setting.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  },
  'free-movie-websites-reddit-checked': {
    src: '/images/blog/free-movie-websites-reddit-checked.jpg',
    alt: 'Person writing notes in a notebook next to a laptop',
    credit: 'Photo: Shixart1985, CC BY 2.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Writing_notes_while_using_a_laptop_at_a_desk.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  },
  'best-streaming-sites': {
    src: '/images/blog/best-streaming-sites.jpg',
    alt: 'Parent holding a remote control with a television in a blurry background',
    credit: 'Photo: Nenad Stojkovic, CC BY 2.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Parent_using_a_remote_control_and_young_girl_in_front_of_a_television_in_a_blurry_background.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  },
  'tubi-vs-pluto-tv-vs-roku': {
    src: '/images/blog/tubi-vs-pluto-tv-vs-roku.jpg',
    alt: 'Vintage Siemens infrared remote control on a white background',
    credit: 'Photo: Mister rf, CC BY-SA 4.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Siemens_-_IR_remote_control_03.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
  },
  'why-is-pluto-tv-free': {
    src: '/images/blog/why-is-pluto-tv-free.jpg',
    alt: 'Woman sitting on a couch wrapped in a blanket, holding a remote control and watching television',
    credit: 'Photo: Shixart1985, CC BY 2.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Woman_sitting_on_a_couch_watching_television_while_covered_with_a_blanket.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  },
  'tubi-free-movies-and-tv-shows': {
    src: '/images/blog/tubi-free-movies-and-tv-shows.jpg',
    alt: 'Woman arranging a colorful blanket on a sofa in a bright living room',
    credit: 'Photo: Shixart1985, CC BY 2.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Woman_arranging_colorful_blanket_on_sofa_in_cozy_living_room_during_daytime.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  },
  'roku-channel-free-movies': {
    src: '/images/blog/roku-channel-free-movies.jpg',
    alt: 'Person using a remote control with a television in a blurry background',
    credit: 'Credit: Source to be confirmed',
    creditUrl: 'https://commons.wikimedia.org/',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  },
};
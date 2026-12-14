// Couvertures d'articles et crédits. Ce fichier est séparé de posts.ts pour
// que les textes éditoriaux restent la propriété du rédacteur SEO.
// Toutes les photos viennent de Wikimedia Commons avec une licence libre
// vérifiée le 14 décembre 2026.

export type BlogImage = {
  src: string;
  alt: string;
  credit: string;
  creditUrl: string;
  license: string;
  licenseUrl: string;
};

export const blogImages: Record<string, BlogImage> = {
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
  'free-movie-websites-reddit-checked': {
    src: '/images/blog/free-movie-websites-reddit-checked.jpg',
    alt: 'Person writing notes in a notebook next to a laptop',
    credit: 'Photo: Shixart1985, CC BY 2.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Writing_notes_while_using_a_laptop_at_a_desk.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
  },
};

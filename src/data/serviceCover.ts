import { cardCovers } from './cardCovers';
import type { Service } from './services';

// Couverture unique d'un service : la même image est utilisée sur la carte
// (accueil, annuaire) et dans la section/fiche du service.
// Priorité : l'image propre du service (celle de sa page) ; à défaut,
// la couverture aléatoire tirée de public/images/zapis-imgi (cardCovers).
export function serviceCover(service: Service): {
  src?: string;
  alt: string;
  credit?: string;
  isRandom: boolean;
} {
  if (service.image) {
    return {
      src: service.image,
      alt: service.imageAlt ?? service.name,
      credit: service.imageCredit,
      isRandom: false,
    };
  }
  const random = cardCovers[service.slug];
  return {
    src: random,
    alt: random
      ? `${service.name} — streaming catalogue cover`
      : service.name,
    credit: undefined,
    isRandom: !!random,
  };
}

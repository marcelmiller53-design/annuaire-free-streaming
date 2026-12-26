import type { Service } from '../data/services';

/**
 * Services proches d'une fiche : priorité au même pays et au même modèle d'accès,
 * puis au même type de catalogue, au même modèle publicitaire et au même mode.
 * L'ordre est stable (départage alphabétique) pour que les pages ne changent pas au build.
 */
export function getRelatedServices(service: Service, all: Service[], limit = 3): Service[] {
  return all
    .filter((other) => other.slug !== service.slug)
    .map((other) => ({
      service: other,
      score:
        (other.country === service.country ? 4 : 0) +
        (other.accessFilter === service.accessFilter ? 4 : 0) +
        (other.catalogFilter === service.catalogFilter ? 2 : 0) +
        (other.adsFilter === service.adsFilter ? 1 : 0) +
        (other.model === service.model ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score || a.service.name.localeCompare(b.service.name))
    .slice(0, limit)
    .map((entry) => entry.service);
}

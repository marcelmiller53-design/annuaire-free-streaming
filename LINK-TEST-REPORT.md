# Rapport de tests des liens et des contenus

Date des tests : **14 décembre 2026**
Machine de test : **Pologne**. Aucun VPN, proxy, compte inventé ou carte bancaire n'a été utilisé.
Conséquence à garder en tête : un service disponible uniquement aux États-Unis peut refuser l'accès ou renvoyer une page européenne. Ces cas sont signalés, pas maquillés.

## Liens officiels des six fiches

| Service | URL testée | Code | Domaine final | Ce qui a été observé |
|---|---|---|---|---|
| Tubi | https://tubitv.com/ | 200 | https://gdpr.tubi.tv/ | Page « Tubi is not available in Europe due to changes in EU laws ». Lecture US non testée. |
| Tubi | https://tubitv.com/help-center | 200 | https://gdpr.tubi.tv/ | Même redirection européenne. La FAQ sur les publicités a été lue depuis une copie de la page officielle. |
| Tubi | https://tubitv.com/static/devices | 200 | https://gdpr.tubi.tv/ | Même redirection. La liste d'appareils vient de la page d'accueil officielle. |
| The Roku Channel | https://therokuchannel.roku.com/ | 200 | https://app.roku.com/ | Le catalogue gratuit ne s'est pas chargé depuis la Pologne. |
| The Roku Channel | https://www.roku.com/whats-on/the-roku-channel | 200 | https://www.roku.com/intl?next=/whats-on/the-roku-channel | Sélecteur de pays. La page officielle décrit le catalogue gratuit et les Roku Subscriptions payants. |
| The Roku Channel | https://support.roku.com/article/get-the-roku-channel | 200 | même URL | Page officielle : Roku Free TV est limité aux États-Unis, Canada, Royaume-Uni et Mexique ; le contenu gratuit peut se regarder sans connexion. |
| The Roku Channel | https://docs.roku.com/doc/therokuchannel-userstermsandconditions/en-us | 200 | https://docs.roku.com/published/therokuchannel-userstermsandconditions/en/us | Conditions d'utilisation accessibles. |
| Internet Archive | https://archive.org/details/movies | 200 | même URL | Page chargée : 18 002 938 résultats, recherche fonctionnelle, bandeau de don. |
| Internet Archive | https://archive.org/about/ | 200 | même URL | Page institutionnelle accessible. |
| YouTube Free Movies | https://www.youtube.com/feed/storefront | 200 | https://www.youtube.com/feed/storefront?themeRefresh=1 | Le portail Films affiche « Les films ne sont pas disponibles » depuis la Pologne. |
| YouTube Free Movies | https://support.google.com/youtube/answer/9674101?hl=en | 200 | même URL | Aide officielle sur l'achat et la location ; la disponibilité dépend du pays. |
| Pluto TV | https://pluto.tv/ | 200 | https://pluto.tv/intl/ | Page « Pluto TV is not available in your location ». |
| Pluto TV | https://support.pluto.tv/s/ | 200 | https://support.pluto.tv/s/?language=en_US | Centre d'aide accessible : comptes, appareils, dépannage. |
| Plex | https://www.plex.tv/watch-free/ | 200 | même URL | Page officielle : gratuit, financé par la publicité, disponible dans de nombreux pays. |
| Plex | https://watch.plex.tv/ | 200 | https://watch.plex.tv/fr | Catalogue gratuit chargé ; une fiche a ouvert le lecteur sans connexion, avec une courte promo avant le contenu. |
| Plex | https://www.plex.tv/ | 200 | https://watch.plex.tv/ | Redirection vers le catalogue. |

## Liens cités dans les articles

| Lien | Code | Domaine final | Remarque |
|---|---|---|---|
| https://tubitv.com/the-t/articles/decembers-new-arrivals-on-tubi-are-ready-for-their-close-up | 200 | https://gdpr.tubi.tv/ | Lien valide mais illisible depuis l'Europe. |
| https://tubitv.com/the-t/articles/old-movies-new-obsessions-the-internets-2026-movie-rewatch-list | 200 | https://gdpr.tubi.tv/ | Même limite européenne. |
| https://archive.org/ | 200 | même URL | Accessible. |
| https://therokuchannel.roku.com/ | 200 | https://app.roku.com/ | Catalogue non chargé depuis la Pologne. |
| https://tubitv.com/ | 200 | https://gdpr.tubi.tv/ | Blocage européen. |
| https://pluto.tv/ | 200 | https://pluto.tv/intl/ | Blocage géographique. |
| https://www.youtube.com/ | 200 | même URL | Accessible ; le portail Films reste vide depuis la Pologne. |
| https://www.plex.tv/ | 200 | https://watch.plex.tv/ | Accessible et lecture testée. |

## Liens internes

- 15 pages HTML générées.
- 28 liens internes uniques vérifiés dans le dossier `dist`.
- 0 lien interne cassé.

## Build

`npm run build` : **succès**, 15 pages générées, aucune erreur.

## Champs mis à jour dans `src/data/services.ts`

Pour les six fiches : `accessLabel`, `accessFilter`, `adsLabel`, `adsFilter`, `devices`, `status`, `statusTone`, `checkedOn`, `testNote`, `highlights`, `steps`, `sources`, `logo`, et `image` quand une image officielle existe.

Points restés en attente, avec la raison :

- **Tubi** : lecture et charge publicitaire aux États-Unis. Blocage européen constaté.
- **The Roku Channel** : lecture aux États-Unis. Service limité à quatre pays ; catalogue vide depuis la Pologne.
- **Internet Archive** : lecture complète d'un film et qualité d'image. La page et le lecteur sont accessibles, mais aucun film n'a été regardé en entier.
- **YouTube Free Movies** : disponibilité et publicité aux États-Unis. Portail vide depuis la Pologne.
- **Pluto TV** : accès, compte et charge publicitaire aux États-Unis. Blocage géographique constaté.
- **Plex** : durée totale des coupures publicitaires et lecture complète. Une lecture a démarré sans compte, avec une promo initiale.

## Décisions qui restent à l'utilisateur

- `astro.config.mjs` utilise encore `https://example.com`.
- L'adresse de contact `hello@example.com` reste un placeholder dans le pied de page et sur les fiches.
- Aucun déploiement, achat de domaine ou publication externe n'a été effectué.

## Incohérence éditoriale signalée, non corrigée ici

Les textes de `src/data/posts.ts` appartiennent au rédacteur SEO. L'article Tubi affirme « We test the service from the United States ». Les tests réels de cette machine ont été faits depuis la Pologne et Tubi y est bloqué. Un encadré honnête a été ajouté au rendu des articles, mais la phrase source mérite d'être reformulée par le rédacteur.

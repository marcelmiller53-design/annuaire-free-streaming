# Calendrier du blog : 31 articles, une publication par jour

**Site :** https://freemoviewebsiteslist.com
**Début :** 19/12/2026 — **Fin :** 18/01/2027 — **Cadence :** 1 article publié par jour, avec illustration.
**Langue des articles :** anglais (le site et l'audience sont américains). Ce fichier de travail est en français.

---

## 1. Ce qui est déjà publié (ne pas refaire)

| Date | Article | URL |
|---|---|---|
| 14/12/2026 | Best Movies on Tubi Right Now | `/blog/best-movies-on-tubi/` |
| 16/12/2026 | New Movies Streaming Now | `/blog/new-movies-streaming-now/` |
| 17/12/2026 | What Reddit Recommends for Free Movies | `/blog/free-movie-websites-reddit-checked/` |
| 18/12/2026 | Best Free Movies on YouTube | `/blog/best-free-movies-on-youtube/` |

Les 31 articles ci-dessous sont les articles **restants**. Aucun ne reprend un sujet déjà publié.

---

## 2. Règles de rédaction (non négociables)

1. **Aucun titre de film inventé.** Les catalogues tournent : on cite les pages éditoriales officielles des services (Tubi New Arrivals, Roku Channel, Plex, Internet Archive) au lieu d'une liste figée.
2. **Aucun site de piratage.** Jamais de contenu sur Stremio, MyFlixer, 123movies, Showbox, DoraWatch, movies4u, ni de pages « unblocked ». Les régies publicitaires bannissent le site pour ça.
3. **Sources vérifiées avant écriture.** Chaque affirmation factuelle vient d'une page officielle (aide du service, page tarifs, page appareils). L'URL est testée (code 200) et listée en fin d'article dans les blocs `source`.
4. **Honnêteté géographique.** Le site est édité depuis la Pologne : quand un service est réservé aux États-Unis, l'article le dit et précise qu'aucun VPN n'a été utilisé.
5. **Longueur :** 900 à 1 200 mots. Structure : accroche, 4 à 7 sous-titres, une liste à puces par section quand c'est naturel, une FAQ de 3 à 5 questions, puis les sources.
6. **Maillage interne :** 3 à 5 liens minimum par article, dont au moins 2 fiches du service concerné (`/services/<slug>/`) et 1 autre article du blog.
7. **Pas de promesse chiffrée non mesurée.** On n'écrit pas « 10 000 films » si le service ne le publie pas.

---

## 3. Procédure technique de publication (à suivre chaque jour)

Dossier du projet :
`C:\Users\Dell\OpenBot\Agents\agent-43504c7d-7d51-4c8b-a646-79f00e8d55d3\annuaire-free-streaming`

1. **Choisir l'article du jour** : première ligne du tableau §5 dont la date est aujourd'hui (ou la plus ancienne encore en statut « à publier »). Ne jamais publier deux articles le même jour.
2. **Vérifier les sources** : ouvrir 3 à 5 pages officielles, noter les URL qui répondent.
3. **Illustration** :
   - chercher une photo sur Wikimedia Commons (sujet indiqué dans la fiche de l'article) ;
   - licence obligatoirement libre : CC0, domaine public, CC BY ou CC BY-SA ;
   - télécharger en 1600-1920 px de large, convertir en `.jpg` ;
   - enregistrer dans `public/images/blog/<slug>.jpg` ;
   - ajouter une entrée dans `src/data/blogImages.ts` (src, alt en anglais, credit, creditUrl, license, licenseUrl) ;
   - ajouter une ligne dans `IMAGE-CREDITS.md`.
   - **Ne jamais** prendre une capture d'un site de streaming ni une affiche de film.
4. **Rédiger l'article** dans `src/data/posts.ts`, en **tête de tableau** (le plus récent en premier), avec : `slug`, `title`, `excerpt`, `date` (date du jour au format `YYYY-MM-DD`), `readTime`, `keyword`, `serviceSlug` si pertinent, `blocks`.
5. **Compiler** : `npm run build` doit finir sans erreur. Vérifier que `dist/blog/<slug>/index.html` existe.
6. **Déployer** : `npx wrangler pages deploy dist --project-name=annuaire-free-streaming`
7. **Versionner** :
   ```
   git add -A
   git commit -m "Add blog article: <titre court>"
   git push origin main
   ```
   Terminer le message de commit par :
   `Co-authored-by: OpenBot <335604065+openbotgit[bot]@users.noreply.github.com>`
8. **Vérifier en ligne** : `https://freemoviewebsiteslist.com/blog/<slug>/` doit répondre 200, afficher le bon `<h1>` et la balise `og:image`.
9. **Mettre à jour ce fichier** : passer la ligne en `✅ publié` avec la date réelle et l'URL.

---

## 4. Données de recherche utilisées

Volumes et difficultés (KD) mesurés avec OpenSEO le 14 et le 18/12/2026, complétés par la capture AITDK du 18/12/2026 sur un concurrent. Quand une mesure manque, la colonne dit **non mesuré** : ne pas inventer de chiffre dans l'article.

| Mot-clé | Volume /mois | Difficulté | Remarque |
|---|---:|---:|---|
| free movie websites | 450 000 | 24 | requête pilier, très concurrentielle |
| tubi free movies | 823 000 | 8 à 32 selon la mesure | requête de marque, Tubi sera 1er |
| tubi free streaming | 165 000 | 39 | |
| youtube free movies | 135 000 | 35 | |
| the roku channel free movies | 33 100 | 12 | accessible |
| pluto tv free movies | 27 100 | 32 | |
| plex free movies | ~27 000 | 11 | accessible |
| best free movies on youtube | 18 100 | 8 | publié le 18/12 |
| best free streaming sites | 18 100 US / 73 660 global | 1 à 37 selon la variante | CPC 1,65 $ ; tête de gondole |
| fawesome tv | 14 800 | 55 | service en forte croissance |
| movie streaming sites reddit | 12 100 | 5 | |
| tubi free movies and tv shows | 9 900 | 30 | |
| internet archive movies | 8 100 | 18 | |
| roku free movies | 8 100 | 12 | |
| 500 free movies on youtube | 8 100 | 23 | |
| sling freestream | 8 100 | non mesuré | |
| amazon prime instant video free movies | 5 400 | 2 | quasi libre |
| where can I watch free movies online | 5 400 | non mesuré | |
| streaming websites | 3 600 | 20 | |
| new movies streaming now | 3 600 | 9 | |
| free movie apps | 2 900 | 26 | |
| popcornflix free movies | 1 900 | 17 | |
| pluto tv free movies and shows | 1 900 | 34 | |
| watch movies free reddit | 1 300-3 600 | 1-3 | |
| safe streaming sites | 720 | 23 | |
| free movies no signup | 590 | 47 | |
| best free streaming websites reddit | 390 | 5 | |
| best streaming sites | 62 530 global | non mesuré | CPC 1,91 $ ; concurrent à 76 680 visites/mois |
| free streaming sites | 161 380 global | non mesuré | CPC 1,22 $ ; couvert par les articles du 19 et du 20/12 |

> Volumes « global » = AITDK le 18/12/2026 (34 % États-Unis, 12 % Royaume-Uni) : ne pas les comparer directement aux volumes US d'OpenSEO.

---

## 5. Les 31 articles, jour par jour

| # | Date | Slug | Titre (EN) | Mot-clé cible | Donnée | Illustration |
|---:|---|---|---|---|---|---|
| 1 | 19/12/2026 | `best-free-streaming-sites` | Best Free Streaming Sites: Tested, Ranked and Explained | best free streaming sites | 18 100, KD 1-37 | salon avec TV allumée et télécommande |
| 2 | 20/12/2026 | `best-streaming-sites` | Best Streaming Sites: Free and Paid, Ranked and Explained | best streaming sites | 62 530 global, KD non mesuré, CPC 1,91 $ | télécommande universelle pointée vers une TV |
| 3 | 21/12/2026 | `tubi-vs-pluto-tv-vs-roku` | Tubi vs Pluto TV vs The Roku Channel: Which Free Service Wins? | free movie websites | 450 000, KD 24 | trois télécommandes côte à côte |
| 4 | 22/12/2026 | `why-is-pluto-tv-free` | Why Is Pluto TV Free? The Business Model Explained | question Trends +120 % | non mesuré | écran TV avec bandeau publicitaire |
| 5 | 23/12/2026 | `tubi-free-movies-and-tv-shows` | Tubi Free Movies and TV Shows: The Complete Guide | tubi free movies and tv shows | 9 900, KD 30 | canapé, tablette et plaid |
| 6 | 24/12/2026 | `roku-channel-free-movies` | The Roku Channel Free Movies: What You Get Without a Roku | the roku channel free movies | 33 100, KD 12 | lecteur Roku et sa télécommande |
| 7 | 25/12/2026 | `internet-archive-movies` | Internet Archive Movies: Public Domain Films You Can Legally Download | internet archive movies | 8 100, KD 18 | façade de l'Internet Archive à San Francisco |
| 8 | 26/12/2026 | `plex-free-movies` | Plex Free Movies: Hands-On Test and Catalogue | plex free movies | ~27 000, KD 11 | petit cinéma maison / serveur multimédia |
| 9 | 27/12/2026 | `free-movies-without-signup` | Free Movies Without Signup: What Is Actually Possible | free movies no signup | 590, KD 47 | doigt sur le bouton lecture |
| 10 | 28/12/2026 | `amazon-prime-free-movies` | Amazon Prime Instant Video Free Movies: The Included Catalogue | amazon prime instant video free movies | 5 400, KD 2 | TV avec grille d'applications |
| 11 | 29/12/2026 | `where-to-watch-a-movie-free` | Where to Watch a Movie Free: The Checklist We Use | watch [film] online free | 9 900-110 000 | enseigne de cinéma ou recherche sur téléphone |
| 12 | 30/12/2026 | `free-movie-apps-smart-tv` | Free Movie Apps for Smart TV, Android and iPhone | free movie apps | 2 900, KD 26 | gros plan sur un écran de Smart TV |
| 13 | 31/12/2026 | `how-to-spot-dangerous-streaming-site` | How to Spot a Dangerous Free Streaming Site in 30 Seconds | safe streaming sites | 720, KD 23 | ordinateur portable avec page d'avertissement |
| 14 | 01/01/2027 | `why-tubi-not-in-europe` | Why Tubi Is Not Available in Europe (and What to Use Instead) | tubi europe availability | non mesuré | carte d'Europe ou globe |
| 15 | 02/01/2027 | `new-movies-january-2027` | New Movies Streaming Free in January 2027 | new movies streaming now | 3 600, KD 9 | soirée d'hiver devant la TV |
| 16 | 03/01/2027 | `sling-freestream-test` | Sling Freestream: Test, Catalogue and Limits | sling freestream | 8 100 | antenne TV ou parabole |
| 17 | 04/01/2027 | `popcornflix-free-movies` | Popcornflix Free Movies: The Quiet Catalogue | popcornflix free movies | 1 900, KD 17 | bol de popcorn |
| 18 | 05/01/2027 | `fawesome-tv` | Fawesome TV: Inside the Fastest-Growing Free Service | fawesome tv | 14 800, KD 55 | écran TV aux couleurs vives |
| 19 | 06/01/2027 | `xumo-play` | Xumo Play: The Free Service Hiding in Your Smart TV | xumo play | Trends en hausse | boîtier de streaming et télécommande |
| 20 | 07/01/2027 | `free-streaming-ads-per-hour` | How Many Ads per Hour on Each Free Service | free streaming ads | non mesuré | chronomètre devant un écran |
| 21 | 08/01/2027 | `svod-vs-avod` | SVOD vs AVOD: The Difference in Plain English | streaming websites | 3 600, KD 20 | deux écrans côte à côte |
| 22 | 09/01/2027 | `build-a-watchlist` | How to Build One Watchlist Across Tubi, Roku and Pluto | free movie watchlist | non mesuré | carnet, stylo et télécommande |
| 23 | 10/01/2027 | `watch-free-movies-without-account` | Watch Free Movies on Phone, TV and PC Without an Account | free streaming devices | non mesuré | téléphone tenu en main, film à l'écran |
| 24 | 11/01/2027 | `500-free-movies-on-youtube` | 500 Free Movies on YouTube: What That Number Really Means | 500 free movies on youtube | 8 100, KD 23 | bouton lecture YouTube sur un écran |
| 25 | 12/01/2027 | `public-domain-movies` | Public Domain Movies: Classics You Can Legally Keep | public domain movies | non mesuré | bobine de film ancienne |
| 26 | 13/01/2027 | `tubi-free-movies-2027` | Tubi Free Movies: The 2027 Guide | tubi free movies | 823 000, KD 8-32 | interface de streaming sur TV |
| 27 | 14/01/2027 | `hoopla-kanopy-library-streaming` | Hoopla and Kanopy: Free Movies With a Library Card | hoopla / kanopy | Trends en hausse | carte de bibliothèque et livres |
| 28 | 15/01/2027 | `why-free-streaming-sites-are-free` | Why Are Free Streaming Sites Free? The Advertising Model | free streaming business model | non mesuré | panneau publicitaire / écran TV |
| 29 | 16/01/2027 | `samsung-tv-plus` | Samsung TV Plus: Free Channels and Movies on Samsung Sets | samsung tv plus | non mesuré | téléviseur Samsung |
| 30 | 17/01/2027 | `legal-free-streaming-four-rule-test` | The Four-Rule Test We Apply to Every Free Streaming Site | legal free streaming | non mesuré | check-list manuscrite |
| 31 | 18/01/2027 | `month-one-report` | Month One: What 30 Days of Daily Publishing Taught Us | marque / rétention | non mesuré | bureau avec ordinateur et notes |

---

## 6. Fiches de rédaction

Chaque fiche donne l'angle qui bat la concurrence, les sources à vérifier et le lien interne prioritaire. Le rédacteur peut ajuster, pas supprimer l'angle.

### 1. Best Free Streaming Sites (19/12)
- **Angle :** pas un classement payé. Un tableau par usage (gros catalogue, TV en direct, films du domaine public, sans compte) et un verdict par profil de spectateur.
- **À couvrir :** Tubi, The Roku Channel, Pluto TV, YouTube Free Movies, Plex, Internet Archive, Sling Freestream, Hoopla. Dire lequel est accessible hors des États-Unis.
- **Sources :** pages officielles des 8 services + page « devices » de chacun.
- **Liens :** `/services/tubi/`, `/services/the-roku-channel/`, `/blog/best-free-movies-on-youtube/`.
- **Pourquoi ça gagne :** les concurrents publient des listes de 30 sites dont la moitié sont illégaux. Ici : 8 services vérifiés, aucun lien pirate.

### 2. Best Streaming Sites (20/12)
- **Angle :** la requête large « best streaming sites » mélange payant et gratuit. L'article répond aux deux avec un tableau en deux blocs : « payant qui vaut son prix » (Netflix, Disney+, Prime Video, Max) et « gratuit qui tient la route » (Tubi, The Roku Channel, Pluto TV, Plex), puis un verdict par budget. Le détail 100 % gratuit renvoie vers l'article du 19/12.
- **À couvrir :** critères de choix (prix, catalogue, pubs, qualité, appareils, pays) ; prix relevés sur les pages tarifs officielles le jour de la publication, avec la mention « prix constatés le 20/12/2026 » ; ce que le gratuit fait mieux (zéro abonnement) et moins bien (pubs, catalogue plus ancien).
- **Sources :** pages tarifs officielles de Netflix, Disney+, Prime Video et Max ; pages officielles de Tubi, The Roku Channel, Pluto TV et Plex.
- **Liens :** `/blog/best-free-streaming-sites/`, `/services/tubi/`, `/services/pluto-tv/`, `/services/the-roku-channel/`, `/services/plex/`.
- **Pourquoi ça gagne :** CPC 1,91 $, intention commerciale forte. Les concurrents classent soit des listes de sites gratuits, soit des articles généralistes datés ; ici, prix vérifiés et comparaison gratuit/payant dans le même tableau.
- **Attention :** ne pas reprendre le mot-clé « best free streaming sites » (traité le 19/12) et ne citer aucun site illégal.

### 3. Tubi vs Pluto TV vs The Roku Channel (21/12)
- **Angle :** comparatif à trois, critère par critère, avec un gagnant par situation (films récents, TV en direct, enfants, sans compte).
- **Tableau obligatoire :** catalogue, compte requis, pubs, appareils, pays, téléchargement.
- **Sources :** tubitv.com, pluto.tv, therokuchannel.roku.com, pages d'aide de chaque service.
- **Liens :** les 3 fiches + l'article Tubi existant.

### 4. Why Is Pluto TV Free? (22/12)
- **Angle :** expliquer le modèle économique (chaînes FAST financées par la pub, accord avec les studios) sans jargon. Répondre à la question exacte en première phrase.
- **À couvrir :** qui possède Pluto TV (Paramount), d'où vient l'argent, pourquoi les films sont anciens, ce que l'utilisateur paie réellement (son temps et ses données de visionnage).
- **Sources :** page « About » de Pluto TV, communiqués Paramount, page d'aide sur les pubs.
- **Liens :** `/services/pluto-tv/`, article comparatif du 21/12.

### 5. Tubi Free Movies and TV Shows (23/12)
- **Angle :** guide complet de la plateforme : inscription facultative, pubs, appareils, catalogue qui tourne, ce qui n'est pas disponible hors des États-Unis.
- **Ne pas refaire :** l'article « Best Movies on Tubi Right Now » existe, on ne republie pas de liste de titres.
- **Sources :** tubitv.com, centre d'aide Tubi, page appareils.
- **Liens :** `/services/tubi/`, `/blog/best-movies-on-tubi/`.

### 6. The Roku Channel Free Movies (24/12)
- **Angle :** le titre dit tout : on n'a pas besoin d'un boîtier Roku. Le service marche sur le web, mobile, Fire TV et Samsung TV. C'est l'angle que les concurrents ratent.
- **À couvrir :** compte Roku gratuit, pas de carte bancaire, catalogue, pubs, pays disponibles.
- **Sources :** therokuchannel.roku.com, support.roku.com.
- **Liens :** `/services/the-roku-channel/`, comparatif du 21/12.

### 7. Internet Archive Movies (25/12)
- **Angle :** la seule grande bibliothèque où l'on peut **télécharger** les films et les garder, légalement, parce qu'ils sont dans le domaine public.
- **À couvrir :** différence entre streaming et téléchargement, qualité variable, films muets et classiques, comment vérifier qu'un titre est bien dans le domaine public.
- **Sources :** archive.org/details/movies, page d'aide sur le droit d'auteur, page « About ».
- **Liens :** `/services/internet-archive/`, article du 12/01 sur le domaine public.

### 8. Plex Free Movies (26/12)
- **Angle :** test honnête. Plex est le service de la liste qui a fonctionné depuis la Pologne sans compte, ce qui en fait le choix par défaut hors des États-Unis.
- **À couvrir :** ce qui est gratuit vs Plex Pass, pubs, qualité, apps, limite géographique réelle.
- **Sources :** plex.tv/watch-free, page tarifs, page appareils.
- **Liens :** `/services/plex/`, article « best free streaming sites ».

### 9. Free Movies Without Signup (27/12)
- **Angle :** réponse honnête : presque tout est possible sans compte, sauf la watchlist et la reprise de lecture. Liste service par service, avec ce qui casse sans compte.
- **Sources :** pages d'aide « do I need an account » de Tubi, Roku, Pluto, Plex, YouTube.
- **Liens :** 4 fiches + article du 10/01.

### 10. Amazon Prime Instant Video Free Movies (28/12)
- **Angle :** KD 2, quasi personne ne travaille le sujet. Distinguer clairement : inclus avec Prime, gratuit avec pubs (Amazon a un catalogue gratuit), location payante.
- **Attention :** ne pas confondre Prime Video inclus et chaînes en supplément.
- **Sources :** amazon.com/primevideo, page d'aide « included with Prime », page Freevee/Amazon ads si elle existe encore.
- **Liens :** fiche Amazon si elle existe dans `services-extra.ts`, sinon l'annuaire.

### 11. Where to Watch a Movie Free (29/12)
- **Angle :** format récurrent. Une méthode en 4 étapes pour n'importe quel film, pas une liste de titres. C'est la page à mettre à jour chaque semaine.
- **À couvrir :** vérifier le pays, vérifier si le film est dans le domaine public, chercher sur les services gratuits, refuser les sites de streaming illégaux.
- **Sources :** JustWatch (pour la disponibilité légale), pages officielles des services.
- **Liens :** article pilier, 3 fiches.

### 12. Free Movie Apps for Smart TV (30/12)
- **Angle :** par système (Roku, Fire TV, Android TV/Google TV, Samsung, LG, iOS, Android) : quelle app, quel compte, quelles limites.
- **Sources :** fiches des stores officiels (Apple App Store, Google Play, Roku Channel Store) pour chaque app citée.
- **Liens :** 5 fiches.

### 13. How to Spot a Dangerous Free Streaming Site (31/12)
- **Angle :** sécurité concrète : 6 signaux (pas de mention légale, paiement par carte pour « débloquer », fenêtres pop-up, domaine changé souvent, pas de société identifiable, catalogue de films encore au cinéma).
- **Sources :** pages de la FTC sur les arnaques en ligne, page Google Safe Browsing.
- **Liens :** `/methodology/`, article du 17/01.

### 14. Why Tubi Is Not Available in Europe (01/01)
- **Angle :** expliquer le géoblocage et les droits territoriaux sans inciter au VPN. Donner les alternatives légales en Europe (Plex, Internet Archive, services locaux).
- **Sources :** centre d'aide Tubi sur les pays, page « About » Fox/Tubi.
- **Liens :** `/services/tubi/`, `/services/plex/`.

### 15. New Movies Streaming Free in January 2027 (02/01)
- **Angle :** mise à jour mensuelle. Séparer « gratuit avec pubs », « gratuit avec carte de bibliothèque » et « payant ». Aucun titre inventé : renvoyer aux pages « new arrivals » officielles.
- **Sources :** Tubi New Arrivals, Roku Channel New, Pluto TV New, Plex, Internet Archive.
- **Liens :** article « New Movies Streaming Now » existant + 4 fiches.

### 16. Sling Freestream (03/01)
- **Angle :** test avant achat : ce que Freestream donne sans abonnement Sling, et à partir de quand il faut payer.
- **Sources :** sling.com/freestream, page d'aide, page appareils.
- **Liens :** fiche `sling-freestream`, article comparatif.

### 17. Popcornflix (04/01)
- **Angle :** le « petit » service méconnu : catalogue de films indépendants, pas de compte, pubs. KD 17, prenable.
- **Sources :** popcornflix.com, page d'aide/FAQ officielle.
- **Liens :** fiche `popcornflix`, article pilier.

### 18. Fawesome TV (05/01)
- **Angle :** le service qui explose (+200 % dans Trends) avec un site minimaliste. Expliquer pourquoi il monte et ce qu'il contient vraiment.
- **Sources :** fawesome.tv, page « About », stores d'applications.
- **Liens :** fiche `fawesome`, article du 06/01 sur Xumo.

### 19. Xumo Play (06/01)
- **Angle :** le service préinstallé sur les TV Comcast/Charter et souvent oublié. Où le trouver selon son appareil.
- **Sources :** xumo.com, page d'aide, stores.
- **Liens :** fiche `xumo-play`, article du 16/01 sur Samsung TV Plus.

### 20. How Many Ads per Hour (07/01)
- **Angle :** mesure réelle, service par service, avec la méthode (minutage sur un épisode ou un film). Si la mesure n'est pas faite, on l'annonce comme estimation et on explique la méthode.
- **Sources :** aucune source officielle ne publie ce chiffre : c'est un test maison, à documenter honnêtement.
- **Liens :** 5 fiches.

### 21. SVOD vs AVOD (08/01)
- **Angle :** vocabulaire expliqué simplement, avec un tableau : qui paie, qui voit des pubs, exemples de services.
- **Sources :** définitions des services eux-mêmes, pas de Wikipedia seul.
- **Liens :** article pilier, article du 07/01.

### 22. Build One Watchlist (09/01)
- **Angle :** tutoriel pratique : comment retrouver ses films sur 3 services différents, ce qui se synchronise et ce qui ne se synchronise pas.
- **Sources :** pages d'aide « watchlist » de Tubi, Roku, Pluto, Plex.
- **Liens :** 4 fiches.

### 23. Watch Without an Account (10/01)
- **Angle :** par appareil (téléphone, TV, PC) : ce qui marche sans compte et ce qui bloque. Très proche du 27/12 mais orienté appareils, pas inscription.
- **Sources :** pages d'aide des services, stores.
- **Liens :** article du 27/12, 3 fiches.

### 24. 500 Free Movies on YouTube (11/01)
- **Angle :** d'où vient ce chiffre, ce qu'il cache (rotation, pays, titres retirés). Complément de l'article du 18/12, sans le répéter.
- **Sources :** YouTube Movies & TV, aide Google, guide Rotten Tomatoes.
- **Liens :** `/blog/best-free-movies-on-youtube/`, `/services/youtube-free-movies/`.

### 25. Public Domain Movies (12/01)
- **Angle :** ce que « domaine public » veut dire, comment le vérifier, où télécharger légalement, et pourquoi les copies YouTube ne sont pas toujours libres.
- **Sources :** archive.org, Copyright.gov (durées de protection), page d'aide Internet Archive.
- **Liens :** `/services/internet-archive/`, article du 25/12.

### 26. Tubi Free Movies: The 2027 Guide (13/01)
- **Angle :** page pilier Tubi, plus complète que l'article existant : inscription, pubs, appareils, pays, catalogue, alternatives. C'est la page qui doit ranker sur « tubi free movies ».
- **Attention :** ne pas dupliquer « Best Movies on Tubi Right Now » ni « Tubi Free Movies and TV Shows » : ici, c'est le guide de référence, pas une liste.
- **Sources :** tubitv.com, aide Tubi, Fox/Tubi communiqués.
- **Liens :** les deux articles Tubi existants + fiche.

### 27. Hoopla and Kanopy (14/01)
- **Angle :** gratuit avec une carte de bibliothèque américaine. Expliquer l'inscription, les quotas mensuels, les appareils, et pourquoi ça ne marche pas avec une carte française.
- **Sources :** hoopladigital.com, kanopy.com, pages d'aide des bibliothèques partenaires.
- **Liens :** article pilier, fiche Hoopla si présente.

### 28. Why Are Free Streaming Sites Free? (15/01)
- **Angle :** le modèle publicitaire expliqué avec des chiffres publics (CPM, revenus FAST) sans inventer. Comparer avec le modèle SVOD.
- **Sources :** rapports publics des groupes (Paramount, Fox, Roku), pages « advertisers » des services.
- **Liens :** article du 22/12 (Pluto), article du 08/01 (SVOD vs AVOD).

### 29. Samsung TV Plus (16/01)
- **Angle :** le service gratuit préinstallé sur les TV Samsung, souvent sans compte. Chaînes, films, limites, pays.
- **Sources :** samsung.com/tvplus, page d'aide Samsung.
- **Liens :** fiche `samsung-tv-plus`, article du 06/01.

### 30. The Four-Rule Test (17/01)
- **Angle :** la méthodologie du site, rendue publique : domaine officiel, lecture depuis le site officiel, pas de torrent ni de miroir, légalité confirmée sur une page officielle. C'est la page qui justifie la confiance (E-E-A-T).
- **Sources :** `/methodology/`, pages légales des services.
- **Liens :** `/methodology/`, article du 31/12.

### 31. Month One Report (18/01)
- **Angle :** bilan transparent : articles publiés, pages indexées, premières requêtes Search Console, ce qui a marché, ce qui est reporté. Aucun chiffre inventé : si la donnée manque, le dire.
- **Sources :** Search Console, Bing Webmaster, données OpenSEO.
- **Liens :** articles piliers.

---

## 7. Suivi des publications

Statut à mettre à jour après chaque publication. `⬜ à publier` / `✅ publié` / `⚠️ reporté`.

| # | Date prévue | Slug | Statut | Date réelle | URL |
|---:|---|---|---|---|---|
| 1 | 19/12/2026 | best-free-streaming-sites | ✅ publié | 19/12/2026 | /blog/best-free-streaming-sites/ |
| 2 | 20/12/2026 | best-streaming-sites | ✅ publié | 20/12/2026 | /blog/best-streaming-sites/ |
| 3 | 21/12/2026 | tubi-vs-pluto-tv-vs-roku | ✅ publié | 21/12/2026 | /blog/tubi-vs-pluto-tv-vs-roku/ |
| 4 | 22/12/2026 | why-is-pluto-tv-free | ✅ publié | 22/12/2026 | /blog/why-is-pluto-tv-free/ | |
| 5 | 23/12/2026 | tubi-free-movies-and-tv-shows | ✅ publié | 23/12/2026 | /blog/tubi-free-movies-and-tv-shows/ |
| 6 | 24/12/2026 | roku-channel-free-movies | ⬜ à publier | | |
| 7 | 25/12/2026 | internet-archive-movies | ⬜ à publier | | |
| 8 | 26/12/2026 | plex-free-movies | ⬜ à publier | | |
| 9 | 27/12/2026 | free-movies-without-signup | ⬜ à publier | | |
| 10 | 28/12/2026 | amazon-prime-free-movies | ⬜ à publier | | |
| 11 | 29/12/2026 | where-to-watch-a-movie-free | ⬜ à publier | | |
| 12 | 30/12/2026 | free-movie-apps-smart-tv | ⬜ à publier | | |
| 13 | 31/12/2026 | how-to-spot-dangerous-streaming-site | ⬜ à publier | | |
| 14 | 01/01/2027 | why-tubi-not-in-europe | ⬜ à publier | | |
| 15 | 02/01/2027 | new-movies-january-2027 | ⬜ à publier | | |
| 16 | 03/01/2027 | sling-freestream-test | ⬜ à publier | | |
| 17 | 04/01/2027 | popcornflix-free-movies | ⬜ à publier | | |
| 18 | 05/01/2027 | fawesome-tv | ⬜ à publier | | |
| 19 | 06/01/2027 | xumo-play | ⬜ à publier | | |
| 20 | 07/01/2027 | free-streaming-ads-per-hour | ⬜ à publier | | |
| 21 | 08/01/2027 | svod-vs-avod | ⬜ à publier | | |
| 22 | 09/01/2027 | build-a-watchlist | ⬜ à publier | | |
| 23 | 10/01/2027 | watch-free-movies-without-account | ⬜ à publier | | |
| 24 | 11/01/2027 | 500-free-movies-on-youtube | ⬜ à publier | | |
| 25 | 12/01/2027 | public-domain-movies | ⬜ à publier | | |
| 26 | 13/01/2027 | tubi-free-movies-2027 | ⬜ à publier | | |
| 27 | 14/01/2027 | hoopla-kanopy-library-streaming | ⬜ à publier | | |
| 28 | 15/01/2027 | why-free-streaming-sites-are-free | ⬜ à publier | | |
| 29 | 16/01/2027 | samsung-tv-plus | ⬜ à publier | | |
| 30 | 17/01/2027 | legal-free-streaming-four-rule-test | ⬜ à publier | | |
| 31 | 18/01/2027 | month-one-report | ⬜ à publier | | |

---

## 8. Après les 31 articles

- **Re-vérification des 116 fiches** : 4 fiches par jour en rotation, en commençant par Tubi, Roku, Fawesome, Xumo, Hoopla, Popcornflix (les services qui montent dans Trends). Mettre à jour la date de vérification seulement après un vrai test.
- **Format récurrent** « Where to Watch [film] » : un nouvel épisode par semaine, à partir du 29/12.
- **Bilan mensuel** : Search Console + Bing, le 18 de chaque mois.
- **Objectif de trafic** au mois 3 : 2 600 (prudent) à 8 400 (réaliste) visites/mois, 27 500 en optimiste, à réévaluer avec les vraies données de Search Console.

---

## 9. Estimations de trafic révisées (18/12/2026)

Modèle : taux de clic par position (environ 25 % en 1re position, 10 % en top 3, 1 à 2 % en bas de page 1) appliqué aux volumes. Les volumes AITDK sont globaux (34 % États-Unis), les volumes OpenSEO sont US. À réévaluer avec Search Console.

```chart
type: line
title: Trafic mensuel estimé après ajout de « best streaming sites » (visites/mois)
unit: visites
Mois,Prudent,Réaliste,Optimiste
1,50,300,800
2,850,3650,9700
3,2600,8400,27500
```

| Source de trafic (mois 3) | Prudent | Réaliste | Optimiste |
|---|---:|---:|---:|
| Mots-clés faciles (KD ≤ 12) | 800 | 2 500 | 5 000 |
| Longue traîne des 116 fiches | 1 000 | 3 000 | 7 000 |
| Tubi (823 000, si page 1 basse) | 500 | 1 500 | 8 000 |
| Format « où regarder [film] » | 200 | 1 000 | 5 000 |
| **best streaming sites** (62 530 global, CPC 1,91 $) | 100 | 400 | 2 500 |
| **Total mois 3** | **2 600** | **8 400** | **27 500** |

- **Pourquoi +400 seulement en réaliste :** le domaine est jeune et la requête est commerciale. En page 2, 0,5 % de clic sur 62 500 recherches donne environ 300 visites ; la vraie hausse viendrait d'une page 1, d'où l'écart avec l'optimiste.
- **Ce que ça change vraiment :** le CPC de 1,91 $ signale une intention d'achat forte, donc un trafic plus rentable par visite que les requêtes « free movies » (CPC 0,84 $).
- **Non mesuré :** la difficulté (KD) de « best streaming sites » n'apparaît pas dans la capture AITDK. Le premier bilan Search Console, dans deux semaines, affinera la position réelle.

# Annuaire Free Movie Websites, en Astro

Annuaire vérifié de services légaux et gratuits pour regarder des films aux États-Unis, avec un blog. Construit avec Astro, aucune base de données requise pour la version 1.

## Lancer le site en local

```bash
npm install
npm run dev
```

Puis ouvre http://localhost:4321

## Compiler pour la mise en ligne

```bash
npm run build
npm run preview
```

Le dossier `dist` contient le site statique prêt à héberger sur Netlify, Vercel, Cloudflare Pages ou tout hébergeur de fichiers statiques.

## Ajouter un service dans l'annuaire

1. Ouvre `src/data/services.ts`.
2. Copie un bloc service existant et change toutes les valeurs : slug (sans accents, en minuscules), nom, lien officiel, modèle, catalogue, accès, publicité, points forts et étapes.
3. La fiche publique est créée automatiquement à l'adresse `/services/<slug>/`.
4. Les filtres de la page annuaire utilisent les champs `catalogFilter` et `accessFilter`.
5. Ne passe le statut en test réel qu'après ton test terrain complet.

## Ajouter un article de blog

1. Ouvre `src/data/posts.ts`.
2. Copie un bloc article existant : slug, titre, résumé, date, temps de lecture, mot-clé suivi et blocs de contenu.
3. La page publique est créée automatiquement à l'adresse `/blog/<slug>/`.
4. Pour lier un article à une fiche service, renseigne `serviceSlug` avec le slug du service.

## Avant la mise en ligne publique

- Tester chaque service à la main et mettre à jour les champs d'accès, de publicité et de statut.
- Remplacer `https://example.com` dans `astro.config.mjs` par ton vrai domaine.
- Remplacer `hello@example.com` par ton vrai email de contact dans `src/layouts/BaseLayout.astro`, `src/pages/legal.astro` et les liens de signalement des fiches.
- Faire relire la page `/legal/` et l'adapter à tes outils réels d'analytics et de cookies.
- Brancher Google Search Console et Bing Webmaster Tools sur le domaine final.

## Structure

- `src/data/services.ts` : les fiches services de l'annuaire
- `src/data/posts.ts` : les articles du blog
- `src/pages/` : les pages du site, dont l'accueil pilier, `/services/` et `/blog/`
- `src/components/ServiceCard.astro` : la carte réutilisée dans l'accueil et l'annuaire
- `src/layouts/BaseLayout.astro` : en-tête, pied de page et styles globaux

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO avant mise en ligne : remplacer par ton vrai domaine, par exemple https://tondomaine.com
export default defineConfig({
  site: 'https://freemoviewebsiteslist.com',
  integrations: [sitemap()],
});

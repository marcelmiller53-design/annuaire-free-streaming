import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(process.cwd(), 'dist');
copyFileSync(join(root, 'sitemap-index.xml'), join(root, 'sitemap.xml'));

import type { PostBlock } from '../data/posts';

export type FaqItem = { q: string; a: string };

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Version texte d'un paragraphe, sans balisage Markdown, pour les données structurées. */
export function plainInline(text: string): string {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1').replace(/\s+/g, ' ').trim();
}

/**
 * Rend le mini-Markdown des articles : liens [libellé](/chemin/ ou https://…).
 * Tout le reste est échappé avant insertion, donc aucun HTML brut n'est accepté.
 */
export function renderInline(text: string): string {
  return escapeHtml(text).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g, (_match, label: string, url: string) => {
    const external = /^https?:\/\//.test(url);
    return `<a href="${url}"${external ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
  });
}

export function isFaqHeading(text: string): boolean {
  return /^(frequently asked questions|faq)$/i.test(text.trim());
}

/**
 * Construit les questions/réponses réellement visibles d'un article :
 * - liste d'éléments « Q: … A: … » ;
 * - ou paragraphes commençant par une question suivie de sa réponse.
 * Une seule source : le contenu affiché au lecteur, pour que la FAQ balisée corresponde au texte visible.
 */
export function extractFaqs(blocks: PostBlock[]): FaqItem[] {
  const faqs: FaqItem[] = [];
  let inFaq = false;
  for (const block of blocks) {
    if (block.type === 'heading') {
      inFaq = isFaqHeading(block.text);
      continue;
    }
    if (!inFaq) continue;
    if (block.type === 'list') {
      for (const item of block.items) {
        const match = item.match(/^Q:\s*(.+?)\s+A:\s*(.+)$/s);
        if (match) faqs.push({ q: plainInline(match[1]), a: plainInline(match[2]) });
      }
    } else if (block.type === 'paragraph') {
      const text = block.text.trim();
      const mark = text.indexOf('?');
      if (mark > 0) {
        const q = text.slice(0, mark + 1).trim();
        const a = text.slice(mark + 1).trim();
        if (q.length <= 220 && a.length > 0) faqs.push({ q: plainInline(q), a: plainInline(a) });
      }
    }
  }
  return faqs;
}

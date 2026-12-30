import DOMPurify from 'dompurify';
import { useMemo } from 'react';

export interface TocItem {
  id: string;
  text: string;
}

export function parseRichContent(rawHtml: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  let idx = 0;

  // Inject deterministic anchor IDs on <h2> elements before sanitization
  const withIds = rawHtml.replace(/<h2([^>]*)>(.*?)<\/h2>/gi, (_match, attrs, inner) => {
    const plain = String(inner).replace(/<[^>]+>/g, '').trim();
    idx += 1;
    const id = `section-${idx}`;
    if (plain) toc.push({ id, text: plain });
    return `<h2 id="${id}"${attrs}>${inner}</h2>`;
  });

  const html = DOMPurify.sanitize(withIds, {
    ALLOWED_TAGS: [
      'h2', 'h3', 'h4', 'p', 'br', 'strong', 'em', 'b', 'i', 'u',
      'ul', 'ol', 'li', 'blockquote', 'a', 'table', 'thead', 'tbody',
      'tr', 'th', 'td', 'div', 'span', 'hr', 'sup', 'sub',
    ],
    ALLOWED_ATTR: ['id', 'class', 'href', 'target', 'rel', 'dir'],
    ADD_ATTR: ['target'],
  });

  return { html, toc };
}

export function RichContent({ html }: { html: string }) {
  const clean = useMemo(() => parseRichContent(html).html, [html]);
  return <div className="article-prose" dangerouslySetInnerHTML={{ __html: clean }} />;
}

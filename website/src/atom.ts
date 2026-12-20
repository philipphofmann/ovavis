import { SITE } from './i18n';
import { copy, formatDate, released, type Lang } from './roadmap';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function atomFeed(lang: Lang): string {
  const c = copy[lang];
  const updated = released[0].date + 'T00:00:00Z';
  const entries = released.map((r) => {
    const html = '<ul>' + r.items.map((i) => '<li><strong>' + esc(i[lang].t) + '</strong> ' + esc(i[lang].d) + '</li>').join('') + '</ul>';
    return `  <entry>
    <id>tag:ovavis.com,${r.date}:updates:${lang}</id>
    <title>${esc(c.feedIntro + ' ' + formatDate(r.date, lang))}</title>
    <updated>${r.date}T00:00:00Z</updated>
    <link rel="alternate" type="text/html" hreflang="${lang}" href="${SITE + c.path}#d${r.date}" />
    <content type="html">${esc(html)}</content>
  </entry>`;
  });
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${lang}">
  <id>tag:ovavis.com,2026-12-20:updates:${lang}</id>
  <title>${esc(c.feedTitle)}</title>
  <updated>${updated}</updated>
  <link rel="self" type="application/atom+xml" href="${SITE + c.feedPath}" />
  <link rel="alternate" type="text/html" href="${SITE + c.path}" />
  <author><name>Ovavis</name></author>
${entries.join('\n')}
</feed>
`;
}

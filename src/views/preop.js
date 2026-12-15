// B4 pre-op aid (#/preop): the headings of the hospital's pre-anaesthetic consultation chart, the ASA classes and the
// fasting times, word for word (content/sites/<id>/preop/preop.json). Nothing is entered or saved.
import { t } from '../i18n.js';
import { esc } from '../util.js';
import { preop } from '../content.js';

export function preopPage() {
  const P = preop;
  if (!P) return `<p>${esc(t('notFound'))}</p>`;
  const list = (items) => (items.length ? `<ul class="adm-l">${items.map((i) => `<li>☐ ${esc(i)}</li>`).join('')}</ul>` : '');
  return `<h1 class="page">${esc(P.title)}</h1><p class="meds-warn">${esc(P.note)}</p>
    <section class="pre-fast"><h2 class="about-h">${esc(P.fasting.title)}</h2><ul class="proto-l">${P.fasting.items.map((i) => `<li><b>${esc(i)}</b></li>`).join('')}</ul></section>
    ${P.groups.map((g) => `<h2 class="about-h">${esc(g.title)}</h2>${list(g.items)}`).join('')}
    <h2 class="about-h">ASA</h2><table class="enf-t"><tbody>${P.asa.map((a) => `<tr><th><b>${esc(a.class)}</b></th><td class="pre-asa">${esc(a.text)}</td></tr>`).join('')}</tbody></table>
    <p class="note">${esc(t('meds.source', { source: P.source }))}</p>`;
}

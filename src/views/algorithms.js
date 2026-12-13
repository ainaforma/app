import { t } from '../i18n.js';
import { esc } from '../util.js';
import { algorithms, algorithm, site, pdfFile } from '../content.js';
import { algoCard, miniChev, labelHtml } from '../components/algo-card.js';
import { release } from '../release.js';

export function algorithmsList() {
  const items = algorithms.map((a) => `<a class="idx" href="#/algo/${esc(a.id)}">${miniChev(a.order, 'ink')}
    <span class="idx-t"><b>${esc(a.title)}</b><small>${a.blocks.map((b) => labelHtml(b.label)).join(' › ')}</small></span></a>`).join('');
  // The printable PDF exists only for editions that have one (public/algorithmes-<edition>.pdf).
  const pdf = pdfFile ? `<p><a class="btn" style="margin-top:16px;width:100%" href="${import.meta.env.BASE_URL}${esc(pdfFile)}" download>${esc(t('print.download'))}</a></p>` : '';
  return `<h1 class="page">${esc(t('algos.title'))}</h1><div class="idx-list">${items}</div>${pdf}`;
}

// ?kg=18 (from the end of a paediatric simulation) shows the per-kg doses for that weight.
export function algorithmPage(id, params) {
  const a = algorithm(id);
  if (!a) return `<p>${esc(t('notFound'))}</p>`;
  const kg = parseFloat(params.get('kg'));
  return algoCard(a, kg > 0 ? { child: true, weightKg: kg } : null);
}

// #/imprimer: all algorithms, one A4 page each, laid out like the original poster. Source of the PDF.
export function printPage() {
  const date = release.date ? release.date.split('-').reverse().slice(1).join('/') : '';
  const pages = algorithms.map((a) => `<div class="sheet">
      <div class="print-top print-only"><span>${esc(t('print.dept'))} - <i>${esc(t('print.deptSub'))}</i></span><span>${esc(site.hospital || '')}</span></div>
      ${algoCard(a, null)}
      <p class="print-foot print-only">${esc(t('print.foot', { date }))}</p>
    </div>`).join('');
  return `<p class="no-print"><button class="btn primary" style="width:100%" onclick="window.print()">${esc(t('print.button'))}</button></p>${pages}`;
}

// Shrink each page's text a little at a time until it fits its A4 sheet (never below 8.5 pt).
// Sets data-overflow="1" on any page that still doesn't fit, so the PDF script can refuse it.
export function fitSheets(root) {
  root.querySelectorAll('.sheet').forEach((sh) => {
    let pt = 11.5;
    const over = () => sh.scrollHeight > sh.clientHeight + 1;
    sh.style.fontSize = pt + 'pt';
    while (over() && pt > 8.5) { pt -= 0.25; sh.style.fontSize = pt + 'pt'; }
    sh.dataset.overflow = over() ? '1' : '0';
    sh.dataset.pt = pt;
  });
  document.documentElement.dataset.sheetsReady = '1';
}

// B2 children's card (#/enfant?p=10): the hospital's paediatric sheet, one weight column at a time.
// The values are the sheet's own (content/sites/<id>/enfant/carte.json): nothing is calculated here.
import { t } from '../i18n.js';
import { esc } from '../util.js';
import { enfant } from '../content.js';

const kgLabel = (w) => String(w).replace('.', ',') + ' kg';

export function enfantPage(params) {
  const C = enfant;
  if (!C) return `<p>${esc(t('notFound'))}</p>`;
  const p = parseFloat(String(params.get('p') || '').replace(',', '.'));
  const i = C.weights.indexOf(p);
  const bands = C.weights.map((w, j) => `<a class="enf-band${j === i ? ' on' : ''}" href="#/enfant?p=${w}">${esc(kgLabel(w))}</a>`).join('');
  const card = i < 0 ? `<p class="meds-need">${esc(t('enfant.choose'))}</p>` : `
    <article class="enf-card">
      <header class="enf-head"><b>${esc(C.title)}</b><span class="enf-kg">${esc(kgLabel(C.weights[i]))}</span></header>
      ${C.groups.map((g) => `<h2 class="about-h">${esc(g.title)}</h2>
        <table class="enf-t"><tbody>${g.rows.map((r) => {
          const v = r.values[i];
          return `<tr><th>${esc(r.label)}${r.perKg ? `<small>${esc(r.perKg)}</small>` : ''}</th>
            <td>${v ? `<b>${esc(v)}</b>${r.unit && v !== '-' && v !== 'X' && v !== '✓' ? ' ' + esc(r.unit) : ''}` : '—'}</td></tr>`;
        }).join('')}</tbody></table>`).join('')}
      <p class="note">${esc(t('meds.source', { source: C.source }))} ${esc(t('enfant.note'))}</p>
    </article>
    <div class="btns noprint"><button type="button" class="btn" onclick="window.print()">${esc(t('enfant.print'))}</button></div>`;
  return `<h1 class="page noprint">${esc(t('enfant.title'))}</h1>
    <p class="meds-warn noprint">${esc(t('enfant.warn'))}</p>
    <nav class="enf-bands noprint" aria-label="${esc(t('enfant.weight'))}">${bands}</nav>
    ${card}
    <details class="meds-sheet noprint"><summary>${esc(t('meds.sheet'))}</summary>${fullTable(C, i)}</details>`;
}

function fullTable(C, here) {
  return `<div class="meds-scroll"><table class="meds-full enf-full"><thead><tr><th></th><th>${esc(t('enfant.unit'))}</th><th>${esc(t('enfant.perKg'))}</th>
    ${C.weights.map((w, j) => `<th${j === here ? ' class="here"' : ''}>${esc(kgLabel(w))}</th>`).join('')}</tr></thead><tbody>
    ${C.groups.map((g) => `<tr><th colspan="${C.weights.length + 3}" class="enf-g">${esc(g.title)}</th></tr>` + g.rows.map((r) => `<tr><th>${esc(r.label)}</th><td>${esc(r.unit || '')}</td><td>${esc(r.perKg || '')}</td>${r.values.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')).join('')}
    </tbody></table></div>`;
}

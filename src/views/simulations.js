import { t } from '../i18n.js';
import { esc } from '../util.js';
import { scenarios, algorithm } from '../content.js';
import { load } from '../store.js';
import { miniChev } from '../components/algo-card.js';

export function simulationsList() {
  const progress = load('progress', {});
  const items = scenarios.map((s) => {
    const a = algorithm(s.algorithm), p = progress[s.id];
    return `<a class="idx" href="#/sim/${esc(s.id)}">${miniChev(a ? a.order : '?')}
      <span class="idx-t"><b>${esc(a ? a.title : s.algorithm)}</b><small>${esc(s.title)} · ${esc(s.patient.label)}, ${esc(s.patient.weightKg)} kg</small></span>
      <span class="idx-s ${p ? 'done' : ''}">${p ? `${p.best}/${p.total}` : esc(t('home.simulate'))}</span></a>`;
  }).join('');
  return `<h1 class="page">${esc(t('sims.title'))}</h1>
    <div class="idx-list">${items || `<p>${esc(t('sims.none'))}</p>`}</div>`;
}

import { t } from '../i18n.js';
import { esc } from '../util.js';
import { scenarios, algorithm } from '../content.js';
import { load } from '../store.js';

export function simulationsList() {
  const progress = load('progress', {});
  const items = scenarios.map((s) => {
    const a = algorithm(s.algorithm), p = progress[s.id];
    const status = p ? t('sims.done', { score: p.best, total: p.total }) : t('sims.notDone');
    return `<a class="row" href="#/sim/${esc(s.id)}">
      <span><b>${esc(a ? a.title : s.algorithm)}</b><small>${esc(s.title)}</small></span>
      <em class="${p ? 'ok' : ''}">${esc(status)}</em></a>`;
  }).join('');
  return `<h1 class="page">${esc(t('sims.title'))}</h1>
    <div class="list">${items || `<p>${esc(t('sims.none'))}</p>`}</div>`;
}

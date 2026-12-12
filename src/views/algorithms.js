import { t } from '../i18n.js';
import { esc } from '../util.js';
import { algorithms, algorithm } from '../content.js';
import { algoCard } from '../components/algo-card.js';

export function algorithmsList() {
  const items = algorithms.map((a) => `<a class="row" href="#/algo/${esc(a.id)}"><span><b>${esc(a.title)}</b>
    <small>${a.blocks.map((b) => esc(b.label)).join(' · ')}</small></span></a>`).join('');
  return `<h1 class="page">${esc(t('algos.title'))}</h1><div class="list">${items}</div>`;
}

// ?kg=18 (from the end of a paediatric simulation) shows the per-kg doses for that weight.
export function algorithmPage(id, params) {
  const a = algorithm(id);
  if (!a) return `<p>${esc(t('notFound'))}</p>`;
  const kg = parseFloat(params.get('kg'));
  const patient = kg > 0 ? { child: true, weightKg: kg } : null;
  return algoCard(a, patient);
}

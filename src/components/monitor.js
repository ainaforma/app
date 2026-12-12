import { t } from '../i18n.js';
import { monitorSettings as S } from '../content.js';

// level: 0 normal, 1 amber, 2 red, from the thresholds in content/monitor.json
function level(key, v) {
  const s = S[key]; if (!s || v == null) return 0;
  if (s.low && v <= s.low[1]) return 2;
  if (s.high && v >= s.high[1]) return 2;
  if (s.low && v <= s.low[0]) return 1;
  if (s.high && v >= s.high[0]) return 1;
  return 0;
}
const CLS = ['', 'warn', 'alarm'];

export function monitorHtml(show, v) {
  const tiles = show.map((k) => {
    if (k === 'bp') return `<div class="vt bp ${CLS[level('sys', v.sys)]}"><b>${t('monitor.bp')}</b><span>${v.sys}/${v.dia}</span><i>mmHg</i></div>`;
    const unit = { hr: '/min', spo2: '%', etco2: 'mmHg' }[k];
    return `<div class="vt ${k} ${CLS[level(k, v[k])]}"><b>${t('monitor.' + k)}</b><span>${v[k]}</span><i>${unit}</i></div>`;
  });
  const cols = show.map((k) => (k === 'bp' ? '1.75fr' : '1fr')).join(' ');
  return `<div class="monitor" style="grid-template-columns:${cols}" role="status" aria-live="polite">${tiles.join('')}</div>`;
}

// B1 drug calculator (#/calculs): the hospital's own sheets, with the patient's weight applied.
// Every number shown comes from content/sites/<id>/medicaments/; src/meds.js only does the arithmetic.
import { t } from '../i18n.js';
import { esc } from '../util.js';
import { medicaments } from '../content.js';
import { rateRows, inTable, calcItem, decimals } from '../meds.js';

const nf = (d = 2) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: d });
const n = (x, d = 2) => nf(d).format(x);
const range = ([a, b], d) => (a === b ? n(a, d) : `${n(a, d)}–${n(b, d)}`);

// The weight is kept only while the page is open (never stored: a weight from yesterday's patient is a danger).
let kg = null;
const chosen = {};          // drug id → preparation id

export function medsIndex() {
  const M = medicaments;
  if (!M) return `<p>${esc(t('notFound'))}</p>`;
  const toc = [
    ...(M.perfusions ? M.perfusions.drugs.map((d) => [d.id, d.title]) : []),
    ...(M.reanimation ? [['rea', M.reanimation.title]] : []),
    ...(M.fentanyl ? [['fentanyl', M.fentanyl.title]] : [])
  ];
  return `<h1 class="page">${esc(t('meds.title'))}</h1>
    <p class="meds-warn">${esc(t('meds.warn'))}</p>
    <label class="meds-kg">${esc(t('meds.weight'))}
      <input id="meds-kg" type="number" inputmode="decimal" min="0" max="200" step="0.1" value="${kg ?? ''}" autocomplete="off"> kg</label>
    <nav class="meds-toc">${toc.map(([id, title]) => `<a href="#/calculs" data-goto="m-${esc(id)}">${esc(title)}</a>`).join('')}</nav>
    <div id="meds-body"></div>`;
}

function body() {
  const M = medicaments;
  return [
    ...(M.perfusions ? M.perfusions.drugs.map((d) => perfusion(d, M.perfusions)) : []),
    M.reanimation ? protocol('rea', M.reanimation) : '',
    M.fentanyl ? protocol('fentanyl', M.fentanyl) : ''
  ].join('');
}

// ---------- infusions: the dilution tables ----------

function perfusion(d, P) {
  const prep = d.preparations.find((p) => p.id === chosen[d.id]) || d.preparations[0];
  const choice = d.preparations.map((p) => `<button type="button" class="meds-prep${p === prep ? ' on' : ''}" data-drug="${esc(d.id)}" data-prep="${esc(p.id)}">
    <b>${esc(t('meds.route.' + p.route))}</b><small>${esc(n(p.mg))} mg / ${esc(n(p.ml))} ml</small></button>`).join('');
  let rows;
  if (!(kg > 0)) rows = `<p class="meds-need">${esc(t('meds.needWeight'))}</p>`;
  else if (!inTable(prep, kg)) rows = `<p class="meds-need">${esc(t('meds.outOfTable', { min: Math.min(...prep.kg), max: Math.max(...prep.kg) }))}</p>`;
  else {
    const rr = rateRows(prep, kg), sheet = rr[0].fromSheet, dp = decimals(prep);
    rows = `<p class="meds-how">${esc(t(sheet ? 'meds.fromSheet' : 'meds.calculated', { kg: n(kg, 1), mcg: n(prep.mg * 1000 / prep.ml) }))}</p>
      <table class="meds-rate"><thead><tr><th>${esc(d.unit)}</th><th>ml/h</th>${prep.route === 'serum' ? `<th>${esc(t('meds.perDay'))}</th>` : ''}</tr></thead>
      <tbody>${rr.map((r) => `<tr><td>${esc(n(r.dose))}</td><td><b>${esc(n(r.mlh, dp))}</b></td>${prep.route === 'serum' ? `<td>${esc(n(r.litresPerDay, 1))} L</td>` : ''}</tr>`).join('')}</tbody></table>`;
  }
  return `<section class="meds-sec" id="m-${esc(d.id)}"><h2 class="about-h">${esc(d.title)}</h2>
    <p>${esc(d.ampoule)}<br>${esc(d.doses)}<br>${esc(d.start)}</p>
    <div class="meds-preps">${choice}</div>
    <p class="meds-label"><b>${esc(prep.label)}</b><br>${esc(prep.ampoules)}</p>
    ${rows}
    ${prep.after ? `<p class="meds-after">${esc(prep.after)}</p>` : ''}
    <details class="meds-sheet"><summary>${esc(t('meds.sheet'))}</summary>${sheetTable(prep, d.unit)}</details>
    <p class="note">${esc(t('meds.source', { source: P.source }))}</p></section>`;
}

// The sheet's table as printed, with its colours and legend (perfuser tables only).
function sheetTable(prep, unit) {
  const hex = (f) => (/^[0-9A-F]{6}$/i.test(f) ? '#' + f : null);
  const ink = (f) => { const h = hex(f); if (!h) return ''; const v = parseInt(f, 16), l = 0.3 * (v >> 16) + 0.59 * ((v >> 8) & 255) + 0.11 * (v & 255); return l < 140 ? '#fff' : '#1c1a17'; };
  const cell = (v, f) => `<td${f && hex(f) ? ` style="background:${hex(f)};color:${ink(f)}"` : ''}>${esc(n(v, 3))}</td>`;
  const col = prep.kg.indexOf(kg);
  return `<div class="meds-scroll"><table class="meds-full"><thead><tr><th>${esc(unit)} \\ kg</th>${prep.kg.map((k, i) => `<th${i === col ? ' class="here"' : ''}>${k}</th>`).join('')}</tr></thead>
    <tbody>${prep.rows.map((r) => `<tr><th>${esc(n(r.dose))}</th>${r.mlh.map((v, i) => cell(v, r.fill && r.fill[i])).join('')}</tr>`).join('')}</tbody></table></div>
    ${prep.legend ? `<ul class="meds-legend">${prep.legend.map((l) => `<li><i style="background:#${esc(l.fill)}"></i>${esc(l.text)}</li>`).join('')}</ul>` : ''}`;
}

// ---------- protocols: text, then the doses for the weight ----------

function protocol(id, P) {
  const calc = (sid) => (P.calc || []).filter((c) => c.section === sid).map(calcLine).join('');
  return `<section class="meds-sec" id="m-${esc(id)}"><h2 class="about-h">${esc(P.title)}</h2>
    ${P.warning ? `<p class="meds-warn"><b>${esc(P.warning)}</b></p>` : ''}
    ${P.sections.map((x) => `<h3 class="meds-h3">${esc(x.title)}${x.page ? ` <small>p.${x.page}</small>` : ''}</h3>
      ${calc(x.id) ? `<ul class="meds-calc">${calc(x.id)}</ul>` : ''}
      <ul class="proto-l">${x.fr.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
      <details class="proto-en"><summary>${esc(t(P.translated ? 'meds.original' : 'meds.english'))} : ${esc(x.en_title)}</summary>
        <ul class="proto-l">${x.en.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></details>`).join('')}
    <p class="note">${esc(t(P.translated ? 'meds.sourceTranslated' : 'meds.source', { source: P.source }))}</p></section>`;
}

function calcLine(c) {
  const per = c.time ? '/h' : '';
  const r = calcItem(c, kg);
  const asked = `${range([c.lo, c.hi ?? c.lo])} ${c.unit}${c.per === 'kg' ? '/kg' : ''}${per}`;
  if (!r) return `<li><b>${esc(c.label)}</b> : ${esc(asked)} — <span class="meds-need">${esc(t('meds.needWeight'))}</span></li>`;
  const parts = [];
  if (c.per === 'kg') parts.push(`${asked} × ${n(kg, 1)} kg = <b>${esc(range(r.amount))} ${esc(c.unit)}${per}</b>`);
  else parts.push(`<b>${esc(asked)}</b>`);
  if (c.unit !== 'ml' && r.ml) parts.push(`<b>${esc(range(r.ml))} ml${per}</b>`);
  const mix = r.parts.map((p) => `${esc(p.label)} ${esc(range(p.amount))} ${esc(p.unit)}${per}`).join(' + ');
  if (mix) parts.push(mix);
  return `<li><b>${esc(c.label)}</b> : ${parts.join(' = ')}${c.every ? ' ' + esc(c.every) : ''}</li>`;
}

export function mountMeds(root) {
  const out = root.querySelector('#meds-body'), input = root.querySelector('#meds-kg');
  if (!out) return () => {};
  const render = () => { out.innerHTML = body(); };
  const onInput = () => { const v = parseFloat(String(input.value).replace(',', '.')); kg = v > 0 && v <= 200 ? v : null; render(); };
  const onClick = (e) => {
    const b = e.target.closest('[data-prep]');
    if (b) { chosen[b.dataset.drug] = b.dataset.prep; render(); return; }
    const g = e.target.closest('[data-goto]');
    if (g) { e.preventDefault(); const el = root.querySelector('#' + g.dataset.goto); if (el) el.scrollIntoView({ behavior: 'smooth' }); }
  };
  input.addEventListener('input', onInput);
  root.addEventListener('click', onClick);
  render();
  return () => { input.removeEventListener('input', onInput); root.removeEventListener('click', onClick); };
}

// C1 recovery cards (#/reveil, #/reveil/vital, #/reveil/admission): the hospital's own discharge score and HDU
// admission form (content/sites/<id>/reveil/reveil.json). The score is added up here; nothing is saved.
import { t } from '../i18n.js';
import { esc } from '../util.js';
import { reveil, ventilateur } from '../content.js';

export function reveilIndex() {
  if (!reveil) return `<p>${esc(t('notFound'))}</p>`;
  const row = (href, title, desc) => `<a class="idx" href="${href}"><span class="idx-t"><b>${esc(title)}</b><small>${esc(desc)}</small></span></a>`;
  const P = ventilateur && ventilateur.protocole;
  return `<h1 class="page">${esc(t('section.reveil'))}</h1><div class="idx-list">
    ${reveil.vital ? row('#/reveil/vital', reveil.vital.title, t('reveil.vital.desc')) : ''}
    ${reveil.admission ? row('#/reveil/admission', reveil.admission.title, t('reveil.admission.desc')) : ''}
    ${P && P.sections.some((s) => s.id === 'extubation') ? row('#/ventilateur/protocole?s=criteres-extubation', t('reveil.extubation'), t('reveil.extubation.desc')) : ''}
    </div>`;
}

let age = null;               // age band of the child being scored; kept only while the page is open
let picks = {};               // letter → score

export function vitalPage() {
  const V = reveil && reveil.vital;
  if (!V) return `<p>${esc(t('notFound'))}</p>`;
  return `<h1 class="page">${esc(V.title)}</h1><div id="vital"></div>
    <p class="note">${esc(t('meds.source', { source: V.source }))}</p>`;
}

function vitalBody(V) {
  const ages = `<div class="enf-bands vit-ages">${V.ages.map((a) => `<button type="button" class="enf-band${age === a.id ? ' on' : ''}" data-age="${esc(a.id)}">${esc(a.label)}</button>`).join('')}</div>`;
  const items = V.items.map((it) => `<section class="vit-item"><h2 class="vit-h"><span class="cl-letter">${esc(it.letter)}</span>${esc(it.title)}</h2>
    ${it.note ? `<p class="cl-sub">${esc(it.note)}</p>` : ''}
    ${it.levels.map((l) => {
      const pulse = l.pulse ? (age ? `${t('reveil.pulse')} ${l.pulse[age]}` : t('reveil.chooseAge')) : null;
      return `<button type="button" class="vit-opt${picks[it.letter] === l.score ? ' on' : ''}" data-letter="${esc(it.letter)}" data-score="${l.score}">
        <b class="vit-score">${l.score}</b><span>${[pulse, ...l.text].filter(Boolean).map(esc).join('<br>')}</span></button>`;
    }).join('')}</section>`).join('');
  const done = V.items.every((it) => picks[it.letter] != null);
  const total = V.items.reduce((s, it) => s + (picks[it.letter] || 0), 0);
  const rules = [];
  if (done) rules.push(total >= V.pass ? V.rules.pass : V.rules.fail);
  if (age === '0-11m') rules.push(V.rules.infant);
  return `<p class="meds-kg">${esc(t('reveil.age'))}</p>${ages}${items}
    <div class="vit-total ${done ? (total >= V.pass && age !== '0-11m' ? 'ok' : 'bad') : ''}" role="status">
      <b>${esc(t('reveil.total'))} : ${done ? total : '…'} / ${V.items.length * 2}</b>
      ${done ? '' : `<span>${esc(t('reveil.left', { n: V.items.filter((it) => picks[it.letter] == null).length }))}</span>`}
      ${rules.map((r) => `<p>${esc(r)}</p>`).join('')}</div>
    <div class="btns"><button type="button" class="btn" data-act="reset">${esc(t('reveil.reset'))}</button></div>`;
}

export function mountVital(root) {
  const V = reveil && reveil.vital, el = root.querySelector('#vital');
  if (!V || !el) return () => {};
  const render = () => { el.innerHTML = vitalBody(V); };
  const onClick = (e) => {
    const a = e.target.closest('[data-age]'), o = e.target.closest('[data-letter]'), r = e.target.closest('[data-act="reset"]');
    if (a) age = a.dataset.age;
    else if (o) picks[o.dataset.letter] = Number(o.dataset.score);
    else if (r) { age = null; picks = {}; window.scrollTo(0, 0); }
    else return;
    render();
  };
  el.addEventListener('click', onClick);
  render();
  return () => el.removeEventListener('click', onClick);
}

export function admissionPage() {
  const A = reveil && reveil.admission;
  if (!A) return `<p>${esc(t('notFound'))}</p>`;
  return `<h1 class="page">${esc(A.title)}</h1><p class="meds-warn">${esc(A.note)}</p>
    ${A.groups.map((g) => `<h2 class="about-h">${esc(g.title)}</h2>${g.items.length ? `<ul class="adm-l">${g.items.map((i) => `<li>☐ ${esc(i)}</li>`).join('')}</ul>` : ''}`).join('')}
    <p class="note">${esc(t('meds.source', { source: A.source }))}</p>`;
}

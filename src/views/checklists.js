// B3 checklists (#/checklists, #/checklists/<id>): the hospital's own checklists and trolley lists, word for word
// (content/sites/<id>/checklists/checklists.json). Ticks live only while the page is open: a check is done again each time.
import { t } from '../i18n.js';
import { esc } from '../util.js';
import { checklists } from '../content.js';

const KINDS = ['bloc', 'chariot'];

export function checklistsIndex() {
  if (!checklists) return `<p>${esc(t('notFound'))}</p>`;
  return `<h1 class="page">${esc(t('cl.title'))}</h1>
    ${KINDS.map((k) => `<h2 class="about-h">${esc(t('cl.kind.' + k))}</h2><div class="idx-list">${checklists.lists.filter((l) => l.kind === k)
      .map((l) => `<a class="idx" href="#/checklists/${esc(l.id)}"><span class="idx-t"><b>${esc(l.title)}</b><small>${esc(t('cl.count', { n: count(l) }))}</small></span></a>`).join('')}</div>`).join('')}`;
}

const count = (l) => l.groups.reduce((n, g) => n + g.items.length, 0);

export function checklistPage(id) {
  const l = checklists && checklists.lists.find((x) => x.id === id);
  if (!l) return `<p>${esc(t('notFound'))}</p>`;
  let n = 0;
  const item = (it) => {
    const i = n++;
    const body = it.letter
      ? `<span class="cl-letter">${esc(it.letter)}</span><span class="cl-txt"><b>${esc(it.text)}</b>${it.detail ? `<small>${esc(it.detail)}</small>` : ''}</span>`
      : `<span class="cl-txt">${l.numbered ? `<b class="cl-n">${i + 1}.</b> ` : ''}${esc(it.text)}</span>${it.qty ? `<span class="cl-qty">${esc(it.qty)}</span>` : ''}`;
    return `<li><label class="cl-item"><input type="checkbox" data-i="${i}"><span class="cl-box" aria-hidden="true"></span>${body}</label></li>`;
  };
  return `<article class="cl"><h1 class="page">${esc(l.title)}</h1>
    ${l.subtitle ? `<p class="cl-sub">${esc(l.subtitle)}</p>` : ''}
    ${l.groups.map((g) => `${g.title ? `<h2 class="about-h">${esc(g.title)}</h2>` : ''}<ul class="cl-list">${g.items.map(item).join('')}</ul>`).join('')}
    <p class="cl-done noprint" id="cl-done" role="status"></p>
    <div class="btns noprint"><button type="button" class="btn" data-act="reset">${esc(t('cl.reset'))}</button>
      <button type="button" class="btn" onclick="window.print()">${esc(t('cl.print'))}</button></div>
    <p class="note">${esc(t('meds.source', { source: l.source }))}</p></article>`;
}

export function mountChecklist(root) {
  const boxes = [...root.querySelectorAll('.cl input[type=checkbox]')], done = root.querySelector('#cl-done');
  if (!boxes.length) return () => {};
  const update = () => {
    const k = boxes.filter((b) => b.checked).length;
    done.textContent = k === boxes.length ? t('cl.allDone') : t('cl.progress', { k, n: boxes.length });
  };
  const onClick = (e) => { if (e.target.closest('[data-act="reset"]')) { boxes.forEach((b) => { b.checked = false; }); update(); window.scrollTo(0, 0); } };
  root.addEventListener('change', update);
  root.addEventListener('click', onClick);
  update();
  return () => { root.removeEventListener('change', update); root.removeEventListener('click', onClick); };
}

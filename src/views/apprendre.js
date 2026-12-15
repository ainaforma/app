// D1 lessons and D2 quiz (#/apprendre, #/apprendre/<lesson>, #/quiz/<id>): the hospital's own teaching sheets and
// competency assessment (content/sites/<id>/apprendre/). Only the quiz's best score is kept on the phone.
import { t } from '../i18n.js';
import { esc } from '../util.js';
import { apprendre } from '../content.js';
import { load, save } from '../store.js';

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });

export function apprendreIndex() {
  const A = apprendre;
  if (!A) return `<p>${esc(t('notFound'))}</p>`;
  const best = load('quiz', {});
  return `<h1 class="page">${esc(t('section.apprendre'))}</h1>
    ${A.lessons.length ? `<h2 class="about-h">${esc(t('learn.lessons'))}</h2><div class="idx-list">${A.lessons.map((l) => `<a class="idx" href="#/apprendre/${esc(l.id)}"><span class="idx-t"><b>${esc(l.title)}</b><small>${esc(l.sections.map((s) => s.title).join(' · '))}</small></span></a>`).join('')}</div>` : ''}
    ${A.quizzes.length ? `<h2 class="about-h">${esc(t('section.quiz'))}</h2><div class="idx-list">${A.quizzes.map((q) => `<a class="idx" href="#/quiz/${esc(q.id)}"><span class="idx-t"><b>${esc(q.title)}</b><small>${esc(t('learn.nq', { n: q.questions.length + (q.matching ? 1 : 0) }))}</small></span><span class="idx-s ${best[q.id] ? 'done' : ''}">${best[q.id] ? `${best[q.id].best}/${best[q.id].total}` : esc(t('learn.start'))}</span></a>`).join('')}</div>` : ''}`;
}

// ---------- lessons ----------

let kg = null;

export function lessonPage(id) {
  const L = apprendre && apprendre.lessons.find((x) => x.id === id);
  if (!L) return `<p>${esc(t('notFound'))}</p>`;
  return `<h1 class="page">${esc(L.title)}</h1>
    ${L.sections.map((s) => `<section class="proto" id="p-${esc(s.id)}"><h2 class="about-h">${esc(s.title)}</h2>
      <ul class="proto-l">${s.fr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      ${L.calc && L.calc.section === s.id ? `<div class="learn-calc"><label class="meds-kg">${esc(t('meds.weight'))} <input id="learn-kg" type="number" inputmode="decimal" min="0" max="200" step="0.1" value="${kg ?? ''}" autocomplete="off"> kg</label><p id="learn-out" role="status"></p></div>` : ''}
      ${s.en ? `<details class="proto-en"><summary>${esc(t('meds.original'))} : ${esc(s.en_title)}</summary><ul class="proto-l">${s.en.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}
    </section>`).join('')}
    <p class="note">${esc(t(L.translated ? 'meds.sourceTranslated' : 'meds.source', { source: L.source }))}</p>`;
}

export function mountLesson(root, id) {
  const L = apprendre && apprendre.lessons.find((x) => x.id === id);
  const input = root.querySelector('#learn-kg'), out = root.querySelector('#learn-out');
  if (!L || !L.calc || !input) return () => {};
  const c = L.calc;
  const render = () => {
    if (!(kg > 0)) { out.textContent = `${c.label} : ${c.perKg} ${c.unit}/kg. ${t('meds.needWeight')}`; return; }
    const mg = c.perKg * kg;
    out.textContent = `${c.label} : ${c.perKg} ${c.unit}/kg × ${nf.format(kg)} kg = ${nf.format(mg)} ${c.unit}` + c.conc.map((x) => ` = ${nf.format(mg / x.perMl)} ml de ${x.label}`).join('');
  };
  const onInput = () => { const v = parseFloat(String(input.value).replace(',', '.')); kg = v > 0 && v <= 200 ? v : null; render(); };
  input.addEventListener('input', onInput);
  render();
  return () => input.removeEventListener('input', onInput);
}

// ---------- quiz ----------

const LETTERS = 'ABCD';

export function quizPage(id) {
  const Q = apprendre && apprendre.quizzes.find((x) => x.id === id);
  if (!Q) return `<p>${esc(t('notFound'))}</p>`;
  const M = Q.matching;
  return `<h1 class="page">${esc(Q.title)}</h1><p class="meds-warn">${esc(Q.note)}</p>
    ${Q.questions.map((q, i) => `<section class="quiz-q" data-q="${i}"><p class="quiz-text"><b>${esc(q.text)}</b></p>
      ${q.type === 'reveal'
        ? `<button type="button" class="btn quiz-show" data-q="${i}">${esc(t('learn.show'))}</button>
           <div class="quiz-reveal" hidden><p class="quiz-ans">${esc(q.reveal)}</p>
             <div class="btns"><button type="button" class="btn quiz-self" data-q="${i}" data-ok="1">${esc(t('learn.had'))}</button><button type="button" class="btn quiz-self" data-q="${i}" data-ok="0">${esc(t('learn.hadNot'))}</button></div></div>`
        : q.options.map((o, j) => `<button type="button" class="opt quiz-opt" data-q="${i}" data-o="${j}">${q.options.length > 2 ? `<b>${LETTERS[j]}.</b> ` : ''}${esc(o)}</button>`).join('')}
      <p class="quiz-fb" role="status"></p></section>`).join('')}
    ${M ? `<section class="quiz-q" id="quiz-match"><p class="quiz-text"><b>${esc(M.text)}</b></p>
      ${M.patients.map((p, i) => `<label class="quiz-pair"><span>${esc(p.name)} : <b>${esc(p.group)}</b></span>
        <select data-p="${i}"><option value="">—</option>${M.donors.map((d, j) => `<option value="${j}">${esc(d.name)} : ${esc(d.group)}</option>`).join('')}</select></label>`).join('')}
      <button type="button" class="btn" data-act="match">${esc(t('learn.check'))}</button><p class="quiz-fb" role="status"></p></section>` : ''}
    <div class="vit-total" id="quiz-total" role="status"></div>
    <div class="btns"><button type="button" class="btn" data-act="again">${esc(t('learn.again'))}</button></div>
    <p class="note">${esc(t('meds.source', { source: Q.source }))}</p>`;
}

export function mountQuiz(root, id) {
  const Q = apprendre && apprendre.quizzes.find((x) => x.id === id);
  if (!Q) return () => {};
  const total = Q.questions.length + (Q.matching ? 1 : 0);
  let answers = {};          // question index (or 'match') → true/false
  const tot = root.querySelector('#quiz-total');
  const update = () => {
    const n = Object.keys(answers).length, ok = Object.values(answers).filter(Boolean).length;
    tot.innerHTML = `<b>${ok} / ${total}</b> <span>${esc(n < total ? t('learn.left', { n: total - n }) : t('learn.done'))}</span>`;
    if (n === total) {
      const all = load('quiz', {}), prev = all[Q.id];
      if (!prev || ok > prev.best) { all[Q.id] = { best: ok, total }; save('quiz', all); }
    }
  };
  const onClick = (e) => {
    const b = e.target.closest('.quiz-opt');
    if (b) {
      const i = Number(b.dataset.q), q = Q.questions[i];
      if (i in answers) return;                      // first answer counts
      const right = Number(b.dataset.o) === q.answer;
      answers[i] = right;
      const sec = b.closest('.quiz-q');
      sec.querySelectorAll('.quiz-opt').forEach((x) => { x.disabled = true; if (Number(x.dataset.o) === q.answer) x.classList.add('right'); });
      if (!right) b.classList.add('wrong');
      sec.querySelector('.quiz-fb').textContent = (right ? t('learn.right') : t('learn.wrong', { a: q.options.length > 2 ? LETTERS[q.answer] : q.options[q.answer] })) + (q.explain ? ' ' + q.explain : '');
      update();
      return;
    }
    const show = e.target.closest('.quiz-show');
    if (show) { show.hidden = true; show.closest('.quiz-q').querySelector('.quiz-reveal').hidden = false; return; }
    const self = e.target.closest('.quiz-self');
    if (self) {
      const i = Number(self.dataset.q);
      if (!(i in answers)) { answers[i] = self.dataset.ok === '1'; update(); }
      const sec = self.closest('.quiz-q');
      sec.querySelectorAll('.quiz-self').forEach((x) => { x.disabled = true; x.classList.toggle('primary', x === self); });
      return;
    }
    if (e.target.closest('[data-act="match"]')) {
      const M = Q.matching, sec = root.querySelector('#quiz-match');
      const picks = [...sec.querySelectorAll('select')].map((s) => (s.value === '' ? null : Number(s.value)));
      const used = picks.filter((x) => x != null);
      const bad = [];
      picks.forEach((d, i) => {
        const p = M.patients[i];
        if (d == null) bad.push(t('learn.match.none', { p: p.name }));
        else if (!p.compatible.includes(M.donors[d].group)) bad.push(t('learn.match.bad', { p: p.name, g: p.group, d: M.donors[d].name, dg: M.donors[d].group }));
      });
      if (new Set(used).size !== used.length) bad.push(t('learn.match.twice'));
      sec.querySelector('.quiz-fb').innerHTML = bad.length ? `<ul>${bad.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : esc(t('learn.right'));
      if (!('match' in answers)) { answers.match = !bad.length; update(); }
      return;
    }
    if (e.target.closest('[data-act="again"]')) {
      answers = {};
      root.querySelectorAll('.quiz-opt').forEach((x) => { x.disabled = false; x.classList.remove('right', 'wrong'); });
      root.querySelectorAll('.quiz-fb').forEach((x) => { x.textContent = ''; });
      root.querySelectorAll('#quiz-match select').forEach((s) => { s.value = ''; });
      root.querySelectorAll('.quiz-show').forEach((x) => { x.hidden = false; });
      root.querySelectorAll('.quiz-reveal').forEach((x) => { x.hidden = true; });
      root.querySelectorAll('.quiz-self').forEach((x) => { x.disabled = false; x.classList.remove('primary'); });
      update(); window.scrollTo(0, 0);
    }
  };
  root.addEventListener('click', onClick);
  update();
  return () => root.removeEventListener('click', onClick);
}

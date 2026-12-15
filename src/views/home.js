import { t } from '../i18n.js';
import { esc } from '../util.js';
import { site, sections, scenarios, algorithms, algorithm, ventilateur, medicaments, enfant, checklists, reveil, preop, apprendre } from '../content.js';
import { release } from '../release.js';
import { load } from '../store.js';
import { orderSections } from '../role.js';
import { miniChev, labelHtml } from '../components/algo-card.js';

// A flat ECG trace for the top band (static SVG; a CSS sweep moves over it).
const TRACE = (() => {
  let d = 'M0 30', x = 0;
  while (x < 600) { d += ` H${x + 30} l4 -4 l4 4 H${x + 44} l3 4 l5 -26 l5 30 l3 -8 H${x + 74} q8 -10 16 0 H${x + 100}`; x += 100; }
  return d;
})();

const SECTIONS = {
  simulations() {
    const progress = load('progress', {});
    const rows = scenarios.map((s) => {
      const a = algorithm(s.algorithm), p = progress[s.id];
      return `<a class="idx" href="#/sim/${esc(s.id)}">
        ${miniChev(a ? a.order : '?')}
        <span class="idx-t"><b>${esc(a ? a.title : s.algorithm)}</b><small>${esc(s.title)}</small></span>
        <span class="idx-s ${p ? 'done' : ''}">${p ? `${p.best}/${p.total}` : esc(t('home.simulate'))}</span></a>`;
    }).join('');
    return { count: scenarios.length ? t('home.cases', { n: scenarios.length }) : t('home.notYet'), rows };
  },
  ventilateur() {
    if (!ventilateur) return null;                      // only where site.json lists a Vivo 50 type ventilator
    const rows = `<a class="idx" href="#/ventilateur/libre"><span class="idx-t"><b>${esc(t('vent.free'))}</b><small>${esc(t('vent.free.desc'))}</small></span><span class="idx-s">${esc(t('vent.open'))}</span></a>`;
    return { count: t('vent.typeLabel'), rows };
  },
  calculs() {
    if (!medicaments && !enfant) return null;           // only where the site has its own drug sheets
    const row = (href, title, desc) => `<a class="idx" href="${href}"><span class="idx-t"><b>${esc(title)}</b><small>${esc(desc)}</small></span><span class="idx-s">${esc(t('vent.open'))}</span></a>`;
    return { count: t('meds.count'), rows: (enfant ? row('#/enfant', t('enfant.title'), t('enfant.desc')) : '') + (medicaments ? row('#/calculs', t('meds.title'), t('meds.desc')) : '') };
  },
  apprendre() {
    if (!apprendre) return null;                        // only where the site has its own teaching sheets
    const row = (href, title, desc) => `<a class="idx" href="${href}"><span class="idx-t"><b>${esc(title)}</b><small>${esc(desc)}</small></span><span class="idx-s">${esc(t('vent.open'))}</span></a>`;
    return { count: t('learn.count', { n: apprendre.lessons.length + apprendre.quizzes.length }),
      rows: [...apprendre.lessons.map((l) => row(`#/apprendre/${l.id}`, l.title, l.sections.map((s) => s.title).join(' · '))),
        ...apprendre.quizzes.map((q) => row(`#/quiz/${q.id}`, q.title, t('learn.nq', { n: q.questions.length + (q.matching ? 1 : 0) })))].join('') };
  },
  reveil() {
    if (!reveil) return null;                           // only where the site has its own recovery sheets
    const row = (href, title, desc) => `<a class="idx" href="${href}"><span class="idx-t"><b>${esc(title)}</b><small>${esc(desc)}</small></span><span class="idx-s">${esc(t('vent.open'))}</span></a>`;
    return { count: t('reveil.count'), rows: (reveil.vital ? row('#/reveil/vital', reveil.vital.title, t('reveil.vital.desc')) : '') + (reveil.admission ? row('#/reveil/admission', reveil.admission.title, t('reveil.admission.desc')) : '') };
  },
  checklists() {
    if (!checklists) return null;                       // only where the site has its own checklists
    const rows = ['bloc', 'chariot'].map((k) => `<a class="idx" href="#/checklists"><span class="idx-t"><b>${esc(t('cl.kind.' + k))}</b><small>${esc(checklists.lists.filter((l) => l.kind === k).map((l) => l.title).join(' · '))}</small></span><span class="idx-s">${esc(t('vent.open'))}</span></a>`).join('');
    const pre = preop ? `<a class="idx" href="#/preop"><span class="idx-t"><b>${esc(preop.title)}</b><small>${esc(t('preop.desc'))}</small></span><span class="idx-s">${esc(t('vent.open'))}</span></a>` : '';
    return { count: t('cl.lists', { n: checklists.lists.length }), rows: pre + rows };
  },
  algorithmes() {
    const rows = algorithms.map((a) => `<a class="idx" href="#/algo/${esc(a.id)}">
        ${miniChev(a.order, 'ink')}
        <span class="idx-t"><b>${esc(a.title)}</b><small>${a.blocks.map((b) => labelHtml(b.label)).join(' › ')}</small></span></a>`).join('');
    return { count: algorithms.length ? t('home.cards', { n: algorithms.length }) : t('home.notYet'), rows };
  }
};

export function home() {
  const body = orderSections(sections).filter((s) => s.visible && SECTIONS[s.id]).map((s) => {
    const x = SECTIONS[s.id]();
    if (!x) return '';
    return `<section class="hsec">
      <h2><a href="#/${s.id}">${esc(t('section.' + s.id))}</a><span>${esc(x.count)}</span></h2>
      <div class="idx-list">${x.rows}</div></section>`;
  }).join('');
  const notes = release.notes.map((n) => `<li>${esc(n)}</li>`).join('');
  return `
    <header class="band">
      <svg class="trace" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true"><path d="${TRACE}"/></svg>
      <div class="band-t">
        <p class="band-k">${esc(site.bandLabel || '')}</p>
        <h1>${esc(site.title || 'Aina')}</h1>
        <p class="band-tag">${esc(t('home.tagline'))}</p>
        <p class="band-s">${esc(t('home.sub'))}</p>
      </div>
    </header>
    ${body}
    <footer class="foot">
      <p class="ver">v${esc(release.version)} · ${esc(release.date)}</p>
      ${notes ? `<details><summary>${esc(t('home.whatsNew'))}</summary><ul>${notes}</ul></details>` : ''}
      <p class="offline" id="offline" hidden>● ${esc(t('home.offlineReady'))}</p>
      <p class="disclaimer">${esc(t('app.disclaimer'))}</p>
      ${site.id === 'general' ? `<p class="change-site"><a href="#/profil">${esc(t('profil.homeLink'))}</a></p>` : ''}
      <p class="change-site"><a href="#/apropos">${esc(t('about.title'))}</a> · <a href="/">${esc(t('home.changeSite'))}</a></p>
    </footer>`;
}

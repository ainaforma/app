import { t } from '../i18n.js';
import { esc, mmss } from '../util.js';
import { scenario as getScenario, algorithm as getAlgorithm, findStep } from '../content.js';
import { stepHtml, blockHtml, labelHtml } from '../components/algo-card.js';
import { createMonitor } from '../components/monitor.js';
import { load, save } from '../store.js';

const LIMITS = { hr: [0, 250], sys: [0, 250], dia: [0, 200], spo2: [0, 100], etco2: [0, 120] };

function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

export function mountSimulation(root, id) {
  const sc = getScenario(id);
  const algo = sc && getAlgorithm(sc.algorithm);
  if (!sc || !algo) { root.innerHTML = `<p>${esc(t('notFound'))}</p>`; return () => {}; }

  const patient = sc.patient;
  let vitals, idx, penalty, t0, timer, log, phase, order, tried;
  root.innerHTML = `<div class="simbar">
      <a href="#/simulations" class="quit">← ${esc(t('sim.quit'))}</a>
      <span class="simname">${esc(algo.title)}</span>
      <span class="clock"><b id="clock">0:00</b></span>
    </div><div id="mon"></div><div id="body" class="simbody"></div>`;
  const mon = createMonitor(root.querySelector('#mon'), sc.monitor.show, sc.monitor.alarms);
  const body = root.querySelector('#body');

  function calloutOf(id) { return (algo.blocks.find((b) => b.id === id) || {}).callout || ''; }
  function optionHtml(opt) {
    if (opt.text) return esc(opt.text);
    if (opt.callout) return `<span class="opt-callout">${esc(calloutOf(opt.callout))}</span>`;
    const steps = opt.steps.map((s) => findStep(algo, s).step);
    if (steps.length === 1) return stepHtml(steps[0], patient);
    return '<ul>' + steps.map((s) => `<li>${stepHtml(s, patient)}</li>`).join('') + '</ul>';
  }
  function optionLabel(opt) { // plain text for the debrief
    if (opt.callout) return calloutOf(opt.callout);
    return opt.text || opt.steps.map((s) => findStep(algo, s).step.text).join(' ; ');
  }
  function blockOf(step) { return algo.blocks.find((b) => b.id === step.block); }
  function elapsed() { return t0 ? (Date.now() - t0) / 1000 + penalty : 0; }
  function clamp(k, v) { const L = LIMITS[k]; return L ? Math.min(L[1], Math.max(L[0], v)) : v; }

  function start() {
    vitals = { ...sc.monitor.start };
    idx = 0; penalty = 0; t0 = 0; log = []; phase = 'intro';
    clearInterval(timer); root.querySelector('#clock').textContent = '0:00';
    mon.update(vitals);
    render();
  }
  function begin() {
    t0 = Date.now(); phase = 'question';
    timer = setInterval(() => { const el = root.querySelector('#clock'); if (el) el.textContent = mmss(elapsed()); }, 1000);
    newQuestion();
  }
  function newQuestion() {
    order = shuffle(sc.steps[idx].options.map((_, i) => i));
    tried = new Set();
    log[idx] = { wrong: [] };
    phase = 'question';
    render();
  }

  function choose(i) {
    const step = sc.steps[idx], opt = step.options[i];
    if (phase !== 'question' || tried.has(i)) return;
    tried.add(i);
    if (opt.correct) {
      Object.entries(step.after || {}).forEach(([k, v]) => { vitals[k] = v; });
      phase = 'result';
      log[idx].chosen = optionLabel(opt);
      mon.update(vitals);
      render();
    } else {
      const w = sc.wrong || { change: {}, seconds: 30 };
      Object.entries(w.change || {}).forEach(([k, d]) => { vitals[k] = clamp(k, vitals[k] + d); });
      penalty += w.seconds || 0;
      log[idx].wrong.push(optionLabel(opt));
      mon.update(vitals);
      root.querySelector('#clock').textContent = mmss(elapsed());
      render(i);
    }
  }
  function next() {
    if (idx + 1 < sc.steps.length) { idx++; newQuestion(); }
    else finish();
  }
  function finish() {
    clearInterval(timer);
    const time = elapsed();
    const score = log.filter((l) => l && l.wrong.length === 0).length, total = sc.steps.length;
    const progress = load('progress', {});
    const prev = progress[sc.id];
    progress[sc.id] = { best: Math.max(score, prev ? prev.best : 0), total, last: score, time: Math.round(time), date: new Date().toISOString().slice(0, 10) };
    save('progress', progress);
    phase = 'end';
    renderEnd(score, total, time);
  }

  function render(wrongIdx) {
    if (phase === 'intro') {
      body.innerHTML = `
        <p class="kicker">${esc(t('sim.caseLabel'))}</p>
        <h1 class="case-title">${esc(sc.title)}</h1>
        <div class="case">
          <p><b>${esc(t('sim.patient'))} :</b> ${esc(patient.label)}, ${esc(t('sim.weight', { kg: patient.weightKg }))}</p>
          <p><b>${esc(t('sim.setting'))} :</b> ${esc(sc.setting)}</p>
          <p><b>${esc(t('sim.story'))} :</b> ${esc(sc.story)}</p>
        </div>
        <button class="btn primary big" id="go">${esc(t('sim.start'))}</button>`;
      body.querySelector('#go').onclick = begin;
      return;
    }
    const step = sc.steps[idx];
    let html = `<div class="stepline">${sc.steps.map((s2, k) => `<i class="${k < idx ? 'dn' : k === idx ? 'now' : ''}"></i>`).join('')}<span>${esc(t('sim.step', { n: idx + 1, total: sc.steps.length }))}</span></div>
      <p class="prompt">${esc(step.prompt)}</p>`;
    if (phase === 'question') {
      html += `<div class="options">` + order.map((i) => {
        const o = step.options[i], used = tried.has(i);
        return `<button class="opt ${used ? 'no' : ''}" data-i="${i}" ${used ? 'disabled' : ''}>${optionHtml(o)}</button>`;
      }).join('') + `</div>`;
      if (wrongIdx != null) {
        const opt = step.options[wrongIdx], b = blockOf(step);
        html += `<div class="feedback bad" role="alert"><b>${esc(t('sim.wrong'))}.</b>
          ${opt.feedback ? `<p>${esc(opt.feedback)}</p>` : ''}
          <p>${t('sim.wrongNext', { label: labelHtml(b.label) })}</p>${blockHtml(b, patient, 'quote')}
          <p>${esc(t('sim.tryAgain'))}</p></div>`;
      }
    } else if (phase === 'result') {
      const opt = step.options.find((o) => o.correct);
      html += `<div class="feedback good" role="status"><b>${esc(t('sim.correct'))}</b>
        <div class="chosen">${optionHtml(opt)}</div>
        ${step.result ? `<p class="result">${esc(step.result)}</p>` : ''}</div>
        <button class="btn primary big" id="next">${esc(t(idx + 1 < sc.steps.length ? 'sim.continue' : 'sim.finish'))}</button>`;
    }
    body.innerHTML = html;
    body.querySelectorAll('.opt').forEach((b) => { b.onclick = () => choose(+b.dataset.i); });
    const nx = body.querySelector('#next'); if (nx) nx.onclick = next;
    const fb = body.querySelector('.feedback'); if (fb) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function renderEnd(score, total, time) {
    // every block of the algorithm, with each question asked about it (a block can have several, or none)
    const rows = algo.blocks.map((b) => {
      const ks = sc.steps.map((s, k) => (s.block === b.id ? k : -1)).filter((k) => k >= 0);
      const status = !ks.length ? `<p class="st none">${esc(t('end.notInCase'))}</p>` : ks.map((k) => {
        const l = log[k], q = ks.length > 1 ? `<p class="small q">${esc(sc.steps[k].prompt)}</p>` : '';
        return q + (l.wrong.length === 0
          ? `<p class="st ok">✓ ${esc(t('end.firstTry'))}</p>`
          : `<p class="st bad">✗ ${esc(t('end.afterWrong', { n: l.wrong.length }))}</p>
             <p class="small">${esc(t('end.yourWrong'))}</p><ul class="small">${l.wrong.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>`);
      }).join('');
      return `<div class="debrief-item">${blockHtml(b, patient)}${status}</div>`;
    }).join('');
    const kg = patient.child ? `?kg=${encodeURIComponent(patient.weightKg)}` : '';
    const strip = sc.steps.map((st, k) => `<span class="ch ${log[k].wrong.length ? 'bad' : 'ok'}"><span>${labelHtml(blockOf(st).label)}</span></span>`).join('');
    body.innerHTML = `
      <p class="kicker">${esc(t('end.title'))}</p>
      <div class="score">
        <div class="big-score"><strong>${score}</strong><span>/${total}</span></div>
        <div><p class="time">${esc(t('end.time', { time: mmss(time) }))}</p><p class="small">${esc(t('end.scoreNote'))}</p></div>
      </div>
      <div class="chev-strip">${strip}</div>
      <div class="btns">
        <a class="btn primary" href="#/algo/${esc(algo.id)}${kg}">${esc(t('end.viewAlgo'))}</a>
        <button class="btn" id="again">${esc(t('end.again'))}</button>
        <a class="btn" href="#/simulations">${esc(t('end.backList'))}</a>
      </div>
      <h2>${esc(t('end.debrief'))}</h2>
      <div class="debrief">${rows}</div>
      <p class="disclaimer">${esc(t('app.disclaimer'))}</p>`;
    body.querySelector('#again').onclick = start;
    window.scrollTo(0, 0);
  }

  start();
  return () => { clearInterval(timer); mon.destroy(); };
}

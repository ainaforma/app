// Ventilateur (type Vivo 50): index, patient choice for Mode libre, and the device screen.
// The panel is our own generic design; the control logic and the screen's layout follow the operating manual
// (p.38–58: five navigation buttons and the navigation field, ▲▼ − +, hold Start/Stop then the side On/Off button
// within 10 s to stop, Home mode confirmed with "Yes" and left by holding − and +), because the point is muscle memory.
import { t } from '../i18n.js';
import { esc } from '../util.js';
import { ventilateur } from '../content.js';
import { createSim, step, monitor, DT } from '../vent/lung.js';
import { createAlarms, evaluate, started, audioPause, paused, audible, top, leds, count } from '../vent/alarms.js';
import {
  OFF, isSimulated, defaultsFor, setupItems, alarmItems, defaultLimits, stepValue, format, context, resolve, ventilationOf
} from '../vent/settings.js';
import { createRun, tick, shownTasks, debrief, setupPatient, setupDevice } from '../vent/scenario.js';
import { withAppel } from '../vent/escalation.js';
import { site } from '../content.js';

const device = ventilateur && ventilateur.device;
const banner = () => `<p class="vent-banner">${esc(device.banner)}</p>`;
const sayAppel = (text) => withAppel(site, text);
const scenarioList = () => (ventilateur && ventilateur.scenarios) || [];
const fiches = () => (ventilateur && ventilateur.fiches) || [];
const ficheLink = (id) => { const f = fiches().find((x) => x.id === id); return f ? `<a href="#/ventilateur/fiches/${esc(f.id)}">${esc(f.title)}</a>` : ''; };

export function ventIndex() {
  if (!device) return `<p>${esc(t('notFound'))}</p>`;
  return `<h1 class="page">${esc(device.name)}</h1>${banner()}
    <p class="note">${esc(t('vent.audience'))}</p>
    <div class="idx-list">
      <a class="idx" href="#/ventilateur/libre"><span class="idx-t"><b>${esc(t('vent.free'))}</b><small>${esc(t('vent.free.desc'))}</small></span><span class="idx-s">${esc(t('vent.open'))}</span></a>
      <a class="idx" href="#/ventilateur/fiches"><span class="idx-t"><b>${esc(t('vent.fiches'))}</b><small>${esc(t('vent.fiches.desc'))}</small></span><span class="idx-s">${esc(t('vent.open'))}</span></a>
    </div>
    <h2 class="about-h">${esc(t('vent.scenarios'))}</h2>
    <div class="idx-list">${scenarioList().map((x) => `<a class="idx" href="#/ventilateur/scenario/${esc(x.id)}"><span class="idx-t"><b>${esc(x.order + '. ' + x.title)}</b><small>${esc(x.place + ' · ' + x.summary)}</small></span><span class="idx-s">${esc(t('vent.open'))}</span></a>`).join('')}</div>
    <h2 class="about-h">${esc(t('vent.about'))}</h2>
    ${device.about.map((p) => `<p class="note">${esc(p)}</p>`).join('')}`;
}

export function ventPatients() {
  if (!device) return `<p>${esc(t('notFound'))}</p>`;
  return `<h1 class="page">${esc(t('vent.free'))}</h1>${banner()}
    <h2 class="about-h">${esc(t('vent.choosePatient'))}</h2>
    <div class="idx-list">${ventilateur.patients.map((p) => `<a class="idx" href="#/ventilateur/libre/${esc(p.id)}">
      <span class="idx-t"><b>${esc(p.label)}</b><small>${esc(t('vent.patientLine', { kg: p.weightKg, iface: p.interface }))}</small></span></a>`).join('')}</div>`;
}

// ---------- the Fiches ----------

export function ventFiches() {
  if (!device) return `<p>${esc(t('notFound'))}</p>`;
  const group = (kind) => `<h2 class="about-h">${esc(t('vent.fiches.' + kind))}</h2><div class="idx-list">${fiches().filter((f) => f.kind === kind)
    .map((f) => `<a class="idx" href="#/ventilateur/fiches/${esc(f.id)}"><span class="idx-t"><b>${esc(f.title)}</b></span></a>`).join('')}</div>`;
  return `<h1 class="page">${esc(t('vent.fiches'))}</h1>${banner()}${['geste', 'alarme', 'reglage'].map(group).join('')}`;
}

export function ventFiche(id) {
  const f = fiches().find((x) => x.id === id);
  if (!f) return `<p>${esc(t('notFound'))}</p>`;
  const list = (cls, items) => items && items.length ? `<ul class="${cls}">${items.map((x) => `<li>${esc(sayAppel(x))}</li>`).join('')}</ul>` : '';
  return `<article class="fiche"><p class="fiche-k">${esc(t('vent.fiches.' + f.kind))}</p><h1 class="page">${esc(f.title)}</h1>
    <p>${esc(sayAppel(f.what))}</p>
    ${f.start ? `<h2 class="about-h">${esc(t('vent.fiche.start'))}</h2><p>${esc(sayAppel(f.start))}</p>` : ''}
    ${f.steps ? `<h2 class="about-h">${esc(t(f.kind === 'alarme' ? 'vent.fiche.alarmSteps' : 'vent.fiche.steps'))}</h2>${list('fiche-steps', f.steps)}` : ''}
    ${f.mistakes ? `<h2 class="about-h">${esc(t('vent.fiche.mistakes'))}</h2>${list('fiche-bad', f.mistakes)}` : ''}
    ${banner()}</article>`;
}

// ---------- the device ----------

const KEYS = [
  { id: 'up', label: '▲' }, { id: 'down', label: '▼' }, { id: 'minus', label: '−' }, { id: 'plus', label: '+' }
];
const chunk = (list, n, i) => list.slice(i * n, i * n + n);
const hhmm = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };

// Mode libre: mountVent(root, patientId). A scenario: mountVent(root, null, scenarioId).
export function mountVent(root, patientId, scenarioId) {
  const scn = scenarioId ? scenarioList().find((x) => x.id === scenarioId) : null;
  const pt = device && (scenarioId ? scn && setupPatient(ventilateur.patients, scn) : setupPatient(ventilateur.patients, null, patientId));
  if (!pt) { root.innerHTML = `<p>${esc(t('notFound'))}</p>`; return () => {}; }
  const M = device.model, menu = device.menu, SECS = menu.sections, PER = menu.itemsPerPage;

  const dev = Object.assign(setupDevice(device, pt, scn), { sec: 3, page: 0, sel: -1, msg: null, confirm: null, help: false, sound: true });
  if (dev.power === 'on') { dev.sec = 0; dev.sel = 0; }

  const sim = createSim(pt, M);
  const alarms = createAlarms();
  if (dev.running) started(alarms, 0);
  const run = scn ? createRun() : null;
  let params = resolve(device, dev);
  let mon = monitor(sim, pt, M);

  const storyHtml = scn ? `<section class="vscn" id="vscn">
      <p class="vscn-k">${esc(scn.place)} · ${esc(t('vent.scenario'))} ${scn.order}</p>
      <h1 class="page">${esc(scn.title)}</h1>
      ${scn.story.map((p) => `<p>${esc(sayAppel(p))}</p>`).join('')}
    </section>` : '';
  root.innerHTML = `<div class="vent">${banner()}${storyHtml}
    <div class="vdev">
      <div class="vtop">
        <span class="led red" id="led-red" title="${esc(t('vent.led.red'))}"></span>
        <span class="led yellow" id="led-yellow" title="${esc(t('vent.led.yellow'))}"></span>
        <span class="led pause" id="led-pause" title="${esc(t('vent.led.pause'))}"></span>
        <span class="vbrand">${esc(t('vent.brand'))}</span>
        <button type="button" class="vswitch" data-key="switch" aria-label="${esc(t('vent.key.switch'))}">I/O</button>
      </div>
      <div class="vscreen" id="vscreen"></div>
      <div class="vnavkeys">${SECS.map((x, i) => `<button type="button" class="vkey nav" data-key="nav${i}" aria-label="${esc(t('vent.key.nav'))} ${i + 1}"></button>`).join('')}</div>
      <p class="vhelp">${esc(t('vent.help.nav'))}</p>
      <div class="vkeys">
        <div class="vcross">${KEYS.map((k) => `<button type="button" class="vkey k-${k.id}" data-key="${k.id}" aria-label="${esc(t('vent.key.' + k.id))}">${k.label}<small class="vhelp">${esc(t('vent.help.' + k.id))}</small></button>`).join('')}</div>
        <div class="vside">
          <button type="button" class="vkey wide start" data-key="start">Start/Stop<small class="vhelp">${esc(t('vent.help.start'))}</small></button>
          <button type="button" class="vkey wide" data-key="pause">🔕 ${esc(t('vent.key.pause'))}<small class="vhelp">${esc(t('vent.help.pause'))}</small></button>
        </div>
      </div>
      <p class="vhelp vhelp-switch">${esc(t('vent.help.switch'))} ${esc(t('vent.help.unlock'))}</p>
    </div>
    <div class="vpat" id="vpat"></div>
    ${scn ? `<section class="vtasks"><h2 class="about-h">${esc(t('vent.tasks'))}</h2><ol id="vtasks"></ol><ul class="vlog" id="vlog"></ul>
      <div class="btns"><button type="button" class="btn primary" data-tool="end">${esc(t('vent.end'))}</button></div></section>` : ''}
    <div class="btns vtools">
      <button type="button" class="btn" data-tool="help" aria-pressed="false">${esc(t('vent.helpBtn'))}</button>
      <button type="button" class="btn" data-tool="sound" aria-pressed="true">${esc(t('vent.sound'))}</button>
    </div>
  </div>`;
  const $ = (id) => root.querySelector('#' + id);
  const screen = $('vscreen'), patEl = $('vpat'), vdev = root.querySelector('.vdev');

  // ----- sections, pages, lines -----
  const pageItems = (pid) => {
    if (pid === 'mode') return ['ventilation', 'breath', 'devmode'];
    if (pid.startsWith('setup')) return chunk(setupItems(device, dev.mode), PER, +pid.slice(5) - 1);
    if (pid.startsWith('alarm')) return chunk(alarmItems(device), PER, +pid.slice(5) - 1);
    if (pid === 'others') return ['circuit', 'pretest'];
    return [];
  };
  // Pages of a section that have something to show (Réglages 2 is empty in CPAP, for instance).
  const pagesOf = (i) => SECS[i].pages.filter((pg) => !/^(setup|alarm)\d$/.test(pg.id) || pageItems(pg.id).length);
  const curPage = () => pagesOf(dev.sec)[Math.min(dev.page, pagesOf(dev.sec).length - 1)];
  const items = () => pageItems(curPage().id);
  const volLabel = (k) => (device.monitor[k][dev.circuit] || device.monitor[k].label);
  const fmtMon = (k, v) => {
    if (k === 'rise') { const r = dev.settings[dev.mode].rise; return r == null ? '—' : r; }
    if (v == null) return '—';
    if (k === 'ie') return String(v).replace('.', ',');
    if (k === 'mv' || k === 'ti') return v.toFixed(1).replace('.', ',');
    return Math.round(v);
  };
  const valCell = (k) => `<span><i>${esc(k === 'vt' || k === 'mv' ? volLabel(k) : device.monitor[k].label)}</i><b>${esc(String(fmtMon(k, mon[k])))}</b></span>`;
  const MP = device.monitorPage;
  const greyed = (k) => MP.unavailable[k] || (k === 'leak' && dev.circuit === 'valve') || (k === 'rise' && dev.mode === 'VCV(A)');
  const monCell = (k) => {
    const def = MP.unavailable[k] || device.monitor[k];
    const label = k === 'vt' || k === 'mv' ? volLabel(k) : def.label;
    return `<span class="${greyed(k) ? 'na' : ''}"><i>${esc(label)}${def.unit ? `<small> (${esc(def.unit)})</small>` : ''}</i><b>${greyed(k) ? '' : esc(String(fmtMon(k, mon[k])))}</b></span>`;
  };
  const monPage = () => `<div class="vallvals">${MP.columns.map((col) => `<div>${col.map(monCell).join('')}</div>`).join('')}</div><p class="vhint">${esc(t('vent.curvesHint'))}</p>`;

  function line(id, i) {
    const pid = curPage().id;
    let label, value, note = '';
    if (pid === 'mode') {
      if (id === 'ventilation') { label = t('vent.item.ventilation'); value = ventilationOf(device, dev.modeShown).label; }
      if (id === 'breath') { label = t('vent.item.breath'); value = dev.modeShown; if (!isSimulated(device, dev.modeShown)) note = t('vent.notSimulated'); }
      if (id === 'devmode') { label = t('vent.item.devmode'); value = t(dev.home ? 'vent.home' : 'vent.clinical'); }
    } else if (pid === 'others') {
      if (id === 'circuit') { label = t('vent.item.circuit'); value = device.circuits.find((c) => c.id === dev.circuit).long; note = t('vent.circuitNote'); }
      if (id === 'pretest') { label = t('vent.item.pretest'); value = '—'; note = t('vent.notSimulated'); }
    } else if (pid.startsWith('setup')) {
      const def = device.settings[id];
      label = def.label + (def.unit ? ` (${def.unit})` : '');
      value = format(def, dev.settings[dev.mode][id]);
    } else {
      const def = device.alarms[id];
      label = def.label + (def.unit ? ` (${def.unit})` : '');
      value = format(def, def.onOff ? dev.limits[id] : (dev.limits[id] == null ? OFF : dev.limits[id]));
    }
    const lock = dev.home && pid !== 'mode' ? ' 🔒' : '';
    return `<li class="${dev.sel === i ? 'sel' : ''}"><span>${esc(label)}</span><b>${esc(String(value))}${lock}</b>${note ? `<small>${esc(note)}</small>` : ''}</li>`;
  }

  function renderNav() {
    const btns = root.querySelectorAll('.vnavkeys .vkey');
    const labels = dev.power !== 'on' ? ['', '', '', '', '']
      : dev.confirm ? [t('vent.yes'), '', '', '', t('vent.no')]
        : SECS.map((x) => x.label);
    btns.forEach((b, i) => { b.textContent = labels[i]; b.classList.toggle('on', !dev.confirm && dev.power === 'on' && i === dev.sec); });
    const nf = screen.querySelector('.vnavfield');
    if (nf) nf.innerHTML = labels.map((l, i) => `<span class="${!dev.confirm && i === dev.sec ? 'on' : ''}">${esc(l)}</span>`).join('');
  }

  function renderScreen() {
    if (dev.power === 'off') { screen.className = 'vscreen off'; screen.innerHTML = `<p class="vmsg-off">${esc(t('vent.offMsg'))}</p>`; renderNav(); return; }
    screen.className = 'vscreen';
    if (dev.power === 'boot') { screen.innerHTML = `<p class="vboot">${esc(t('vent.boot'))}</p>`; renderNav(); return; }
    const pg = curPage(), pages = pagesOf(dev.sec), pid = pg.id;
    let body;
    if (pid === 'monitor') body = monPage();
    else if (pid === 'curves') body = `<div class="vmon"><canvas id="vcurves"></canvas></div>`;
    else if (pid === 'trends') body = `<p class="vempty">${esc(t('vent.notSimulated'))}</p>`;
    else if (pid === 'history') {
      const log = alarms.log.slice().reverse();
      body = `<ul class="vlist vhist">${log.length ? log.map((e) => `<li class="h-${e.priority}"><span>${esc(clock(e.t))}</span><b>${esc(e.text)}</b></li>`).join('') : `<li><span>${esc(t('vent.noHistory'))}</span></li>`}</ul>`;
    } else body = `<ul class="vlist">${items().map(line).join('')}</ul>`;
    const showField = pid !== 'monitor';
    const BG = device.bargraphs;
    const scale = (max, tick) => Array.from({ length: max / tick + 1 }, (_, i) => `<i style="left:${(i * tick / max) * 100}%">${i * tick}</i>`).join('');
    screen.innerHTML = `<div class="vtitle"><b>${esc(dev.mode)}${dev.home ? ' 🔒' : ''}</b><span class="vicons" id="vicons"></span><span>${pages.indexOf(pg) + 1}(${pages.length}) | <span id="vclock">${hhmm()}</span></span></div>
      <div class="vbars">
        <div class="vbarrow"><div class="vbarbox"><em>${esc(t('vent.bar.p'))}</em><div class="vscale">${scale(BG.pressureMax, BG.pressureTick)}</div><div class="vbar" id="vbar-p"><i class="fill"></i><i class="mark peep"></i><i class="mark lo"></i><i class="mark hi"></i></div></div><b id="vbar-p-n"></b></div>
        <div class="vbarrow"><div class="vbarbox"><em>${esc(t('vent.bar.v'))}</em><div class="vscale">${scale(BG.volumeMax, BG.volumeTick)}</div><div class="vbar" id="vbar-v"><i class="fill"></i><i class="mark lo"></i><i class="mark hi"></i></div></div><b id="vbar-v-n"></b></div>
      </div>
      <div class="vctx"><b>${esc(dev.running ? pg.title : t('vent.standbyTitle'))}</b>${dev.running ? '' : `<span>${esc(pg.title)}</span>`}</div>
      <div class="valarm" id="valarm"></div><div class="vmsgline" id="vmsgline" hidden></div>
      <div class="vbody">${body}</div>
      ${showField ? `<div class="vfield">${device.field.map(valCell).join('')}</div>` : ''}
      <div class="vnavfield"></div>
      <div class="vhold" id="vhold" hidden><i></i><span></span></div>`;
    if (pid === 'curves') setupCanvas(); else ctx2 = null;
    renderNav(); renderLive();
  }
  const clock = (sec) => { const s = Math.floor(sec); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  function bar(id, value, max, marks) {
    const b = screen.querySelector('#' + id); if (!b) return;
    const pc = (v) => `${Math.max(0, Math.min(100, (v / max) * 100))}%`;
    b.querySelector('.fill').style.width = pc(value);
    for (const [cls, v] of Object.entries(marks)) {
      const m = b.querySelector('.' + cls); if (!m) continue;
      m.hidden = v == null; if (v != null) m.style.left = pc(v);
    }
  }

  function renderLive() {
    if (dev.power !== 'on') return;
    const a = top(alarms), n = count(alarms);
    const barEl = screen.querySelector('#valarm');
    const msg = dev.confirm ? dev.confirm.text : (dev.msg && dev.msg.until > now() ? dev.msg.text : null);
    if (barEl) {
      barEl.className = 'valarm' + (a ? ' p-' + a.priority : '');
      barEl.textContent = a ? a.text + (n > 1 ? ' »' : '') + (paused(alarms, sim.t) ? `  🔕 ${Math.ceil(alarms.pausedUntil - sim.t)} s` : '') : '';
      const ml = screen.querySelector('#vmsgline'); ml.hidden = !msg; ml.textContent = msg || '';
    }
    const ic = screen.querySelector('#vicons');
    if (ic) ic.textContent = [dev.running && sim.phase === 'insp' && sim.patientBreath ? '●' : '',
    ].filter(Boolean).join(' ');
    const st = dev.settings[dev.mode];
    const setPeep = dev.mode === 'CPAP' ? st.cpap : (st.peep === OFF ? 0 : st.peep);
    const BG = device.bargraphs, vNow = dev.running ? Math.max(0, sim.V - (sim.vAtStart || 0)) : 0;   // nothing measured in standby
    bar('vbar-p', sim.paw, BG.pressureMax, { peep: setPeep, lo: dev.limits.lowP, hi: dev.limits.highP });
    bar('vbar-v', vNow, BG.volumeMax, { lo: dev.limits.lowVt, hi: dev.limits.highVt });
    const pn = screen.querySelector('#vbar-p-n'), vn = screen.querySelector('#vbar-v-n');
    if (pn) { pn.textContent = Math.round(sim.paw); vn.textContent = Math.round(vNow); }
    const vals = screen.querySelector('.vallvals'), f = screen.querySelector('.vfield');
    if (vals) vals.outerHTML = monPage().replace(/<p class="vhint">.*$/, '');
    if (f) f.innerHTML = device.field.map(valCell).join('');
    const c = screen.querySelector('#vclock'); if (c) c.textContent = hhmm();
  }

  // ----- curves -----
  let cv, ctx2 = null, W = 0, H = 0, x = 0;
  const WINDOW = 8;
  const lastY = [null, null, null];
  function setupCanvas() {
    cv = screen.querySelector('#vcurves');
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    W = cv.width = Math.round(r.width * dpr); H = cv.height = Math.round(r.height * dpr);
    ctx2 = cv.getContext('2d'); x = 0; lastY.fill(null);
    ctx2.fillStyle = '#05080a'; ctx2.fillRect(0, 0, W, H);
  }
  function plot() {
    if (!ctx2 || !cv.isConnected) return;
    const band = H / 3, dx = W / (WINDOW / 0.02);
    const pMax = Math.max(30, (dev.limits.highP || 30) + 5), fMax = 90, vMax = Math.max(600, (mon.vt || 0) * 1.5);
    const vals = [[sim.paw / pMax, '#ffd23f'], [0.5 + (sim.qPat * 60) / (2 * fMax), '#39ff7a'], [Math.max(0, sim.V - (sim.vAtStart || 0)) / vMax, '#7ec8ff']];
    const nx = x + dx;
    ctx2.fillStyle = '#05080a'; ctx2.fillRect(x + 1, 0, dx + 6, H);
    vals.forEach(([v, col], i) => {
      const y = band * (i + 1) - 4 - Math.max(0, Math.min(1, v)) * (band - 10);
      ctx2.strokeStyle = col; ctx2.lineWidth = 2; ctx2.beginPath();
      ctx2.moveTo(x, lastY[i] == null ? y : lastY[i]); ctx2.lineTo(nx, y); ctx2.stroke();
      lastY[i] = y;
    });
    ctx2.fillStyle = '#20282e';
    for (let i = 1; i < 3; i++) ctx2.fillRect(0, band * i, W, 1);
    x = nx; if (x >= W) { x = 0; lastY.fill(null); }
  }
  function curveLabels() {
    if (!ctx2) return;
    ctx2.fillStyle = '#7d8891'; ctx2.font = `${Math.round(H / 18)}px sans-serif`;
    ['P cmH2O', 'Débit L/min', 'Vol ml'].forEach((l, i) => ctx2.fillText(l, 4, (H / 3) * i + H / 16));
  }

  // ----- the patient, and the separate patient monitor (SpO2 is not on the ventilator) -----
  // A simple side-view drawing: the chest rises with the volume, the circuit hangs open when disconnected.
  const isTrach = pt.interface === 'trachéotomie';
  function drawing() {
    return `<svg class="vpat-svg" viewBox="0 0 240 120" role="img" aria-label="${esc(t('vent.drawing'))}">
      <rect x="20" y="96" width="210" height="8" rx="3" class="bed"/>
      <g id="vp-body">
        <path id="vp-chest" class="skin" d=""/>
        <circle cx="196" cy="74" r="17" class="skin"/>
        ${isTrach
          ? `<rect x="168" y="80" width="12" height="9" rx="2" class="iface"/><g id="vp-secr"><circle cx="171" cy="78" r="2.4" class="secr"/><circle cx="176" cy="76" r="1.8" class="secr"/></g>`
          : `<path d="M203 62 q14 4 10 22 q-10 4 -18 -6 z" class="iface" id="vp-mask"/><g id="vp-leak"><path d="M214 60 l8 -6 M216 66 l9 -2" class="leak"/></g>`}
      </g>
      <path id="vp-tube" class="tube" d=""/>
    </svg>`;
  }
  function renderPatient() {
    patEl.innerHTML = `<div class="vpat-h"><b>${esc(pt.label)}</b><span id="vp-iface"></span></div>
      <div class="vpat-mon"><span class="k">${esc(t('vent.patMonitor'))}</span><span>SpO2 <b id="vp-spo2"></b></span><span>${esc(t('vent.pulse'))} <b id="vp-pulse"></b></span></div>
      <div class="vpat-draw">${drawing()}</div>
      <div class="vpat-v"><span>${esc(t('vent.ownRate'))} <b>${pt.rate}/min</b></span><span>${esc(t('vent.effort'))} <b id="vp-effort"></b></span><span class="cue" id="vp-cue"></span></div>
      <div class="vpat-c">
        <span class="vo2">O2 <button type="button" class="btn" data-pat="o2-" aria-label="${esc(t('vent.o2less'))}">−</button><b id="vp-o2"></b><button type="button" class="btn" data-pat="o2+" aria-label="${esc(t('vent.o2more'))}">+</button></span>
        ${isTrach ? `<button type="button" class="btn" data-pat="suction">${esc(t('vent.suction'))}</button>`
          : `<button type="button" class="btn" data-pat="mask">${esc(t('vent.reposition'))}</button>`}
        <button type="button" class="btn" data-pat="sit" id="vp-sit"></button>
        <button type="button" class="btn" data-pat="disc" id="vp-disc"></button>
      </div>
      <p class="vpat-say" id="vp-say" aria-live="polite"></p>`;
    updatePatient();
  }
  function updatePatient() {
    const P = dev.patient;
    const tired = sim.drive > 1.15 || sim.spo2 < 0.9;
    $('vp-iface').textContent = pt.interface + (P.disconnected ? ' · ' + t('vent.disconnected') : '');
    const sp = Math.round(sim.spo2 * 100);
    const spEl = $('vp-spo2'); spEl.textContent = sp + ' %'; spEl.className = sp < 90 ? 'low' : '';
    $('vp-pulse').textContent = Math.round(mon.pulse) + '/min';
    const eff = sim.drive < 0.2 ? 'none' : sim.effort * sim.drive >= 14 ? 'strong' : sim.effort * sim.drive >= 8 ? 'medium' : 'weak';
    $('vp-effort').textContent = t('vent.effort.' + eff);
    const cue = $('vp-cue'); cue.className = 'cue ' + (tired ? 'bad' : 'ok'); cue.textContent = t(tired ? 'vent.tired' : 'vent.comfortable');
    $('vp-o2').textContent = P.o2Lmin + ' L/min';
    $('vp-disc').textContent = t(P.disconnected ? 'vent.reconnect' : 'vent.disconnect');
    $('vp-sit').textContent = t(P.sitUp ? 'vent.lieDown' : 'vent.sitUp');
    const secr = root.querySelector('#vp-secr'); if (secr) secr.style.display = (P.secretions || 0) > 0.2 || (P.tubeBlock || 0) > 0.2 ? '' : 'none';
    const leak = root.querySelector('#vp-leak'); if (leak) leak.style.display = (P.maskLeakK || 0) > 1 ? '' : 'none';
    const say = $('vp-say'); if (patSay && patSay.until < now()) patSay = null; say.textContent = patSay ? patSay.text : '';
  }
  let patSay = null;
  const patMsg = (key) => { patSay = { text: t(key), until: now() + 4000 }; };
  // Every frame: the chest follows the lung volume, and sitting up tilts the body.
  function animatePatient() {
    const chest = root.querySelector('#vp-chest'); if (!chest) return;
    const rise = Math.max(0, Math.min(1, sim.V / (sim.C * 20))) * 12;
    chest.setAttribute('d', `M40 96 L40 ${74 - rise * 0.4} Q100 ${62 - rise} 170 ${70 - rise * 0.6} L178 92 L178 96 Z`);
    const up = dev.patient.sitUp, a = -22 * Math.PI / 180;
    root.querySelector('#vp-body').setAttribute('transform', up ? 'rotate(-22 40 96)' : '');
    // Where the interface is, turned with the body when sitting up.
    const [ix, iy] = isTrach ? [174, 82] : [214, 66];
    const end = up ? [40 + (ix - 40) * Math.cos(a) - (iy - 96) * Math.sin(a), 96 + (ix - 40) * Math.sin(a) + (iy - 96) * Math.cos(a)] : [ix, iy];
    const tube = root.querySelector('#vp-tube');
    tube.setAttribute('d', dev.patient.disconnected ? `M232 6 Q236 40 226 58` : `M236 4 Q${end[0] + 24} ${end[1] - 6} ${end[0]} ${end[1]}`);
  }

  // ----- keys -----
  const now = () => performance.now();
  const say = (key, ms = 3500) => { dev.msg = { text: t(key), until: now() + ms }; renderLive(); };
  const pressed = new Set();
  let hold = null;

  function startHold(kind) { if (!hold) hold = { kind, start: now(), dur: kind === 'start' ? menu.holdStartStopMs : menu.holdUnlockMs }; }
  function cancelHold(kind) { if (hold && (!kind || hold.kind === kind)) { hold = null; const h = screen.querySelector('#vhold'); if (h) h.hidden = true; } }
  function updateHold() {
    if (!hold) return;
    const h = screen.querySelector('#vhold');
    const f = Math.min(1, (now() - hold.start) / hold.dur);
    if (h) { h.hidden = false; h.querySelector('i').style.width = (f * 100) + '%'; h.querySelector('span').textContent = t(hold.kind === 'start' ? (dev.running ? 'vent.holdStop' : 'vent.holdStart') : 'vent.holdUnlock'); }
    if (f >= 1) {
      const kind = hold.kind; cancelHold();
      if (kind === 'unlock') { dev.home = false; say('vent.unlocked'); renderScreen(); }
      else if (!dev.running) { dev.running = true; started(alarms, sim.t); params = resolve(device, dev); say('vent.started'); renderScreen(); }
      else { dev.stopConfirmUntil = now() + menu.stopConfirmS * 1000; say('vent.confirmStop', menu.stopConfirmS * 1000); }
    }
  }

  function setMode(m) {
    dev.modeShown = m;
    if (!isSimulated(device, m)) return;
    dev.mode = m;
    if (!dev.settings[m]) dev.settings[m] = defaultsFor(device, m);
  }

  function changeValue(dir) {
    const pid = curPage().id, id = items()[dev.sel];
    if (id == null) return;
    if (pid === 'mode') {
      if (dev.home && id !== 'devmode') return say('vent.locked');
      if (id === 'ventilation') {
        const vs = menu.ventilation, i = vs.indexOf(ventilationOf(device, dev.modeShown));
        const v = vs[Math.min(vs.length - 1, Math.max(0, i + dir))];
        setMode(v.modes.find((m) => isSimulated(device, m)) || v.modes[0]);
      } else if (id === 'breath') {
        const list = ventilationOf(device, dev.modeShown).modes;
        setMode(list[Math.min(list.length - 1, Math.max(0, list.indexOf(dev.modeShown) + dir))]);
      } else if (id === 'devmode') {
        if (dev.home) return say('vent.unlockHow');
        if (dir > 0) dev.confirm = { text: t('vent.confirmHome'), yes: () => { dev.home = true; say('vent.homeOn'); } };
      }
    } else if (pid === 'others') {
      if (id !== 'circuit') return;
      if (dev.home) return say('vent.locked');
      if (dev.running) return say('vent.circuitStandby');
      dev.circuit = dev.circuit === 'leak' ? 'valve' : 'leak';
      for (const st of Object.values(dev.settings)) if (st.peep === OFF && dev.circuit === 'leak') st.peep = device.settings.peep.min;
    } else if (pid.startsWith('setup') || pid.startsWith('alarm')) {
      if (dev.home) return say('vent.locked');
      if (pid.startsWith('setup')) {
        const st = dev.settings[dev.mode];
        st[id] = stepValue(device.settings[id], st[id], dir, context(st, dev.mode, dev.circuit, id));
      } else {
        const def = device.alarms[id];
        if (def.onOff) dev.limits[id] = stepValue(def, dev.limits[id], dir);
        else { const nv = stepValue(def, dev.limits[id] == null ? OFF : dev.limits[id], dir, {}); dev.limits[id] = nv === OFF ? null : nv; }
      }
    }
    params = resolve(device, dev);
    renderScreen();
  }

  function nav(i) {
    if (dev.confirm) {
      if (i === 0) { const y = dev.confirm.yes; dev.confirm = null; y(); }
      else if (i === SECS.length - 1) dev.confirm = null;
      renderScreen(); return;
    }
    if (dev.sec === i) dev.page = (pagesOf(i).indexOf(curPage()) + 1) % pagesOf(i).length;
    else { dev.sec = i; dev.page = 0; }
    dev.sel = items().length ? 0 : -1;
    renderScreen();
  }

  function press(key) {
    initAudio();
    if (key === 'switch') {
      if (dev.power === 'off') { dev.power = 'boot'; renderScreen(); setTimeout(() => { if (dev.power === 'boot') { dev.power = 'on'; dev.sec = 0; dev.page = 0; dev.sel = 0; renderScreen(); } }, 1200); return; }
      if (dev.power !== 'on') return;
      if (!dev.running) { dev.power = 'off'; dev.confirm = null; renderScreen(); return; }
      if (now() < dev.stopConfirmUntil) { dev.running = false; dev.stopConfirmUntil = -1; params = resolve(device, dev); say('vent.stopped'); renderScreen(); return; }
      return say('vent.stopFirst');
    }
    if (dev.power !== 'on') return;
    if (key.startsWith('nav')) return nav(+key.slice(3));
    if (key === 'pause') { audioPause(alarms, sim.t, menu.audioPauseS); renderLive(); return; }
    if (key === 'start') { startHold('start'); return; }
    const n = items().length;
    if (key === 'up' || key === 'down') { if (n) { dev.sel = (dev.sel + (key === 'up' ? -1 : 1) + n) % n; renderScreen(); } return; }
    if (key === 'plus' || key === 'minus') {
      if (pressed.has('plus') && pressed.has('minus')) { if (dev.home) startHold('unlock'); return; }
      changeValue(key === 'plus' ? 1 : -1);
    }
  }

  const onDown = (ev) => {
    const b = ev.target.closest('[data-key]'); if (!b) return;
    ev.preventDefault();
    pressed.add(b.dataset.key); b.classList.add('down');
    press(b.dataset.key);
  };
  const onUp = (ev) => {
    const b = ev.target.closest && ev.target.closest('[data-key]');
    for (const el of root.querySelectorAll('.down')) if (!b || el === b) el.classList.remove('down');
    if (!b) { pressed.clear(); cancelHold(); return; }
    pressed.delete(b.dataset.key);
    if (b.dataset.key === 'start') cancelHold('start');
    if (b.dataset.key === 'plus' || b.dataset.key === 'minus') cancelHold('unlock');
  };
  const onClick = (ev) => {
    const tool = ev.target.closest('[data-tool]');
    if (tool) {
      if (tool.dataset.tool === 'help') { dev.help = !dev.help; vdev.classList.toggle('show-help', dev.help); tool.setAttribute('aria-pressed', String(dev.help)); }
      if (tool.dataset.tool === 'sound') { dev.sound = !dev.sound; tool.setAttribute('aria-pressed', String(dev.sound)); }
      if (tool.dataset.tool === 'end') showDebrief();
      return;
    }
    const pb = ev.target.closest('[data-pat]'); if (!pb) return;
    const a = pb.dataset.pat;
    if (a === 'o2+') dev.patient.o2Lmin = Math.min(15, dev.patient.o2Lmin + 1);
    if (a === 'o2-') dev.patient.o2Lmin = Math.max(0, dev.patient.o2Lmin - 1);
    if (a === 'disc') dev.patient.disconnected = !dev.patient.disconnected;
    if (a === 'sit') dev.patient.sitUp = !dev.patient.sitUp;
    if (a === 'mask') { patMsg((dev.patient.maskLeakK || 0) > M.maskResidualK + 0.5 ? 'vent.maskFixed' : 'vent.maskOk'); dev.patient.maskLeakK = M.maskResidualK; }
    if (a === 'suction') { patMsg((dev.patient.secretions || 0) > 0.2 || (dev.patient.tubeBlock || 0) > 0.2 ? 'vent.suctionDone' : 'vent.suctionNothing'); dev.patient.secretions = 0; dev.patient.tubeBlock = 0; }
    params = resolve(device, dev);
    updatePatient();
  };
  const noMenu = (e) => e.preventDefault();
  vdev.addEventListener('pointerdown', onDown);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
  vdev.addEventListener('contextmenu', noMenu);
  root.addEventListener('click', onClick);

  // ----- sound (manual p.110: high = 3 signals then 2 more; medium = 3 lower signals; information = 1 low signal) -----
  let ac = null, nextBeep = 0;
  function initAudio() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { ac = null; } } }
  function beep(freq, at, len = 0.12) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = freq; o.type = 'square'; g.gain.value = 0.05;
    o.connect(g).connect(ac.destination); o.start(at); o.stop(at + len);
  }
  function sound() {
    if (!ac || !dev.sound || !audible(alarms, sim.t)) return;
    const a = top(alarms); if (!a || ac.currentTime < nextBeep) return;
    const tt = ac.currentTime;
    if (a.priority === 'high') { [0, 0.18, 0.36, 0.9, 1.08].forEach((d) => beep(880, tt + d)); nextBeep = tt + 5; }
    else if (a.priority === 'medium') { [0, 0.25, 0.5].forEach((d) => beep(600, tt + d)); nextBeep = tt + 8; }
    else { beep(440, tt, 0.2); nextBeep = tt + 15; }
  }

  // ----- loop -----
  let raf = 0, last = now(), acc = 0, stepN = 0, lastLive = 0;
  function frame() {
    const tnow = now();
    acc += Math.min(0.1, (tnow - last) / 1000); last = tnow;
    while (acc >= DT) {
      acc -= DT;
      step(sim, params, pt, M);
      if (++stepN % 2 === 0 && ctx2) plot();
      if (stepN % 10 === 0) { mon = monitor(sim, pt, M); evaluate(alarms, device.alarms, dev.limits, sim, params, mon); }
    }
    const on = dev.power === 'on', l = leds(alarms);
    $('led-red').classList.toggle('on', on && l.red);
    $('led-yellow').classList.toggle('on', on && l.yellow);
    $('led-pause').classList.toggle('on', on && paused(alarms, sim.t));
    updateHold(); animatePatient();
    if (tnow - lastLive > 300) { lastLive = tnow; scenarioTick(); renderLive(); updatePatient(); curveLabels(); }
    if (ended) return;
    sound();
    raf = requestAnimationFrame(frame);
  }
  // ----- the scenario: tasks checked a few times a second, events that happen to the patient, the debrief -----
  let ended = false;
  const mmss = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
  function renderTasks() {
    if (!scn) return;
    $('vtasks').innerHTML = shownTasks(scn, run).map((k) => `<li class="${run.done[k.id] != null ? 'done' : ''}">${esc(sayAppel(k.text))}${k.optional ? ` <small>(${esc(t('vent.optional'))})</small>` : ''}${run.done[k.id] != null ? ` <small>✓ ${mmss(run.done[k.id])}</small>` : ''}</li>`).join('');
  }
  function scenarioTick() {
    if (!scn || ended) return;
    const m = { ...mon, vtPerKg: mon.vt != null ? mon.vt / pt.weightKg : null };
    const out = tick(run, scn, { dev, mon: m, active: alarms.active, paused: paused(alarms, sim.t) && count(alarms) > 0 }, sim.t);
    if (out.events.length) {
      params = resolve(device, dev);
      for (const ev of out.events) {
        patSay = { text: sayAppel(ev.say), until: now() + 12000 };
        $('vlog').insertAdjacentHTML('afterbegin', `<li><small>${mmss(sim.t)}</small> ${esc(sayAppel(ev.say))}</li>`);
      }
    }
    if (out.events.length || out.tasks.length) renderTasks();
    if (run.finished && !run.finishedShown) { run.finishedShown = true; $('vlog').insertAdjacentHTML('afterbegin', `<li class="ok">${esc(t('vent.allDone'))}</li>`); }
  }
  function showDebrief() {
    ended = true; cancelAnimationFrame(raf);
    if (ac) { ac.close(); ac = null; }
    const d = debrief(run, scn);
    const missed = d.rows.filter((r) => r.t == null && !r.optional && r.fiche);
    root.innerHTML = `<div class="vent">${banner()}<section class="vdebrief">
      <p class="vscn-k">${esc(t('vent.debrief'))}</p><h1 class="page">${esc(scn.title)}</h1>
      <p class="vdeb-score">${esc(t('vent.debrief.score', { done: d.done, total: d.total, time: mmss(sim.t) }))}</p>
      <ol class="vdeb-rows">${d.rows.map((r) => `<li class="${r.t == null ? (r.optional ? 'opt' : 'miss') : 'done'}">
        <span>${esc(sayAppel(r.text))}${r.optional ? ` <small>(${esc(t('vent.optional'))})</small>` : ''}</span>
        <b>${r.t == null ? esc(t(r.optional ? 'vent.debrief.notDone' : 'vent.debrief.missed')) : mmss(r.t)}${r.inOrder === false ? ` <small>${esc(t('vent.debrief.order'))}</small>` : ''}</b></li>`).join('')}</ol>
      ${d.events.length ? `<h2 class="about-h">${esc(t('vent.debrief.events'))}</h2><ul class="vlog">${d.events.map((e) => `<li><small>${mmss(e.t)}</small> ${esc(sayAppel(e.say))}</li>`).join('')}</ul>` : ''}
      <h2 class="about-h">${esc(t('vent.debrief.patient'))}</h2>
      <p>${esc(t('vent.debrief.values', { spo2: Math.round(sim.spo2 * 100), vt: mon.vt != null ? Math.round(mon.vt) : '—', rate: mon.rate != null ? Math.round(mon.rate) : '—' }))}${scn.showPaco2 ? ' ' + esc(t('vent.debrief.paco2', { paco2: Math.round(sim.paco2) })) : ''}</p>
      ${missed.length ? `<h2 class="about-h">${esc(t('vent.debrief.read'))}</h2><ul class="vdeb-fiches">${[...new Set(missed.map((r) => r.fiche))].map((id) => `<li>${ficheLink(id)}</li>`).join('')}</ul>` : ''}
      <div class="btns"><a class="btn primary" href="#/ventilateur/scenario/${esc(scn.id)}?r=${Date.now()}">${esc(t('vent.again'))}</a><a class="btn" href="#/ventilateur">${esc(t('vent.back'))}</a></div>
    </section></div>`;
    window.scrollTo(0, 0);
  }

  renderScreen(); renderPatient(); renderTasks();
  raf = requestAnimationFrame(frame);

  return () => {
    ended = true; cancelAnimationFrame(raf);
    window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp);
    if (ac) ac.close();
  };
}

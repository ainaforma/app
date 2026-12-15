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
  OFF, isSimulated, defaultsFor, setupItems, alarmItems, stepValue, format, context, resolve, ventilationOf, setupDevice
} from '../vent/settings.js';
import { withAppel } from '../vent/escalation.js';
import { site } from '../content.js';

const device = ventilateur && ventilateur.device;
const banner = () => `<p class="vent-banner">${esc(device.banner)}</p>`;
const sayAppel = (text) => withAppel(site, text);
const fiches = () => (ventilateur && ventilateur.fiches) || [];
// The units the hospital has (Vivo 50 and Vivo 65 types at HVMM): the learner picks one; remembered on this phone.
const MODEL_KEY = 'aina.vent.model';
const models = () => (ventilateur && ventilateur.models) || ['vivo50'];
function modelId() { let m = null; try { m = localStorage.getItem(MODEL_KEY); } catch { /* private mode */ } return models().includes(m) ? m : models()[0]; }
function setModel(m) { try { localStorage.setItem(MODEL_KEY, m); } catch { /* private mode */ } }

export function ventIndex() {
  if (!device) return `<p>${esc(t('notFound'))}</p>`;
  return `<h1 class="page">${esc(device.name)}</h1>${banner()}
    <p class="note">${esc(t('vent.audience'))}</p>
    <div class="idx-list">
      <a class="idx" href="#/ventilateur/libre"><span class="idx-t"><b>${esc(t('vent.free'))}</b><small>${esc(t('vent.free.desc'))}</small></span><span class="idx-s">${esc(t('vent.open'))}</span></a>
      ${ventilateur.protocole ? `<a class="idx" href="#/ventilateur/protocole"><span class="idx-t"><b>${esc(ventilateur.protocole.title)}</b><small>${esc(t('vent.protocole.desc'))}</small></span><span class="idx-s">${esc(t('vent.open'))}</span></a>` : ''}
      <a class="idx" href="#/ventilateur/fiches"><span class="idx-t"><b>${esc(t('vent.fiches'))}</b><small>${esc(t('vent.fiches.desc'))}</small></span><span class="idx-s">${esc(t('vent.open'))}</span></a>
    </div>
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

// ---------- the hospital's protocol (transcribed; translation shown with the original) ----------

export function ventProtocole() {
  const P = ventilateur && ventilateur.protocole;
  if (!P) return `<p>${esc(t('notFound'))}</p>`;
  return `<h1 class="page">${esc(P.title)}</h1>${banner()}
    <p class="note">${esc(t('vent.protocole.source', { source: P.source }))}</p>
    ${P.sections.map((x) => `<section class="proto" id="p-${esc(x.id)}"><h2 class="about-h">${esc(x.title)} <small>p.${x.page}</small></h2>
      <ul class="proto-l">${x.fr.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
      <details class="proto-en"><summary>${esc(t('vent.protocole.original'))} : ${esc(x.en_title)}</summary><ul class="proto-l">${x.en.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></details>
    </section>`).join('')}
    ${[...(P.notes || []), ...(P.inconsistencies || [])].map((n) => `<p class="note">${esc(n)}</p>`).join('')}`;
}

// ---------- the Fiches ----------

export function ventFiches() {
  if (!device) return `<p>${esc(t('notFound'))}</p>`;
  const group = (kind) => `<h2 class="about-h">${esc(t('vent.fiches.' + kind))}</h2><div class="idx-list">${fiches().filter((f) => f.kind === kind)
    .map((f) => `<a class="idx" href="#/ventilateur/fiches/${esc(f.id)}"><span class="idx-t"><b>${esc(f.title)}</b></span></a>`).join('')}</div>`;
  return `<h1 class="page">${esc(t('vent.fiches'))}</h1>${banner()}${['geste', 'alarme', 'reglage'].map(group).join('')}`;
}

// The English words to look for on the display: the labels of the settings or alarms the Fiche is about.
const onScreen = (f) => [...new Set((f.keys || []).map((k) => (device.settings[k] || {}).label || (device.alarms[k] || {}).text).filter(Boolean))]
  .map((w) => `« ${w} »`).concat(f.screen ? [f.screen] : []).join(' · ');

export function ventFiche(id) {
  const f = fiches().find((x) => x.id === id);
  if (!f) return `<p>${esc(t('notFound'))}</p>`;
  const list = (cls, items) => items && items.length ? `<ul class="${cls}">${items.map((x) => `<li>${esc(sayAppel(x))}</li>`).join('')}</ul>` : '';
  return `<article class="fiche"><p class="fiche-k">${esc(t('vent.fiches.' + f.kind))}</p><h1 class="page">${esc(f.title)}</h1>
    <p>${esc(sayAppel(f.what))}</p>
    ${onScreen(f) ? `<p class="fiche-screen">${esc(t('vent.fiche.onScreen'))} <b>${esc(onScreen(f))}</b></p>` : ''}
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

// Mode libre: the chosen patient on a switched-off ventilator, to try anything.
export function mountVent(root, patientId) {
  const pt = device && ventilateur.patients.find((p) => p.id === patientId);
  if (!pt) { root.innerHTML = `<p>${esc(t('notFound'))}</p>`; return () => {}; }
  const M = device.model, menu = device.menu, SECS = menu.sections, PER = menu.itemsPerPage;
  const MID = modelId(), MD = device.models[MID];
  const LED = { ti: ['led ti" id="led-ti', 'Ti', 'vent.led.ti'], mains: ['led mains on', '~', 'vent.led.mains'], dc: ['led', '⎓', 'vent.led.dc'],
    battery: ['led', '▭', 'vent.led.battery'], battery2: ['led', '◁▭', 'vent.led.battery2'], alarm: ['led alarm" id="led-alarm', '△', 'vent.led.alarm'],
    alarm2: ['led', '', 'vent.led.alarm'], pause: ['led pause" id="led-pause', '🔕', 'vent.led.pause'] };
  const keyLabel = (k) => (MD.arrows && k.id === 'minus' ? '◀' : MD.arrows && k.id === 'plus' ? '▶' : k.label);
  const keyHelp = (id) => t((MD.arrows && (id === 'minus' || id === 'plus') ? 'vent.help65.' : 'vent.help.') + id);

  const dev = Object.assign(setupDevice(device, pt), { sec: 3, page: 0, sel: -1, msg: null, confirm: null, help: false, sound: true, patientMode: 'adult', pending: null });
  if (dev.power === 'on') { dev.sec = 0; dev.sel = 0; }

  const sim = createSim(pt, M);
  const alarms = createAlarms();
  if (dev.running) started(alarms, 0);
  let params = resolve(device, dev);
  let mon = monitor(sim, pt, M);

  const SC = device.screen;
  root.innerHTML = `<div class="vent">${banner()}
    ${models().length > 1 ? `<div class="vmodels" role="group" aria-label="${esc(t('vent.model'))}">${models().map((m) => `<button type="button" class="btn${m === MID ? ' on' : ''}" data-model="${m}" aria-pressed="${m === MID}">${esc(device.models[m].label)}</button>`).join('')}</div>` : ''}
    <div class="vdev m-${MID} t-${MD.theme}">
      <div class="vtop">
        <span class="vbrand">${esc(t('vent.brand'))} · ${esc(MD.label)}</span>
        <button type="button" class="vswitch" data-key="switch" aria-label="${esc(t('vent.key.switch'))}">I/O</button>
      </div>
      <div class="vface">
        <div class="vleds">${MD.leds.map((l) => `<span class="${LED[l][0]}" title="${esc(t(LED[l][2]))}"></span><i>${LED[l][1]}</i>`).join('')}
        </div>
        <div class="vscreen" id="vscreen"></div>
      </div>
      <div class="vnavkeys">${SECS.map((x, i) => `<button type="button" class="vkey nav" data-key="nav${i}" aria-label="${esc(t('vent.key.nav'))} ${i + 1}"><small class="vhelp">${esc(x.label)}</small></button>`).join('')}</div>
      <p class="vcoach" id="vcoach" aria-live="polite"></p>
      <p class="vhelp">${esc(t('vent.help.nav'))}</p>
      <div class="vkeys">
        <div class="vcross">${KEYS.map((k) => `<button type="button" class="vkey k-${k.id}" data-key="${k.id}" aria-label="${esc(t('vent.key.' + k.id))}">${keyLabel(k)}<small class="vhelp">${esc(keyHelp(k.id))}</small></button>`).join('')}</div>
        <div class="vside">
          <button type="button" class="vkey wide start" data-key="start">Start/Stop<small class="vhelp">${esc(t('vent.help.start'))}</small></button>
          <button type="button" class="vkey wide" data-key="pause">🔕<small class="vhelp">${esc(t('vent.help.pause'))}</small></button>
          <button type="button" class="vkey info" data-key="info" aria-label="${esc(t('vent.key.info'))}">i</button>
        </div>
      </div>
      <p class="vhelp vhelp-switch">${esc(t('vent.help.switch'))} ${esc(t(MD.arrows ? 'vent.help65.unlock' : 'vent.help.unlock'))}${MD.confirm ? ' ' + esc(t('vent.help65.next')) : ''}</p>
    </div>
    <div class="vpat" id="vpat"></div>
    <div class="btns vtools">
      <button type="button" class="btn" data-tool="help" aria-pressed="false">${esc(t('vent.helpBtn'))}</button>
      <button type="button" class="btn" data-tool="sound" aria-pressed="true">${esc(t('vent.sound'))}</button>
      <a class="btn" href="#/ventilateur/fiches">${esc(t('vent.fiches'))}</a>
    </div>
  </div>`;
  const $ = (id) => root.querySelector('#' + id);
  const screen = $('vscreen'), patEl = $('vpat'), vdev = root.querySelector('.vdev');

  // ----- sections, pages, lines -----
  const pageItems = (pid) => {
    if (pid === 'mode') return MD.patientMode ? ['ventilation', 'breath', 'patientMode', 'devmode', 'reset'] : ['ventilation', 'breath', 'devmode', 'reset'];
    if (pid.startsWith('setup')) {
      const list = setupItems(device, dev.mode);
      // Rows seen on the Vivo 65 Settings page that the simulator shows but does not run (PScalc, Target Volume…).
      const extra = list.includes('pinsp') ? MD.extraSetup : [];
      return chunk(list.concat(extra), PER, +pid.slice(5) - 1);
    }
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
    if (k === 'ie') return String(v);
    if (k === 'mv' || k === 'ti') return v.toFixed(1);
    return Math.round(v);
  };
  // Mode page: ventilation (Pressure/Volume/CPAP) + breath mode (Support/MPV/Assist/Control/SIMV) give the mode.
  const MO = menu.modeOf;
  const ventOf = (m) => ventilationOf(device, m).id;
  const breathOf = (m) => { const map = MO[ventOf(m)] || {}; return Object.keys(map).find((b) => map[b] === m) || null; };
  const chips = (list, on, allowed = () => true) => `<div class="vchips">${list.map((c) => `<span class="${c.id === on ? 'on' : ''}${allowed(c.id) ? '' : ' na'}">${esc(c.label)}</span>`).join('')}</div>`;
  const valCell = (k) => `<span><i>${esc(k === 'vt' || k === 'mv' ? volLabel(k) : device.monitor[k].label)}</i><b>${esc(String(fmtMon(k, mon[k])))}</b></span>`;
  const MP = device.monitorPage;
  const greyed = (k) => MP.unavailable[k] || (k === 'leak' && dev.circuit === 'valve') || (k === 'rise' && dev.mode === 'VCV(A)');
  const monCell = (k) => {
    const def = MP.unavailable[k] || device.monitor[k];
    const label = k === 'vt' || k === 'mv' ? volLabel(k) : def.label;
    return `<span class="${greyed(k) ? 'na' : ''}"><i>${esc(label)}${def.unit ? `<small> (${esc(def.unit)})</small>` : ''}</i><b>${greyed(k) ? '' : esc(String(fmtMon(k, mon[k])))}</b></span>`;
  };
  const monPage = () => `<div class="vallvals">${MP.columns.map((col) => `<div>${col.map(monCell).join('')}</div>`).join('')}</div><p class="vhint">${esc(SC.curvesHint)}</p>`;

  // The Vivo 50 puts the unit in the label; the Vivo 65 after the value, pressures with one decimal ("15.0 cmH2O").
  const unitLabel = (label, unit) => (MD.decimals || !unit ? label : `${label} (${unit})`);
  // The device is in English: decimal point, not comma.
  function withUnit(def, v) {
    if (typeof v === 'string') v = v.replace(',', '.');
    if (!MD.decimals || typeof v !== 'number' && !/^[\d.]+$/.test(String(v))) return v;
    const n = def.unit === 'cmH2O' ? Number(v).toFixed(MD.decimals) : String(v);
    return def.unit ? `${n} ${def.unit}` : n;
  }
  function line(id, i) {
    const pid = curPage().id, cls = dev.sel === i ? 'sel' : '';
    if (pid === 'mode' || id === 'circuit') {
      let label, body;
      if (id === 'ventilation') { label = SC.ventilationMode; body = chips(menu.ventilation, ventOf(dev.modeShown)); }
      if (id === 'breath') { const v = ventOf(dev.modeShown); label = SC.breathMode; body = chips(menu.breathModes, breathOf(dev.modeShown), (b) => !!(MO[v] || {})[b]); }
      if (id === 'patientMode') { label = SC.patientMode; body = chips([{ id: 'adult', label: SC.adult }, { id: 'paed', label: SC.paediatric }], dev.patientMode); }
      if (id === 'devmode') { label = SC.deviceMode; body = chips([{ id: 'clinical', label: SC.clinical }, { id: 'home', label: SC.home }], dev.home ? 'home' : 'clinical'); }
      if (id === 'reset') return `<li class="vopt vbtn ${cls}"><span>${esc(SC.reset)}</span></li>`;
      if (id === 'circuit') { label = SC.circuit; body = chips(device.circuits, dev.circuit); }
      return `<li class="vopt ${cls}"><span>${esc(label)}</span>${body}</li>`;
    }
    let label, value;
    if (id === 'pretest') { label = SC.pretest; value = ''; }
    else if (MD.extraSetup.includes(id)) {
      const st = dev.settings[dev.mode], pv = (v) => withUnit({ unit: 'cmH2O' }, v);
      label = SC[id];
      value = id === 'pscalc' ? pv(st.pinsp - (st.peep === OFF ? 0 : st.peep)) : id === 'targetVolume' ? 'Off' : pv(st.pinsp);
      label = unitLabel(label, null);
    } else if (pid.startsWith('setup')) {
      const def = device.settings[id];
      label = unitLabel(def.label, def.unit);
      value = withUnit(def, format(def, dev.settings[dev.mode][id]));
    } else {
      const def = device.alarms[id];
      label = unitLabel(def.label, def.unit);
      value = withUnit(def, format(def, def.onOff ? dev.limits[id] : (dev.limits[id] == null ? OFF : dev.limits[id])));
    }
    const lock = dev.home ? ' 🔒' : '';
    return `<li class="${cls}"><span>${esc(label)}</span><b>${esc(String(value))}${lock}</b></li>`;
  }

  function renderNav() {
    const btns = root.querySelectorAll('.vnavkeys .vkey');
    const labels = dev.power !== 'on' ? ['', '', '', '', '']
      : dev.confirm ? [SC.yes, '', '', '', SC.no]
        : dev.pending ? ['', '', '', SC.cancel, SC.next]
          : SECS.map((x) => x.label);
    btns.forEach((b, i) => { if (i < SECS.length) b.classList.toggle('on', !dev.confirm && dev.power === 'on' && i === dev.sec); });
    const nf = screen.querySelector('.vnavfield');
    const plain = !dev.confirm && !dev.pending;
    if (nf) nf.innerHTML = (dev.pending ? `<p class="vpress">${esc(SC.pressNext)}</p>` : '') + labels.map((l, i) => `<span class="${plain && i === dev.sec ? 'on' : ''}">${esc(l)}</span>`).join('');
    nf && nf.classList.toggle('pending', !!dev.pending);
  }

  function renderScreen() {
    if (dev.power === 'off') { screen.className = 'vscreen off'; screen.innerHTML = ''; coach(t('vent.offMsg'), 0); renderNav(); return; }
    screen.className = 'vscreen';
    if (dev.power === 'boot') { screen.innerHTML = ''; coach(t('vent.boot'), 1500); renderNav(); return; }
    const pg = curPage(), pages = pagesOf(dev.sec), pid = pg.id;
    const full = ['monitor', 'curves', 'trends'].includes(pid);   // pages that use the whole width (photo of a Monitor page)
    let body;
    if (pid === 'monitor') body = monPage();
    else if (pid === 'curves') body = `<div class="vmon"><canvas id="vcurves"></canvas></div>`;
    else if (pid === 'trends') { body = '<p class="vempty"></p>'; coach(t('vent.trendsNotSimulated'), 5000); }
    else if (pid === 'history') {
      const log = alarms.log.slice().reverse();
      body = `<ul class="vlist vhist">${log.length ? log.map((e) => `<li class="h-${e.priority}"><span>${esc(clock(e.t))}</span><b>${esc(e.text)}</b></li>`).join('') : `<li><span>${esc(SC.noHistory)}</span></li>`}</ul>`;
    } else body = `<ul class="vlist">${items().map(line).join('')}</ul>`;
    const BG = device.bargraphs;
    const scale = (max, tick) => Array.from({ length: max / tick + 1 }, (_, i) => `<i style="left:${(i * tick / max) * 100}%">${i * tick}</i>`).join('');
    const bars = dev.running ? `<div class="vbars">
        <div class="vbarrow"><div class="vbarbox"><em>${esc(SC.pressureBar)}</em><div class="vscale">${scale(BG.pressureMax, BG.pressureTick)}</div><div class="vbar" id="vbar-p"><i class="fill"></i><i class="mark peep"></i><i class="mark lo"></i><i class="mark hi"></i></div></div><b id="vbar-p-n"></b></div>
        <div class="vbarrow"><div class="vbarbox"><em>${esc(SC.volumeBar)}</em><div class="vscale">${scale(BG.volumeMax, BG.volumeTick)}</div><div class="vbar" id="vbar-v"><i class="fill"></i><i class="mark lo"></i><i class="mark hi"></i></div></div><b id="vbar-v-n"></b></div>
      </div>` : `<p class="vstandby">${esc(SC.standby)}</p>`;
    const alarmRow = `<div class="vmonhead"><div class="valarm" id="valarm"></div><span class="vicons" id="vicons"></span></div>`;
    const ctx = `<div class="vctx"><b>${esc(pg.title)}</b><span>${pages.length > 1 ? `${pages.indexOf(pg) + 1}(${pages.length})` : ''}</span><span id="vclock">${hhmm()}</span></div>`;
    const left = `<div class="vleft"><div class="vtitle"><b>${esc(dev.mode + (MD.patientMode ? '-' + (dev.patientMode === 'paed' ? SC.paediatric : SC.adult) : ''))}</b>${dev.home ? '<span>🔒</span>' : ''}</div>${bars}
      ${full ? '' : `<div class="vmonbox"><p class="vpane-t">${esc(SC.monitoring)}</p>${alarmRow}<div class="vfield">${device.field.map(valCell).join('')}</div></div>`}</div>`;
    screen.innerHTML = full
      ? `<div class="vsc full">${left}<div class="vright">${ctx}${alarmRow}<div class="vbody">${body}</div></div></div><div class="vnavfield"></div><div class="vhold" id="vhold" hidden><i></i></div>`
      : `<div class="vsc">${left}<div class="vright">${ctx}<div class="vbody">${body}</div></div></div><div class="vnavfield"></div><div class="vhold" id="vhold" hidden><i></i></div>`;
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
    if (barEl) {
      barEl.className = 'valarm' + (a ? ' p-' + a.priority : '');
      barEl.textContent = a ? a.text + (n > 1 ? ' »' : '') + (paused(alarms, sim.t) ? `  🔕 ${Math.ceil(alarms.pausedUntil - sim.t)}` : '') : '';
    }
    const ic = screen.querySelector('#vicons');
    if (ic) ic.textContent = `▮▮▮ ${dev.circuit === 'valve' ? '⇄' : '≈'} ${dev.patient.disconnected ? '✕' : '🧍'}`;
    const cEl = $('vcoach'), cm = dev.confirm ? dev.confirm.text : (dev.msg && (dev.msg.until === 0 || dev.msg.until > now()) ? dev.msg.text : '');
    if (cEl.textContent !== cm) cEl.textContent = cm;
    const st = dev.settings[dev.mode];
    const setPeep = dev.mode === 'CPAP' ? st.cpap : (st.peep === OFF ? 0 : st.peep);
    const BG = device.bargraphs, vNow = dev.running ? Math.max(0, sim.V - (sim.vAtStart || 0)) : 0;   // nothing measured in standby
    bar('vbar-p', sim.paw, BG.pressureMax, { peep: setPeep, lo: dev.limits.lowP, hi: dev.limits.highP });
    bar('vbar-v', vNow, BG.volumeMax, { lo: dev.limits.lowVt, hi: dev.limits.highVt });
    const pn = screen.querySelector('#vbar-p-n'), vn = screen.querySelector('#vbar-v-n');
    if (pn) { pn.textContent = Math.round(sim.paw); vn.textContent = Math.round(vNow); }
    const vals = screen.querySelector('.vallvals'), f = screen.querySelector('.vfield');
    const tiLed = $('led-ti'); tiLed.classList.toggle('on', dev.running && sim.phase === 'insp' && sim.patientBreath);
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
          : `<path d="M203 62 q14 4 10 22 q-10 4 -18 -6 z" class="iface" id="vp-mask"/><g id="vp-holes"><circle cx="208" cy="70" r="1.3" class="hole"/><circle cx="210" cy="74" r="1.3" class="hole"/><circle cx="211" cy="78" r="1.3" class="hole"/></g><g id="vp-leak"><path d="M214 60 l8 -6 M216 66 l9 -2" class="leak"/></g>`}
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
        <button type="button" class="btn" data-pat="mounted" id="vp-mounted"></button>
        ${isTrach ? '' : `<button type="button" class="btn" data-pat="maskType" id="vp-masktype"></button>`}
        <button type="button" class="btn" data-pat="sit" id="vp-sit"></button>
        <button type="button" class="btn" data-pat="disc" id="vp-disc"></button>
      </div>
      <div class="vpat-c vpat-prob"><span class="k">${esc(t('vent.provoke'))}</span>
        ${isTrach ? `<button type="button" class="btn" data-pat="p-secr">${esc(t('vent.provoke.secretions'))}</button>
          <button type="button" class="btn" data-pat="p-block">${esc(t('vent.provoke.block'))}</button>`
          : `<button type="button" class="btn" data-pat="p-leak">${esc(t('vent.provoke.leak'))}</button>`}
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
    $('vp-mounted').textContent = t('vent.mounted.' + P.mounted);
    const mt = root.querySelector('#vp-masktype'); if (mt) mt.textContent = t(P.maskVented ? 'vent.mask.on' : 'vent.mask.off');
    const holes = root.querySelector('#vp-holes'); if (holes) holes.style.display = P.maskVented ? '' : 'none';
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
  // Teaching hints in French go to the line under the screen, never on the display (it shows only the device's words).
  function coach(text, ms = 3500) { dev.msg = { text, until: ms ? now() + ms : 0 }; const c = $('vcoach'); if (c) c.textContent = text; }
  const say = (key, ms = 3500) => { coach(t(key), ms); renderLive(); };
  const pressed = new Set();
  let hold = null;

  function startHold(kind) { if (!hold) hold = { kind, start: now(), dur: kind === 'start' ? menu.holdStartStopMs : menu.holdUnlockMs }; }
  function cancelHold(kind) { if (hold && (!kind || hold.kind === kind)) { hold = null; const h = screen.querySelector('#vhold'); if (h) h.hidden = true; } }
  function updateHold() {
    if (!hold) return;
    const h = screen.querySelector('#vhold');
    const f = Math.min(1, (now() - hold.start) / hold.dur);
    if (h) { h.hidden = false; h.querySelector('i').style.width = (f * 100) + '%'; }
    coach(t(hold.kind === 'start' ? (dev.running ? 'vent.holdStop' : 'vent.holdStart') : 'vent.holdUnlock'), 600);
    if (f >= 1) {
      const kind = hold.kind; cancelHold();
      if (kind === 'unlock') { dev.home = false; say('vent.unlocked'); renderScreen(); }
      else if (!dev.running) { dev.running = true; started(alarms, sim.t); params = resolve(device, dev); say('vent.started'); renderScreen(); }
      else { dev.stopConfirmUntil = now() + menu.stopConfirmS * 1000; say('vent.confirmStop', menu.stopConfirmS * 1000); }
    }
  }

  function setMode(m) {
    dev.modeShown = m;
    if (!isSimulated(device, m)) { coach(t('vent.modeNotSimulated', { mode: m, current: dev.mode }), 5000); return; }
    dev.mode = m;
  }

  function changeValue(dir) {
    const pid = curPage().id, id = items()[dev.sel];
    if (id == null) return;
    if (MD.extraSetup.includes(id)) return say('vent.rowNotSimulated');
    const editable = !dev.home && (pid.startsWith('setup') || pid.startsWith('alarm') || (pid === 'mode' && ['ventilation', 'breath', 'patientMode'].includes(id)) || (pid === 'others' && id === 'circuit' && !dev.running));
    if (MD.confirm && editable && !dev.pending) dev.pending = JSON.stringify({ mode: dev.mode, modeShown: dev.modeShown, patientMode: dev.patientMode, circuit: dev.circuit, settings: dev.settings, limits: dev.limits });
    if (pid === 'mode') {
      if (dev.home && id !== 'devmode') return say('vent.locked');
      if (id === 'ventilation') {
        const vs = menu.ventilation, i = vs.findIndex((v) => v.id === ventOf(dev.modeShown));
        const v = vs[Math.min(vs.length - 1, Math.max(0, i + dir))];
        if (v.id === 'cpap') setMode('CPAP');
        else { const map = MO[v.id], b = breathOf(dev.modeShown); setMode(map[b] || map.ac); }
      } else if (id === 'breath') {
        const map = MO[ventOf(dev.modeShown)] || {};
        const avail = menu.breathModes.map((b) => b.id).filter((b) => map[b]);
        if (!avail.length) return;
        const j = avail.indexOf(breathOf(dev.modeShown));
        setMode(map[avail[Math.min(avail.length - 1, Math.max(0, j + dir))]]);
      } else if (id === 'patientMode') {
        dev.patientMode = dir > 0 ? 'paed' : 'adult';
        if (dev.patientMode === 'paed') coach(t('vent.paedNote'), 5000);
      } else if (id === 'devmode') {
        if (dev.home) return say('vent.unlockHow');
        if (dir > 0) dev.confirm = { text: t('vent.confirmHome'), yes: () => { dev.home = true; say('vent.homeOn'); } };
      } else if (id === 'reset') {
        dev.confirm = { text: t('vent.confirmReset', { mode: dev.mode }), yes: () => { dev.settings[dev.mode] = defaultsFor(device, dev.mode); say('vent.resetDone'); } };
      }
    } else if (pid === 'others') {
      if (id === 'pretest') {
        // The pre-use test (simplified): in standby, it reports the circuit it finds and whether it matches the setting.
        if (dev.running) return say('vent.pretest.standby');
        const m = dev.patient.mounted;
        return say(m === 'simple' ? 'vent.pretest.simple' : m === dev.circuit ? 'vent.pretest.ok.' + m : 'vent.pretest.mismatch.' + m, 7000);
      }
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
    if (!dev.pending) params = resolve(device, dev);
    renderScreen();
  }

  function nav(i) {
    if (dev.pending) {
      if (i === SECS.length - 1) { dev.pending = null; params = resolve(device, dev); say('vent.applied'); }
      else if (i === SECS.length - 2) { Object.assign(dev, JSON.parse(dev.pending)); dev.pending = null; say('vent.cancelled'); }
      else say('vent.nextOrCancel');
      renderScreen(); return;
    }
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
      if (dev.power === 'off') { dev.power = 'boot'; renderScreen(); setTimeout(() => { if (dev.power === 'boot') { dev.power = 'on'; dev.sec = 0; dev.page = 0; dev.sel = 0; dev.msg = null; coach(''); renderScreen(); } }, 1200); return; }
      if (dev.power !== 'on') return;
      if (!dev.running) { dev.power = 'off'; dev.confirm = null; dev.pending = null; renderScreen(); return; }
      if (now() < dev.stopConfirmUntil) { dev.running = false; dev.stopConfirmUntil = -1; params = resolve(device, dev); say('vent.stopped'); renderScreen(); return; }
      return say('vent.stopFirst');
    }
    if (dev.power !== 'on') return;
    if (key.startsWith('nav')) return nav(+key.slice(3));
    if (key === 'pause') { audioPause(alarms, sim.t, menu.audioPauseS); renderLive(); return; }
    if (key === 'info') return say('vent.infoNotSimulated');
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
    const mb = ev.target.closest('[data-model]');
    if (mb) { setModel(mb.dataset.model); window.dispatchEvent(new HashChangeEvent('hashchange')); return; }
    const tool = ev.target.closest('[data-tool]');
    if (tool) {
      if (tool.dataset.tool === 'help') { dev.help = !dev.help; vdev.classList.toggle('show-help', dev.help); tool.setAttribute('aria-pressed', String(dev.help)); }
      if (tool.dataset.tool === 'sound') { dev.sound = !dev.sound; tool.setAttribute('aria-pressed', String(dev.sound)); }
      return;
    }
    const pb = ev.target.closest('[data-pat]'); if (!pb) return;
    const a = pb.dataset.pat;
    if (a === 'o2+') dev.patient.o2Lmin = Math.min(15, dev.patient.o2Lmin + 1);
    if (a === 'o2-') dev.patient.o2Lmin = Math.max(0, dev.patient.o2Lmin - 1);
    if (a === 'disc') dev.patient.disconnected = !dev.patient.disconnected;
    if (a === 'sit') dev.patient.sitUp = !dev.patient.sitUp;
    // Problems the learner causes on purpose, to see the alarms and practise the fix (reposition, suction).
    if (a === 'maskType') { dev.patient.maskVented = !dev.patient.maskVented; patMsg(dev.patient.maskVented ? 'vent.mask.onMsg' : 'vent.mask.offMsg'); }
    if (a === 'mounted') {
      const order = ['leak', 'valve', 'simple'];
      dev.patient.mounted = order[(order.indexOf(dev.patient.mounted) + 1) % order.length];
      patMsg('vent.mounted.msg.' + dev.patient.mounted);
    }
    if (a === 'p-leak') { dev.patient.maskLeakK = M.problemLeakK; patMsg('vent.provoked.leak'); }
    if (a === 'p-secr') { dev.patient.secretions = M.problemSecretions; patMsg('vent.provoked.secretions'); }
    if (a === 'p-block') { dev.patient.tubeBlock = M.problemBlock; patMsg('vent.provoked.block'); }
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
    const al = $('led-alarm'); al.classList.toggle('on', on && (l.red || l.yellow)); al.classList.toggle('red', !!l.red);
    $('led-pause').classList.toggle('on', on && paused(alarms, sim.t));
    updateHold(); animatePatient();
    if (tnow - lastLive > 300) { lastLive = tnow; renderLive(); updatePatient(); curveLabels(); }
    sound();
    raf = requestAnimationFrame(frame);
  }
  renderScreen(); renderPatient();
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp);
    if (ac) ac.close();
  };
}

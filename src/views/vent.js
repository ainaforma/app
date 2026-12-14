// Ventilateur (type Vivo 50): index, patient choice for Mode libre, and the device screen.
// The panel is our own generic design; only the control logic follows the real device (keys, menus, hold to
// start/stop, side switch to confirm the stop, Home mode lock, 60 s audio pause), because the point is muscle memory.
import { t } from '../i18n.js';
import { esc } from '../util.js';
import { ventilateur } from '../content.js';
import { createSim, step, monitor, DT } from '../vent/lung.js';
import { createAlarms, evaluate, started, audioPause, paused, audible, top, leds } from '../vent/alarms.js';
import {
  OFF, isSimulated, defaultsFor, setupItems, alarmItems, defaultLimits, stepValue, format, context, resolve
} from '../vent/settings.js';

const device = ventilateur && ventilateur.device;
const banner = () => `<p class="vent-banner">${esc(device.banner)}</p>`;

export function ventIndex() {
  if (!device) return `<p>${esc(t('notFound'))}</p>`;
  return `<h1 class="page">${esc(device.name)}</h1>${banner()}
    <div class="idx-list">
      <a class="idx" href="#/ventilateur/libre"><span class="idx-t"><b>${esc(t('vent.free'))}</b><small>${esc(t('vent.free.desc'))}</small></span><span class="idx-s">${esc(t('vent.open'))}</span></a>
      <div class="idx off"><span class="idx-t"><b>${esc(t('vent.scenarios'))}</b><small>${esc(t('vent.soon'))}</small></span></div>
      <div class="idx off"><span class="idx-t"><b>${esc(t('vent.fiches'))}</b><small>${esc(t('vent.soon'))}</small></span></div>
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

// ---------- the device ----------

const KEYS = [
  { id: 'up', label: '▲' }, { id: 'down', label: '▼' }, { id: 'minus', label: '−' }, { id: 'plus', label: '+' }
];

export function mountVent(root, patientId) {
  const pt = device && ventilateur.patients.find((p) => p.id === patientId);
  if (!pt) { root.innerHTML = `<p>${esc(t('notFound'))}</p>`; return () => {}; }
  const M = device.model, menu = device.menu;
  const tabs = menu.tabs;

  const dev = {
    power: 'off', bootUntil: 0, running: false, stopConfirmUntil: -1,
    mode: 'PSV', modeShown: 'PSV', circuit: pt.interface === 'trachéotomie' ? 'valve' : 'leak', home: false,
    settings: {}, limits: defaultLimits(device), tab: 0, sel: 0, msg: null, help: false, sound: true,
    patient: { disconnected: false, o2Lmin: 0, maskLeakK: 0 }
  };
  dev.settings[dev.mode] = defaultsFor(device, dev.mode);
  for (const m of ['CPAP', 'PCV(A)', 'VCV(A)']) dev.settings[m] = defaultsFor(device, m);
  if (dev.circuit === 'valve') dev.mode = dev.modeShown = 'PCV(A)';

  const sim = createSim(pt, M);
  sim.V = 0;
  const alarms = createAlarms();
  let params = resolve(device, dev);
  let mon = monitor(sim, pt, M);

  root.innerHTML = `<div class="vent">${banner()}
    <div class="vdev">
      <div class="vtop">
        <span class="led red" id="led-red" title="${esc(t('vent.led.red'))}"></span>
        <span class="led yellow" id="led-yellow" title="${esc(t('vent.led.yellow'))}"></span>
        <span class="led trig" id="led-trig" title="${esc(t('vent.led.trig'))}"></span>
        <span class="vbrand">${esc(t('vent.brand'))}</span>
        <button type="button" class="vswitch" data-key="switch" aria-label="${esc(t('vent.key.switch'))}">I/O</button>
      </div>
      <div class="vscreen" id="vscreen"></div>
      <div class="vkeys">
        ${KEYS.map((k) => `<button type="button" class="vkey" data-key="${k.id}" aria-label="${esc(t('vent.key.' + k.id))}">${k.label}<small class="vhelp">${esc(t('vent.help.' + k.id))}</small></button>`).join('')}
        <button type="button" class="vkey wide start" data-key="start">Start/Stop<small class="vhelp">${esc(t('vent.help.start'))}</small></button>
        <button type="button" class="vkey wide" data-key="pause">🔕 ${esc(t('vent.key.pause'))}<small class="vhelp">${esc(t('vent.help.pause'))}</small></button>
      </div>
      <p class="vhelp vhelp-switch">${esc(t('vent.help.switch'))} ${esc(t('vent.help.unlock'))}</p>
    </div>
    <div class="vpat" id="vpat"></div>
    <div class="btns vtools">
      <button type="button" class="btn" data-tool="help" aria-pressed="false">${esc(t('vent.helpBtn'))}</button>
      <button type="button" class="btn" data-tool="sound" aria-pressed="true">${esc(t('vent.sound'))}</button>
    </div>
  </div>`;
  const $ = (id) => root.querySelector('#' + id);
  const screen = $('vscreen'), patEl = $('vpat');
  const vdev = root.querySelector('.vdev');

  // ----- screen -----
  const items = () => {
    const id = tabs[dev.tab].id;
    if (id === 'mode') return ['mode', 'circuit', 'devmode'];
    if (id === 'setup') return setupItems(device, dev.mode);
    if (id === 'alarm') return alarmItems(device);
    return [];
  };
  const fmtMon = (k, v) => {
    if (v == null) return '—';
    if (k === 'ie') return v.replace('.', ',');
    if (k === 'mv' || k === 'ti') return v.toFixed(1).replace('.', ',');
    return Math.round(v);
  };
  const itemRow = (id, i) => {
    const page = tabs[dev.tab].id;
    let label, value, note = '';
    if (page === 'mode') {
      if (id === 'mode') { label = t('vent.item.mode'); value = dev.modeShown; if (!isSimulated(device, dev.modeShown)) note = t('vent.notSimulated'); }
      if (id === 'circuit') { label = t('vent.item.circuit'); value = device.circuits.find((c) => c.id === dev.circuit).label; }
      if (id === 'devmode') { label = t('vent.item.devmode'); value = t(dev.home ? 'vent.home' : 'vent.clinical'); }
    } else if (page === 'setup') {
      const def = device.settings[id];
      label = def.label + (def.unit ? ` (${def.unit})` : '');
      value = format(def, dev.settings[dev.mode][id]);
      if (def.simulated === false) note = t('vent.noEffect');
    } else {
      const def = device.alarms[id];
      label = def.label + (def.unit ? ` (${def.unit})` : '');
      value = format(def, dev.limits[id] == null ? OFF : dev.limits[id]);
    }
    const lock = dev.home && page !== 'mode' ? ' 🔒' : '';
    return `<li class="${dev.sel === i + 1 ? 'sel' : ''}"><span>${esc(label)}</span><b>${esc(value)}${lock}</b>${note ? `<small>${esc(note)}</small>` : ''}</li>`;
  };
  const field = () => `<div class="vfield">${device.field.map((k) => `<span><i>${esc(device.monitor[k].label)}</i><b>${esc(String(fmtMon(k, mon[k])))}</b></span>`).join('')}</div>`;

  function renderScreen() {
    if (dev.power === 'off') { screen.className = 'vscreen off'; screen.innerHTML = `<p class="vmsg-off">${esc(t('vent.offMsg'))}</p>`; return; }
    screen.className = 'vscreen';
    if (dev.power === 'boot') { screen.innerHTML = `<p class="vboot">${esc(t('vent.boot'))}</p>`; return; }
    const page = tabs[dev.tab].id;
    const status = `${dev.mode} · ${device.circuits.find((c) => c.id === dev.circuit).label} · ${t(dev.running ? 'vent.running' : 'vent.standby')}${dev.home ? ' · 🔒 ' + t('vent.home') : ''}`;
    let body;
    if (page === 'monitor') {
      body = `<div class="vmon"><canvas id="vcurves"></canvas><div class="vvals" id="vvals"></div></div>`;
    } else if (page === 'history') {
      const log = alarms.log.slice().reverse();
      body = `<ul class="vlist vhist">${log.length ? log.map((e) => `<li><span>${esc(clock(e.t))}</span><b>${esc(e.text)}</b></li>`).join('') : `<li><span>${esc(t('vent.noHistory'))}</span></li>`}</ul>${field()}`;
    } else {
      body = `<ul class="vlist">${items().map(itemRow).join('')}</ul>${field()}`;
    }
    screen.innerHTML = `<div class="vtabs${dev.sel === 0 ? ' sel' : ''}">${tabs.map((x, i) => `<span class="${i === dev.tab ? 'on' : ''}">${esc(x.label)}</span>`).join('')}</div>
      <div class="vstatus">${esc(status)}</div>
      <div class="valarm" id="valarm"></div><div class="vmsgline" id="vmsgline" hidden></div>
      ${body}
      <div class="vhold" id="vhold" hidden><i></i><span></span></div>`;
    if (page === 'monitor') setupCanvas();
    renderLive();
  }
  const clock = (sec) => { const s = Math.floor(sec); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  // Values that change every breath, without rebuilding the screen.
  function renderLive() {
    if (dev.power !== 'on') return;
    const a = top(alarms);
    const bar = screen.querySelector('#valarm');
    if (bar) {
      const msg = dev.msg && dev.msg.until > now() ? dev.msg.text : null;
      const isPaused = paused(alarms, sim.t) && a;
      bar.className = 'valarm' + (a ? ' p-' + a.priority : '');
      bar.textContent = a ? a.text + (isPaused ? ` · 🔕 ${Math.ceil(alarms.pausedUntil - sim.t)} s` : '') : '';
      const ml = screen.querySelector('#vmsgline');
      ml.hidden = !msg; ml.textContent = msg || '';
    }
    const vals = screen.querySelector('#vvals');
    if (vals) {
      const keys = ['ppeak', 'peep', 'vt', 'mv', 'rate', 'leak', 'spo2', 'fio2', 'ie', 'ti', 'spontPct', 'pmean'];
      vals.innerHTML = keys.map((k) => `<span><i>${esc(device.monitor[k].label)}</i><b>${esc(String(fmtMon(k, mon[k])))}</b></span>`).join('');
    } else {
      const f = screen.querySelector('.vfield');
      if (f) f.outerHTML = field();
    }
  }

  // ----- curves -----
  let cv, ctx2, W = 0, H = 0, x = 0;
  const WINDOW = 8;     // seconds across the screen
  function setupCanvas() {
    cv = screen.querySelector('#vcurves');
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    W = cv.width = Math.round(r.width * dpr); H = cv.height = Math.round(r.height * dpr);
    ctx2 = cv.getContext('2d'); ctx2.scale(1, 1); x = 0;
    ctx2.fillStyle = '#05080a'; ctx2.fillRect(0, 0, W, H);
  }
  const lastY = [null, null, null];
  function plot() {
    if (!ctx2 || !cv.isConnected) return;
    const band = H / 3, dx = W / (WINDOW / 0.02);
    const pMax = Math.max(30, (dev.limits.highP || 30) + 5);
    const fMax = 90, vMax = Math.max(600, (mon.vt || 0) * 1.5);
    const vals = [
      [sim.paw / pMax, 0, '#ffd23f'],
      [0.5 + (sim.qPat * 60) / (2 * fMax), 0, '#39ff7a'],
      [Math.max(0, sim.V - (sim.vAtStart || 0)) / vMax, 0, '#7ec8ff']
    ];
    const nx = x + dx;
    ctx2.fillStyle = '#05080a'; ctx2.fillRect(x + 1, 0, dx + 6, H);
    vals.forEach(([v, , col], i) => {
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

  // ----- patient strip (step 3 adds the full patient panel) -----
  function renderPatient() {
    patEl.innerHTML = `<div class="vpat-h"><b>${esc(pt.label)}</b><span id="vp-iface"></span></div>
      <div class="vpat-v"><span>SpO2 <b id="vp-spo2"></b></span><span>${esc(t('vent.ownRate'))} <b>${pt.rate}/min</b></span>
        <span class="cue" id="vp-cue"></span></div>
      <div class="vpat-c">
        <span class="vo2">O2 <button type="button" class="btn" data-pat="o2-" aria-label="${esc(t('vent.o2less'))}">−</button><b id="vp-o2"></b><button type="button" class="btn" data-pat="o2+" aria-label="${esc(t('vent.o2more'))}">+</button></span>
        <button type="button" class="btn" data-pat="disc" id="vp-disc"></button>
      </div>`;
    updatePatient();
  }
  function updatePatient() {
    const tired = sim.drive > 1.15 || sim.spo2 < 0.9;
    $('vp-iface').textContent = pt.interface + (dev.patient.disconnected ? ' · ' + t('vent.disconnected') : '');
    $('vp-spo2').textContent = Math.round(sim.spo2 * 100) + ' %';
    const cue = $('vp-cue'); cue.className = 'cue ' + (tired ? 'bad' : 'ok'); cue.textContent = t(tired ? 'vent.tired' : 'vent.comfortable');
    $('vp-o2').textContent = dev.patient.o2Lmin + ' L/min';
    $('vp-disc').textContent = t(dev.patient.disconnected ? 'vent.reconnect' : 'vent.disconnect');
  }

  // ----- keys -----
  const now = () => performance.now();
  const say = (key, ms = 3500) => { dev.msg = { text: t(key), until: now() + ms }; renderLive(); };
  const pressed = new Set();
  let hold = null;     // { kind: 'start' | 'unlock', start, dur }

  function startHold(kind) {
    if (hold) return;
    hold = { kind, start: now(), dur: kind === 'start' ? menu.holdStartStopMs : menu.holdUnlockMs };
  }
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

  function changeValue(dir) {
    const page = tabs[dev.tab].id, id = items()[dev.sel - 1];
    if (page === 'mode') {
      if (id === 'mode') {
        const ids = device.modes.map((m) => m.id);
        dev.modeShown = ids[(ids.indexOf(dev.modeShown) + dir + ids.length) % ids.length];
        if (isSimulated(device, dev.modeShown)) {
          if (dev.home) { dev.modeShown = dev.mode; return say('vent.locked'); }
          dev.mode = dev.modeShown;
          if (!dev.settings[dev.mode]) dev.settings[dev.mode] = defaultsFor(device, dev.mode);
        }
      } else if (id === 'circuit') {
        if (dev.home) return say('vent.locked');
        if (dev.running) return say('vent.circuitStandby');
        dev.circuit = dev.circuit === 'leak' ? 'valve' : 'leak';
        for (const st of Object.values(dev.settings)) if (st.peep === OFF && dev.circuit === 'leak') st.peep = device.settings.peep.min;
      } else if (id === 'devmode') {
        if (dev.home) return say('vent.unlockHow');
        dev.home = true; say('vent.homeOn');
      }
    } else if (page === 'setup' || page === 'alarm') {
      if (dev.home) return say('vent.locked');
      if (page === 'setup') {
        const st = dev.settings[dev.mode];
        st[id] = stepValue(device.settings[id], st[id], dir, context(st, dev.mode, dev.circuit, id));
      } else {
        const cur = dev.limits[id] == null ? OFF : dev.limits[id];
        const nv = stepValue(device.alarms[id], cur, dir, {});
        dev.limits[id] = nv === OFF ? null : nv;
      }
    }
    params = resolve(device, dev);
    renderScreen();
  }

  function press(key) {
    initAudio();
    if (key === 'switch') {
      if (dev.power === 'off') { dev.power = 'boot'; renderScreen(); setTimeout(() => { if (dev.power === 'boot') { dev.power = 'on'; dev.tab = 0; dev.sel = 0; renderScreen(); } }, 1200); return; }
      if (dev.power !== 'on') return;
      if (!dev.running) { dev.power = 'off'; renderScreen(); return; }
      if (now() < dev.stopConfirmUntil) { dev.running = false; dev.stopConfirmUntil = -1; params = resolve(device, dev); say('vent.stopped'); renderScreen(); return; }
      return say('vent.stopFirst');
    }
    if (dev.power !== 'on') return;
    if (key === 'pause') { audioPause(alarms, sim.t, menu.audioPauseS); renderLive(); return; }
    if (key === 'start') { startHold('start'); return; }
    const n = items().length;
    if (key === 'up') { dev.sel = (dev.sel - 1 + n + 1) % (n + 1); renderScreen(); return; }
    if (key === 'down') { dev.sel = (dev.sel + 1) % (n + 1); renderScreen(); return; }
    if (key === 'plus' || key === 'minus') {
      if (pressed.has('plus') && pressed.has('minus')) { if (dev.home) startHold('unlock'); return; }
      const dir = key === 'plus' ? 1 : -1;
      if (dev.sel === 0) { dev.tab = (dev.tab + dir + tabs.length) % tabs.length; renderScreen(); return; }
      changeValue(dir);
    }
  }

  const onDown = (ev) => {
    const b = ev.target.closest('[data-key]'); if (!b) return;
    ev.preventDefault();
    const key = b.dataset.key;
    pressed.add(key); b.classList.add('down');
    press(key);
  };
  const onUp = (ev) => {
    const b = ev.target.closest('[data-key]');
    for (const el of root.querySelectorAll('.vkey.down, .vswitch.down')) if (!b || el === b) el.classList.remove('down');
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
      return;
    }
    const pb = ev.target.closest('[data-pat]'); if (!pb) return;
    const a = pb.dataset.pat;
    if (a === 'o2+') dev.patient.o2Lmin = Math.min(15, dev.patient.o2Lmin + 1);
    if (a === 'o2-') dev.patient.o2Lmin = Math.max(0, dev.patient.o2Lmin - 1);
    if (a === 'disc') dev.patient.disconnected = !dev.patient.disconnected;
    params = resolve(device, dev);
    updatePatient();
  };
  vdev.addEventListener('pointerdown', onDown);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
  vdev.addEventListener('contextmenu', (e) => e.preventDefault());
  root.addEventListener('click', onClick);

  // ----- sound -----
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
    if (a.priority === 'high') { [0, 0.18, 0.36].forEach((d) => beep(880, tt + d)); nextBeep = tt + 2.5; }
    else { [0, 0.25].forEach((d) => beep(660, tt + d)); nextBeep = tt + 5; }
  }

  // ----- loop -----
  let raf = 0, last = now(), acc = 0, stepN = 0, lastLive = 0;
  function frame() {
    const tnow = now();
    acc += Math.min(0.1, (tnow - last) / 1000); last = tnow;
    while (acc >= DT) {
      acc -= DT;
      step(sim, params, pt, M);
      if (++stepN % 2 === 0 && dev.power === 'on' && tabs[dev.tab].id === 'monitor') plot();
      if (stepN % 10 === 0) { mon = monitor(sim, pt, M); evaluate(alarms, device.alarms, dev.limits, sim, params, mon); }
    }
    if (dev.power === 'on') {
      const l = leds(alarms);
      $('led-red').classList.toggle('on', l.red);
      $('led-yellow').classList.toggle('on', l.yellow);
      $('led-trig').classList.toggle('on', dev.running && sim.phase === 'insp' && sim.patientBreath && sim.tPhase < 0.3);
    } else for (const id of ['led-red', 'led-yellow', 'led-trig']) $(id).classList.remove('on');
    updateHold();
    if (tnow - lastLive > 300) { lastLive = tnow; renderLive(); updatePatient(); if (tabs[dev.tab].id === 'monitor') curveLabels(); }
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

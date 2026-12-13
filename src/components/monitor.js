import { t } from '../i18n.js';
import { monitorSettings as S } from '../content.js';
import { load, save } from '../store.js';

// An anaesthesia-monitor look: moving traces on the left, numbers on the right, alarm line on top.
// Traces are drawn on small canvases with a sweep bar, like a real monitor. Light enough for cheap phones:
// one requestAnimationFrame loop, paused when the page is hidden; still traces if reduced motion is on.

function levelIn(S, key, v) {
  const s = S[key]; if (!s || v == null) return 0;
  if ((s.low && v <= s.low[1]) || (s.high && v >= s.high[1])) return 2;
  if ((s.low && v <= s.low[0]) || (s.high && v >= s.high[0])) return 1;
  return 0;
}

// waveform shapes, phase 0..1
function ecg(p) {
  const g = (c, w, a) => a * Math.exp(-((p - c) ** 2) / (2 * w * w));
  return g(0.12, 0.025, 0.12) - g(0.215, 0.008, 0.12) + g(0.235, 0.01, 1) - g(0.258, 0.01, 0.28) + g(0.48, 0.05, 0.28);
}
function pleth(p) {
  const up = p < 0.18 ? Math.sin((p / 0.18) * Math.PI / 2) : Math.exp(-(p - 0.18) * 3.2);
  return up + 0.12 * Math.exp(-((p - 0.42) ** 2) / 0.002);
}
function capno(p) {
  if (p < 0.08) return 0;
  if (p < 0.16) return (p - 0.08) / 0.08;
  if (p < 0.58) return 1 + (p - 0.16) * 0.12;
  if (p < 0.64) return (1.05) * (1 - (p - 0.58) / 0.06);
  return 0;
}

const ROWS = {
  hr: { wave: ecg, colour: '#39ff7a', label: 'ECG II', unit: '/min', period: (v) => 60 / Math.max(20, v.hr) },
  spo2: { wave: pleth, colour: '#3fd6ff', label: 'Pleth', unit: '%', period: (v) => 60 / Math.max(20, v.hr), amp: (v) => (v.spo2 < 85 ? 0.55 : 1) },
  etco2: { wave: capno, colour: '#ffe04a', label: 'CO2', unit: 'mmHg', period: () => 5, amp: (v) => Math.min(1.2, v.etco2 / 40) }
};
const NAMES = { hr: 'FC', spo2: 'SpO2', etco2: 'EtCO2', sys: 'PA' };

// alarms: optional per-scenario limits (e.g. for a child), same shape as content/core/monitor.json
export function createMonitor(root, show, alarms) {
  const A = { ...S, ...(alarms || {}) };
  const level = (key, val) => levelIn(A, key, val);
  let v = {}, raf = 0, last = 0, beepOn = load('beep', false), ac = null;
  const waves = show.filter((k) => ROWS[k]);
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  root.className = 'mon';
  root.innerHTML = `
    <div class="mon-alarm" aria-live="assertive"></div>
    ${waves.map((k) => `<div class="mon-row" data-k="${k}">
        <div class="mon-wave"><span>${ROWS[k].label}</span><canvas></canvas></div>
        <div class="mon-num" style="color:${ROWS[k].colour}"><b>${t('monitor.' + k)}</b><strong></strong><i>${ROWS[k].unit}</i></div>
      </div>`).join('')}
    ${show.includes('bp') ? `<div class="mon-row bp"><div class="mon-wave"><span>PNI · auto 3 min</span></div>
        <div class="mon-num"><b>${t('monitor.bp')}</b><strong></strong><i>mmHg</i></div></div>` : ''}
    <button class="mon-beep" type="button" aria-pressed="${beepOn}" title="Son">${beepOn ? '♪' : '♪̸'}</button>`;

  const tr = waves.map((k) => {
    const row = root.querySelector(`.mon-row[data-k="${k}"]`), cv = row.querySelector('canvas');
    return { k, row, cv, ctx: cv.getContext('2d'), x: 0, phase: Math.random(), prevY: null };
  });

  function size() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    tr.forEach((r) => {
      const w = r.cv.clientWidth, h = r.cv.clientHeight;
      r.cv.width = Math.round(w * dpr); r.cv.height = Math.round(h * dpr);
      r.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); r.w = w; r.h = h; r.x = 0; r.prevY = null;
      r.ctx.clearRect(0, 0, w, h);
      if (reduce) still(r);
    });
  }
  function yOf(r, val) { const a = ROWS[r.k].amp ? ROWS[r.k].amp(v) : 1; return r.h - 4 - val * a * (r.h - 10) * (r.k === 'hr' ? 0.8 : 0.85); }
  function still(r) {
    const c = r.ctx, per = ROWS[r.k].period(v), pxs = 40;
    c.clearRect(0, 0, r.w, r.h); c.strokeStyle = ROWS[r.k].colour; c.lineWidth = 1.6; c.beginPath();
    for (let x = 0; x <= r.w; x++) { const p = ((x / pxs) / per) % 1; const y = yOf(r, ROWS[r.k].wave(p)); x ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
  }
  function beep() {
    if (!beepOn) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(), now = ac.currentTime;
      // pitch falls as saturation falls, like a pulse oximeter
      o.frequency.value = 880 * Math.pow(2, -(100 - Math.max(50, v.spo2 || 100)) / 24);
      g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(0.12, now + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      o.connect(g); g.connect(ac.destination); o.start(now); o.stop(now + 0.14);
    } catch { /* no sound */ }
  }
  function frame() {
    const ts = performance.now(), dt = last ? Math.min(0.1, (ts - last) / 1000) : 0; last = ts;
    const speed = 50; // px per second
    tr.forEach((r) => {
      const c = r.ctx, per = ROWS[r.k].period(v), before = r.phase;
      const steps = Math.max(1, Math.round(speed * dt));
      c.strokeStyle = ROWS[r.k].colour; c.lineWidth = 1.6; c.lineJoin = 'round';
      for (let i = 0; i < steps; i++) {
        r.phase = (r.phase + (dt / steps) / per) % 1;
        const nx = r.x + (speed * dt) / steps, y = yOf(r, ROWS[r.k].wave(r.phase));
        c.clearRect(r.x + 1, 0, 14, r.h);
        if (r.prevY != null) { c.beginPath(); c.moveTo(r.x, r.prevY); c.lineTo(nx, y); c.stroke(); }
        r.x = nx; r.prevY = y;
        if (r.x >= r.w) { r.x = 0; r.prevY = null; }
      }
      if (r.k === 'hr' && before < 0.235 && (r.phase >= 0.235 || r.phase < before)) beep();
    });
  }
  // 25 frames a second is smooth enough and kind to cheap phones' batteries
  function startLoop() { if (!reduce && !raf && !document.hidden) { last = 0; raf = setInterval(frame, 40); } }
  function stopLoop() { clearInterval(raf); raf = 0; }
  const onVis = () => (document.hidden ? stopLoop() : startLoop());
  document.addEventListener('visibilitychange', onVis);
  window.addEventListener('resize', size);

  const btn = root.querySelector('.mon-beep');
  btn.onclick = () => { beepOn = !beepOn; save('beep', beepOn); btn.setAttribute('aria-pressed', beepOn); btn.textContent = beepOn ? '♪' : '♪̸'; if (beepOn) beep(); };

  function update(nv) {
    const old = v; v = { ...nv };
    waves.forEach((k) => {
      const row = root.querySelector(`.mon-row[data-k="${k}"]`), el = row.querySelector('strong'), L = level(k, v[k]);
      if (old[k] != null && old[k] !== v[k]) { row.classList.remove('chg'); void row.offsetWidth; row.classList.add('chg'); }
      el.textContent = v[k]; row.dataset.level = L;
    });
    if (show.includes('bp')) {
      const row = root.querySelector('.mon-row.bp'), L = level('sys', v.sys);
      row.querySelector('strong').innerHTML = `${v.sys}<small>/${v.dia}</small>`; row.dataset.level = L;
    }
    // the most serious alarm goes on the top line
    const al = ['spo2', 'hr', 'sys', 'etco2'].filter((k) => show.includes(k === 'sys' ? 'bp' : k))
      .map((k) => ({ k, L: level(k, v[k]) })).filter((a) => a.L).sort((a, b) => b.L - a.L)[0];
    const bar = root.querySelector('.mon-alarm');
    if (al) {
      const s = A[al.k], high = s.high && v[al.k] >= s.high[0];
      bar.textContent = `${al.L === 2 ? '*** ' : '** '}${NAMES[al.k]} ${v[al.k]} ${high ? 'HAUTE' : 'BASSE'}`;
      bar.dataset.level = al.L;
    } else { bar.textContent = ''; bar.dataset.level = 0; }
    if (reduce) tr.forEach(still);
  }

  requestAnimationFrame(() => { size(); startLoop(); });
  return {
    update,
    destroy() { stopLoop(); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('resize', size); try { ac && ac.close(); } catch { /* */ } }
  };
}

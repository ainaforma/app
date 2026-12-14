// Ventilator scenarios: the engine, pure (no DOM), unit-tested in scenario.test.js.
// A scenario (content/core/ventilateur/scenarios/*.json) has:
//   tasks:  goals checked automatically, each { id, text, check: [conditions], forS?, after?, afterEvent?, optional?, fiche? }
//   events: things that happen to the patient, each { id, at (s) | afterTask + delayS, from?: 'running', if?: [conditions],
//           set: {...}, say }. An event with "if" waits until its conditions hold (and may never happen).
// tick() is called a few times a second with the device, the monitored values and the alarms.

import { defaultsFor, defaultLimits } from './settings.js';

// The patient of a scenario (a preset with changes) or of Mode libre (the preset itself).
export function setupPatient(patients, scn, presetId) {
  const base = patients.find((p) => p.id === (scn ? scn.patient.preset : presetId));
  if (!base) return null;
  return scn ? { ...base, ...(scn.patient.set || {}), label: scn.patient.label || base.label } : base;
}

// The device at the start: switched off in Mode libre; as the scenario says otherwise.
export function setupDevice(device, pt, scn) {
  const st = (scn && scn.start) || {};
  const dev = {
    power: st.power || 'off', running: !!st.running, stopConfirmUntil: -1,
    mode: st.mode || 'PSV', circuit: scn ? scn.circuit : (pt.interface === 'trachéotomie' ? 'valve' : 'leak'), home: !!st.home,
    settings: {}, limits: { ...defaultLimits(device), ...(st.limits || {}) },
    patient: { disconnected: false, o2Lmin: 0, maskLeakK: 0, secretions: 0, tubeBlock: 0, sitUp: false, ...(st.patient || {}) }
  };
  for (const m of ['PSV', 'CPAP', 'PCV(A)', 'VCV(A)']) dev.settings[m] = { ...defaultsFor(device, m), ...((st.settings || {})[m] || {}) };
  if (!scn && dev.circuit === 'valve') dev.mode = 'PCV(A)';
  dev.modeShown = dev.mode;
  return dev;
}

// Condition kinds ("what"); check-content.mjs refuses any other.
export const CHECKS = ['power', 'running', 'mode', 'circuit', 'home', 'setting', 'limit', 'patient', 'monitor', 'paused', 'alarm'];
// Monitored values a condition may use: the screen's values plus a few the scenario sees (not the nurse).
export const MONITOR_KEYS = ['spo2', 'vt', 'vtPerKg', 'mv', 'rate', 'ppeak', 'peep', 'leak', 'missedPct', 'paco2'];

export function createRun() {
  return { tRun: null, done: {}, order: [], since: {}, fired: {}, finished: false };
}

const inRange = (c, v) => v != null && v !== false
  && (c.min == null || v >= c.min) && (c.max == null || v <= c.max) && (c.value === undefined || v === c.value);

// x: { dev, mon (with vtPerKg), active (alarm id → true), paused (audio paused while an alarm is active) }
export function holds(c, x) {
  const { dev } = x;
  switch (c.what) {
    case 'power': return dev.power === c.value;
    case 'running': return dev.running === c.value;
    case 'mode': return dev.mode === c.value;
    case 'circuit': return dev.circuit === c.value;
    case 'home': return !!dev.home === c.value;
    case 'setting': return inRange(c, (dev.settings[dev.mode] || {})[c.key]);
    case 'limit': return c.set ? dev.limits[c.key] != null && dev.limits[c.key] !== false : inRange(c, dev.limits[c.key]);
    case 'patient': {
      const v = dev.patient[c.key];
      if (typeof c.value === 'boolean') return !!v === c.value;
      return inRange(c, v == null ? 0 : v);
    }
    case 'monitor': return inRange(c, x.mon[c.key]);
    case 'paused': return !!x.paused === (c.value !== false);
    case 'alarm': return !!x.active[c.key] === (c.value !== false);
    default: return false;
  }
}

const visible = (task, run) => (!task.afterEvent || run.fired[task.afterEvent] != null) && (!task.after || run.done[task.after] != null);

// The tasks the nurse can see now: done ones, and those not waiting for an event or an earlier task.
export const shownTasks = (scn, run) => scn.tasks.filter((k) => run.done[k.id] != null || visible(k, run));

// One step of the scenario at time t (s). Applies the events' "set" to dev.patient and returns what happened.
export function tick(run, scn, x, t) {
  const out = { events: [], tasks: [] };
  if (run.finished) return out;
  if (run.tRun == null && x.dev.running) run.tRun = t;
  for (const ev of scn.events || []) {
    if (run.fired[ev.id] != null) continue;
    let ready = false;
    if (ev.at != null) ready = ev.from === 'running' ? run.tRun != null && t - run.tRun >= ev.at : t >= ev.at;
    else if (ev.afterTask) ready = run.done[ev.afterTask] != null && t - run.done[ev.afterTask] >= (ev.delayS || 0);
    if (ready && ev.if) ready = ev.if.every((c) => holds(c, x));
    if (!ready) continue;
    run.fired[ev.id] = t;
    Object.assign(x.dev.patient, ev.set || {});
    out.events.push(ev);
  }
  for (const k of scn.tasks) {
    if (run.done[k.id] != null || !visible(k, run)) continue;
    if (k.check.every((c) => holds(c, x))) {
      if (run.since[k.id] == null) run.since[k.id] = t;
      if (t - run.since[k.id] >= (k.forS || 0)) { run.done[k.id] = t; run.order.push(k.id); out.tasks.push(k); }
    } else run.since[k.id] = null;
  }
  run.finished = scn.tasks.every((k) => k.optional || run.done[k.id] != null);
  return out;
}

// The debrief: every task with its time (or missed), whether it came in the expected order, and its Fiche.
export function debrief(run, scn) {
  let lastIdx = -1;
  const rows = scn.tasks.map((k) => ({ id: k.id, text: k.text, fiche: k.fiche, optional: !!k.optional, t: run.done[k.id] ?? null }));
  const inOrder = {};
  for (const id of run.order) {
    const i = scn.tasks.findIndex((k) => k.id === id);
    inOrder[id] = i > lastIdx; if (i > lastIdx) lastIdx = i;
  }
  for (const r of rows) r.inOrder = r.t == null ? null : inOrder[r.id];
  const events = (scn.events || []).filter((ev) => run.fired[ev.id] != null).map((ev) => ({ id: ev.id, say: ev.say, t: run.fired[ev.id] }));
  const required = rows.filter((r) => !r.optional);
  return { rows, events, done: required.filter((r) => r.t != null).length, total: required.length };
}

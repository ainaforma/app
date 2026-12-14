// Each scenario is played through by a "good nurse" script, headless: every required task must be reached, in time,
// on the teaching model. This catches a scenario whose targets the model cannot reach. Also unit checks of the engine.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createSim, step, monitor, DT } from './lung.js';
import { createAlarms, evaluate, started, audioPause, paused, count } from './alarms.js';
import { resolve } from './settings.js';
import { createRun, tick, debrief, holds, setupPatient, setupDevice } from './scenario.js';

const dir = new URL('../../content/core/ventilateur/', import.meta.url);
const device = JSON.parse(readFileSync(new URL('device.json', dir), 'utf8'));
const patients = JSON.parse(readFileSync(new URL('patients.json', dir), 'utf8')).patients;
const scenarios = Object.fromEntries(readdirSync(new URL('scenarios/', dir)).filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(readFileSync(new URL('scenarios/' + f, dir), 'utf8'))).map((s) => [s.id, s]));

// Plays a scenario for up to maxS seconds. script: [{ when(ctx) → bool, act(ctx) }], each done once, in order.
function play(scn, script, maxS = 600) {
  const pt = setupPatient(patients, scn);
  const dev = setupDevice(device, pt, scn);
  const sim = createSim(pt, device.model), alarms = createAlarms(), run = createRun();
  if (dev.running) started(alarms, 0);
  let p = resolve(device, dev), mon = monitor(sim, pt, device.model), next = 0;
  const ctx = { dev, sim, alarms, run, get mon() { return mon; }, t: 0,
    start() { dev.running = true; started(alarms, sim.t); }, set(m, k, v) { dev.settings[m][k] = v; } };
  for (let n = 0; n < maxS * 10 && !run.finished; n++) {
    for (let i = 0; i < 10; i++) step(sim, p, pt, device.model);
    ctx.t = sim.t;
    mon = { ...monitor(sim, pt, device.model) };
    mon.vtPerKg = mon.vt != null ? mon.vt / pt.weightKg : null;
    evaluate(alarms, device.alarms, dev.limits, sim, p, mon);
    while (next < script.length && script[next].when(ctx)) { script[next].act(ctx); next++; }
    tick(run, scn, { dev, mon, active: alarms.active, paused: paused(alarms, sim.t) && count(alarms) > 0 }, sim.t);
    p = resolve(device, dev);
  }
  return { run, dev, sim, mon, d: debrief(run, scn) };
}
const always = () => true;
const fired = (id) => (c) => c.run.fired[id] != null;
const after = (s) => (c) => c.t >= s;
const missing = (r) => r.d.rows.filter((x) => !x.optional && x.t == null).map((x) => x.id).join(', ');

test('Scenario 1, CPAP au réveil: reachable', () => {
  const r = play(scenarios['cpap-reveil'], [
    { when: always, act: (c) => { c.dev.power = 'on'; c.dev.mode = 'CPAP'; c.set('CPAP', 'cpap', 10); c.start(); c.dev.patient.sitUp = true; c.dev.patient.o2Lmin = 2; } },
    { when: fired('fuite'), act: (c) => { c.dev.patient.maskLeakK = 0; } }
  ]);
  assert.ok(r.run.finished, 'not finished: ' + missing(r));
});

test('Scenario 2, VNI hypercapnie: missed efforts appear with the colleague\'s settings, and go with the right ones', () => {
  const scn = scenarios['vni-hypercapnie'];
  const bad = play(scn, [{ when: always, act: (c) => c.start() }], 150);
  assert.ok(bad.run.fired.efforts != null, 'with insensitive triggers and late cycling the patient\'s efforts are missed');
  const r = play(scn, [
    { when: always, act: (c) => c.start() },
    { when: after(40), act: (c) => { c.set('PSV', 'pinsp', 20); c.set('PSV', 'backupRate', 16); c.set('PSV', 'trigEx', 4); c.set('PSV', 'trigIn', 3); c.dev.limits.lowVt = 220; } }
  ]);
  assert.ok(r.run.finished, 'not finished: ' + missing(r));
  assert.ok(r.sim.paco2 < 60, `PaCO2 falls (${r.sim.paco2.toFixed(0)})`);
});

test('Scenario 3, fuite et alarmes: reachable, and the disconnection raises Pression basse', () => {
  let sawLowP = false;
  const r = play(scenarios['fuite-alarmes'], [
    { when: fired('fuite'), act: (c) => { c.dev.patient.maskLeakK = 0; } },
    { when: (c) => !!c.alarms.active.lowP, act: (c) => { sawLowP = true; audioPause(c.alarms, c.t, 60); } },
    { when: always, act: (c) => { c.dev.patient.disconnected = false; } }
  ]);
  assert.ok(sawLowP, 'low pressure alarm');
  assert.ok(r.run.finished, 'not finished: ' + missing(r));
  assert.ok(r.run.done.pause != null, 'audio pause counted');
});

test('Scenario 4, trachéotomie PCV(A): reachable, and secretions raise Vt bas', () => {
  let sawLowVt = false;
  const r = play(scenarios['trach-pcv'], [
    { when: always, act: (c) => { c.dev.power = 'on'; c.dev.circuit = 'valve'; c.dev.mode = 'PCV(A)'; c.set('PCV(A)', 'pinsp', 14); c.set('PCV(A)', 'peep', 5); c.set('PCV(A)', 'rate', 14); c.set('PCV(A)', 'ti', 1); c.dev.limits.lowVt = 250; c.start(); } },
    { when: (c) => !!c.alarms.active.lowVt, act: (c) => { sawLowVt = true; c.dev.patient.secretions = 0; } }
  ]);
  assert.ok(sawLowVt, 'low Vt alarm from the secretions');
  assert.ok(r.run.finished, 'not finished: ' + missing(r));
});

test('Scenario 5, trachéotomie VCV(A): the plug raises Pression haute, suction clears it', () => {
  let sawHighP = false;
  const r = play(scenarios['trach-vcv'], [
    { when: (c) => !!c.alarms.active.highP, act: (c) => { sawHighP = true; c.dev.patient.tubeBlock = 0; } }
  ]);
  assert.ok(sawHighP, 'high pressure alarm');
  assert.ok(r.run.finished, 'not finished: ' + missing(r));
});

test('Scenario 6, démarrage et arrêt: reachable', () => {
  const r = play(scenarios['demarrage-arret'], [
    { when: always, act: (c) => { c.dev.power = 'on'; c.set('PSV', 'pinsp', 14); c.set('PSV', 'peep', 5); c.set('PSV', 'backupRate', 12); c.start(); } },
    { when: after(10), act: (c) => { c.dev.home = true; } },
    { when: after(20), act: (c) => { c.dev.running = false; } },
    { when: after(22), act: (c) => { c.dev.power = 'off'; } }
  ]);
  assert.ok(r.run.finished, 'not finished: ' + missing(r));
});

test('Engine: order in the debrief, optional tasks, conditions', () => {
  const scn = { tasks: [{ id: 'a', check: [{ what: 'power', value: 'on' }] }, { id: 'b', check: [{ what: 'running', value: true }] },
    { id: 'c', optional: true, check: [{ what: 'paused' }] }], events: [] };
  const dev = { power: 'off', running: true, settings: {}, limits: {}, patient: {} };
  const run = createRun(), x = { dev, mon: {}, active: {}, paused: false };
  tick(run, scn, x, 1); dev.power = 'on'; tick(run, scn, x, 2);
  assert.ok(run.finished, 'optional task does not block the end');
  const d = debrief(run, scn);
  assert.deepEqual(d.rows.map((r) => r.inOrder), [false, true, null], 'b came before a');
  assert.equal(d.done, 2); assert.equal(d.total, 2);
  assert.ok(holds({ what: 'setting', key: 'peep', min: 4, max: 6 }, { dev: { mode: 'PSV', settings: { PSV: { peep: 5 } } } }));
  assert.ok(!holds({ what: 'patient', key: 'sitUp', value: true }, { dev: { patient: {} } }));
});

// npm test (also run by npm run check). The four checks the brief asks for, on the teaching model.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createSim, step, monitor, DT } from './lung.js';
import { createAlarms, evaluate, started, audioPause, paused, audible } from './alarms.js';

const device = JSON.parse(readFileSync(new URL('../../content/core/ventilateur/device.json', import.meta.url), 'utf8'));
const M = device.model;
const limits = Object.fromEntries(Object.entries(device.alarms).filter(([k]) => k[0] !== '_' && k !== 'verify').map(([k, v]) => [k, v.default]));
limits.lowVt = null; limits.lowMV = null;   // the passive test lung is not set up for volume alarms
const passive = { C: 50, R: 10, rate: 12, effort: 0, deadSpace: 150, paco2: 40, shunt: 0.05, shuntMin: 0.03, peepOpt: 5, weightKg: 70 };
const base = { running: true, disconnected: false, circuit: 'valve', peep: 5, pinsp: 20, rate: 10, ti: 1, riseMs: 0, trigLmin: null,
  expPct: 25, minTi: 0.3, maxTi: 3, backupRate: 10, backupTi: 1, vt: 500, flowPattern: 'square', o2Lmin: 0, maskLeakK: 0 };
const run = (s, p, pt, seconds, each) => { for (let i = 0; i < Math.round(seconds / DT); i++) { step(s, p, pt, M); if (each) each(); } };

test('PCV: Vt approaches ΔP·C·(1 − e^(−Ti/τ)), τ = R·C', () => {
  const p = { ...base, mode: 'PCV(A)', pinsp: 20, peep: 5 };          // ΔP = 15
  const s = createSim(passive, M);
  s.V = p.peep * passive.C;                                            // start at rest on PEEP
  run(s, p, passive, 30);
  const tau = passive.R * passive.C / 1000;                            // 0.5 s
  const expected = 15 * passive.C * (1 - Math.exp(-p.ti / tau));      // 750 × 0.865 ≈ 648 ml
  const vt = s.history[s.history.length - 1].vt;
  assert.ok(Math.abs(vt - expected) / expected < 0.03, `Vt ${vt.toFixed(0)} ml, expected ${expected.toFixed(0)} ml`);
});

test('VCV: Ppeak − PEEP ≈ Vt/C + R·Q at end-inspiration (square flow)', () => {
  const p = { ...base, mode: 'VCV(A)', vt: 500, ti: 1, peep: 5 };
  const s = createSim(passive, M);
  s.V = p.peep * passive.C;
  run(s, p, passive, 30);
  const last = s.history[s.history.length - 1];
  const expected = 500 / passive.C + passive.R * (0.5);                // 10 + 5 = 15 cmH2O above PEEP
  assert.ok(Math.abs(last.ppeak - last.peep - expected) < 0.5, `Ppeak−PEEP ${(last.ppeak - last.peep).toFixed(2)}, expected ${expected}`);
  assert.ok(Math.abs(last.vt - 500) < 10, `Vt ${last.vt.toFixed(0)}`);
});

test('Disconnection raises the low pressure alarm after 15 s (manual p.114)', () => {
  const p = { ...base, mode: 'PCV(A)', rate: 12 };
  const s = createSim(passive, M), a = createAlarms();
  started(a, 0);
  const tick = () => evaluate(a, device.alarms, limits, s, p, monitor(s, passive, M));
  run(s, p, passive, 20, tick);
  assert.equal(a.active.lowP, undefined, 'no alarm while connected');
  p.disconnected = true;
  const t0 = s.t;
  let firedAt = null;
  const delay = device.alarms.lowP.delayS;
  run(s, p, passive, delay + 1, () => { tick(); if (a.active.lowP && firedAt == null) firedAt = s.t; });
  assert.ok(firedAt != null, 'alarm raised');
  assert.ok(Math.abs(firedAt - t0 - delay) < 0.2, `raised after ${(firedAt - t0).toFixed(2)} s, expected ${delay} s`);
});

test('High pressure: alarm after 3 consecutive breaths, and each breath ends at the limit (manual p.112)', () => {
  const p = { ...base, mode: 'VCV(A)', vt: 900, ti: 1, rate: 15, highP: 25 };
  const s = createSim(passive, M), a = createAlarms();
  s.V = p.peep * passive.C; started(a, 0);
  const lim = { ...limits, highP: 25 };
  const breathsAt = [];
  run(s, p, passive, 13, () => { evaluate(a, device.alarms, lim, s, p, monitor(s, passive, M)); if (a.active.highP && !breathsAt.length) breathsAt.push(s.history.length); });
  assert.ok(Math.max(...s.history.slice(1).map((b) => b.ppeak)) < 25.6, 'pressure stops at the limit');
  assert.ok(breathsAt.length && breathsAt[0] >= 3, `alarm after ${breathsAt[0]} breaths`);
});

test('Expiratory trigger 1 ends inspiration earlier than 9 (manual p.70)', () => {
  const pt = { ...passive, effort: 8, rate: 15 };
  const ti = (pct) => { const s = createSim(pt, M); run(s, { ...base, mode: 'PSV', circuit: 'valve', pinsp: 15, trigLmin: 2, expPct: pct, minTi: 0.3, maxTi: 3 }, pt, 40);
    const h = s.history.filter((b) => b.patient).slice(-5); return h.reduce((x, b) => x + b.ti, 0) / h.length; };
  assert.ok(ti(90) < ti(10), 'step 1 (cycle at 90 % of peak) shorter than step 9 (10 % of peak)');
});

test('Audio pause lasts 60 s', () => {
  const a = createAlarms();
  a.active.lowP = { id: 'lowP', priority: 'high' };
  assert.equal(audible(a, 100), true);
  audioPause(a, 100, device.menu.audioPauseS);
  assert.equal(paused(a, 159.9), true);
  assert.equal(audible(a, 159.9), false);
  assert.equal(audible(a, 160), true);
});

test('Secretions lower the Vt in PCV and suction brings it back; sitting up raises it', () => {
  const p = { ...base, mode: 'PCV(A)', pinsp: 20, peep: 5 };
  const vtAfter = (extra) => {
    const s = createSim(passive, M); s.V = p.peep * passive.C;
    run(s, { ...p, ...extra }, passive, 30);
    return s.history[s.history.length - 1].vt;
  };
  const clear = vtAfter({}), secr = vtAfter({ secretions: 1 }), up = vtAfter({ sitUp: true }), blocked = vtAfter({ tubeBlock: 1 });
  assert.ok(secr < clear * 0.75, `secretions: ${secr.toFixed(0)} vs ${clear.toFixed(0)} ml`);
  assert.ok(blocked < clear * 0.3, `blocked tube: ${blocked.toFixed(0)} ml`);
  assert.ok(up > clear * 1.05, `sitting up: ${up.toFixed(0)} vs ${clear.toFixed(0)} ml`);
});

test('Simple circuit (no valve) with a non-vented mask: CO2 rises and Rebreathing sounds; a vented mask prevents both', () => {
  const pts = JSON.parse(readFileSync(new URL('../../content/core/ventilateur/patients.json', import.meta.url), 'utf8')).patients;
  const pt = pts.find((x) => x.id === 'normal');
  const p = { ...base, mode: 'PCV(A)', circuit: 'leak', pinsp: 14, peep: 5, rate: 14, trigLmin: 3 };
  const go = (maskVented) => {
    const s = createSim(pt, M), a = createAlarms(); started(a, 0);
    const q = { ...p, mounted: 'simple', maskVented };
    run(s, q, pt, 240, () => { if (Math.round(s.t / DT) % 10 === 0) evaluate(a, device.alarms, limits, s, q, monitor(s, pt, M)); });
    return { paco2: s.paco2, alarm: !!a.active.rebreathing };
  };
  const vented = go(true), blocked = go(false);
  // HVMM's own set-up: leakage valve circuit with a non-vented mask, no alarm.
  const s = createSim(pt, M), a = createAlarms(); started(a, 0);
  const ok = { ...p, mounted: 'leak', maskVented: false };
  run(s, ok, pt, 120, () => { if (Math.round(s.t / DT) % 10 === 0) evaluate(a, device.alarms, limits, s, ok, monitor(s, pt, M)); });
  assert.ok(!a.active.rebreathing, 'no Rebreathing with the leakage valve circuit and a non-vented mask');
  assert.ok(!vented.alarm, 'no Rebreathing alarm with a vented mask');
  assert.ok(blocked.alarm, 'Rebreathing alarm with no exhalation port');
  assert.ok(blocked.paco2 > vented.paco2 + 10, `PaCO2 ${blocked.paco2.toFixed(0)} vs ${vented.paco2.toFixed(0)} mmHg`);
});

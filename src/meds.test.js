import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mlPerHour, rateRows, calcItem, decimals } from './meds.js';

const json = (p) => JSON.parse(readFileSync(new URL('../content/sites/mandritsara/medicaments/' + p, import.meta.url), 'utf8'));
const perf = json('perfusions.json');
const preps = perf.drugs.flatMap((d) => d.preparations);

test('The formula reproduces every cell of the HVMM tables (to the sheet’s rounding)', () => {
  for (const p of preps) {
    const tol = 0.5 * 10 ** -decimals(p) + 1e-9;
    p.rows.forEach((r) => r.mlh.forEach((v, i) => assert.ok(Math.abs(mlPerHour(p, r.dose, p.kg[i]) - v) <= tol, `${p.id} ${r.dose} ${p.kg[i]} kg`)));
  }
});

test('A weight that is a column gives the sheet’s value; another weight is calculated', () => {
  const p = preps.find((x) => x.id === 'pse-4');
  assert.deepEqual(rateRows(p, 60)[0], { dose: 0.05, mlh: 2.3, fromSheet: true, litresPerDay: 2.3 * 24 / 1000 });
  const r = rateRows(p, 65)[1];                       // 0.1 mcg/kg/min, 65 kg, 80 mcg/ml → 4.875 → 4.9
  assert.equal(r.fromSheet, false);
  assert.equal(r.mlh, 4.9);
});

test('Protocol items: per kg, per hour, and a two-drug syringe', () => {
  const fen = json('fentanyl.json').calc.find((c) => c.id === 'induction');
  assert.equal(calcItem(fen, 0), null);
  assert.deepEqual(calcItem(fen, 60), { amount: [120, 120], ml: [2.4, 2.4], parts: [] });
  const mix = json('reanimation.json').calc.find((c) => c.id === 'morphine-ketamine');
  assert.deepEqual(calcItem(mix).parts.map((x) => x.amount), [[1, 10], [2, 20]]);
  const ket = json('reanimation.json').calc.find((c) => c.id === 'ketamine');
  assert.deepEqual(calcItem(ket, 70), { amount: [35, 210], ml: [0.7, 4.2], parts: [] });
});

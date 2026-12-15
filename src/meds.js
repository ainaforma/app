// B1 drug calculator: arithmetic only. Every dose, range and concentration comes from the hospital's sheets in
// content/sites/<id>/medicaments/. Nothing here adds a dose, a maximum or a rounding rule of its own: the infusion
// rate is the sheet's own formula (dose × kg × 60 ÷ concentration), which reproduces every cell of its tables
// (checked by scripts/check-content.mjs), shown with the sheet's number of decimals.

// Concentration of a preparation in mcg/ml (the tables are in mcg/kg/min).
export const mcgPerMl = (prep) => (prep.mg * 1000) / prep.ml;

// ml/hour for a dose in mcg/kg/min, unrounded.
export const mlPerHour = (prep, dose, kg) => (dose * kg * 60) / mcgPerMl(prep);

// Decimals the sheet uses for this preparation (PSE tables: 1 or 3; perfuser tables: 0).
export function decimals(prep) {
  let d = 0;
  for (const r of prep.rows) for (const v of r.mlh) d = Math.max(d, (String(v).split('.')[1] || '').length);
  return prep.route === 'pse' ? Math.max(d, 1) : d;
}

// The sheet's own value when the weight is one of its columns, else null.
export function tableValue(prep, dose, kg) {
  const i = prep.kg.indexOf(kg);
  const row = prep.rows.find((r) => r.dose === dose);
  return i < 0 || !row ? null : row.mlh[i];
}

export const inTable = (prep, kg) => kg >= Math.min(...prep.kg) && kg <= Math.max(...prep.kg);

// One line of the calculator for a weight: from the table if the weight is a column, else calculated.
export function rateRows(prep, kg) {
  const dp = decimals(prep);
  return prep.rows.map((r) => {
    const sheet = tableValue(prep, r.dose, kg);
    const mlh = sheet != null ? sheet : Number(mlPerHour(prep, r.dose, kg).toFixed(dp));
    return { dose: r.dose, mlh, fromSheet: sheet != null, litresPerDay: (mlh * 24) / 1000 };
  });
}

// A calc item from a protocol: { lo, hi?, unit: mg|mcg|ml, per?: 'kg', time?: 'h', conc?: [{ label, perMl, unit }], ml? }.
// Returns { amount: [lo, hi] in unit (per hour if time), ml: [lo, hi] or null, parts: [{ label, amount: [lo, hi], unit }] }
// or null when the item is per kg and no weight is given.
export function calcItem(item, kg) {
  if (item.per === 'kg' && !(kg > 0)) return null;
  const f = item.per === 'kg' ? kg : 1;
  const amount = [item.lo * f, (item.hi ?? item.lo) * f];
  let ml = item.ml != null ? [item.ml, item.ml] : null;
  let parts = [];
  if (item.unit === 'ml') {
    ml = amount;
    parts = (item.conc || []).map((c) => ({ label: c.label, amount: amount.map((x) => x * c.perMl), unit: c.unit }));
  } else if (item.conc && item.conc[0] && item.conc[0].unit === item.unit) {
    ml = amount.map((x) => x / item.conc[0].perMl);
  }
  return { amount, ml, parts };
}

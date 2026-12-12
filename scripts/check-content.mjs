// Checks the content files before every build: broken references fail the build.
import { readAll, findStep } from './lib.mjs';
const errors = [];
const algos = readAll('algorithms'), scens = readAll('scenarios');
const byId = {};
for (const { file, data: a } of algos) {
  if (!a.id || !a.title || !Array.isArray(a.blocks)) errors.push(`${file}: needs id, title, blocks`);
  if (byId[a.id]) errors.push(`${file}: duplicate algorithm id ${a.id}`);
  byId[a.id] = a;
  const seen = new Set();
  for (const b of a.blocks || []) for (const s of b.steps || []) for (const x of [s, ...(s.sub || [])]) {
    if (seen.has(x.id)) errors.push(`${file}: duplicate step id ${x.id}`);
    seen.add(x.id);
    if (!['red', 'amber', 'green'].includes(b.colour)) errors.push(`${file}: block ${b.id} colour must be red, amber or green`);
  }
}
const sids = new Set();
for (const { file, data: s } of scens) {
  if (sids.has(s.id)) errors.push(`${file}: duplicate scenario id ${s.id}`);
  sids.add(s.id);
  const a = byId[s.algorithm];
  if (!a) { errors.push(`${file}: unknown algorithm "${s.algorithm}"`); continue; }
  if (!s.patient || !s.patient.weightKg) errors.push(`${file}: patient.weightKg is required`);
  if (!s.monitor || !s.monitor.start) errors.push(`${file}: monitor.start is required`);
  (s.steps || []).forEach((st, i) => {
    const where = `${file} step ${i + 1}`;
    if (!a.blocks.some((b) => b.id === st.block)) errors.push(`${where}: unknown block "${st.block}"`);
    const correct = (st.options || []).filter((o) => o.correct);
    if (correct.length !== 1) errors.push(`${where}: needs exactly one correct option`);
    if ((st.options || []).length < 2 || st.options.length > 4) errors.push(`${where}: needs 2 to 4 options`);
    for (const o of st.options || []) {
      if (!o.text && !o.steps && !o.callout) errors.push(`${where}: option needs "steps", "callout" or "text"`);
      if (o.callout) {
        const cb = a.blocks.find((b) => b.id === o.callout);
        if (!cb || !cb.callout) errors.push(`${where}: block "${o.callout}" has no callout`);
        else if (o.correct && cb.id !== st.block) errors.push(`${where}: correct callout must belong to block "${st.block}"`);
      }
      if (o.correct && o.text) errors.push(`${where}: the correct option must quote the algorithm ("steps"), not free text`);
      for (const ref of o.steps || []) {
        const f = findStep(a, ref);
        if (!f) errors.push(`${where}: unknown step "${ref}"`);
        else if (o.correct && f.block.id !== st.block) errors.push(`${where}: correct option uses "${ref}" from another block`);
      }
    }
  });
}
if (errors.length) { console.error('Content errors:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`Content OK: ${algos.length} algorithms, ${scens.length} scenarios.`);

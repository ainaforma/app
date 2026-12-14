// Checks the content before every build, once per edition (core + site, after merging and the "requires"
// filter), so a broken reference or a scenario that no longer works for a site fails the build.
//   npm run check               every edition in content/sites/
//   SITE=general npm run check  one edition
import { readFileSync } from 'node:fs';
import { siteIds, loadEdition } from './edition.mjs';
import { findStep } from './lib.mjs';
import { validate } from './validate.mjs';

const schema = (n) => JSON.parse(readFileSync(new URL(`../content/schema/${n}.schema.json`, import.meta.url), 'utf8'));
const S = { site: schema('site'), algorithm: schema('algorithm'), scenario: schema('scenario') };
const raw = (file) => JSON.parse(readFileSync(new URL('../' + file, import.meta.url), 'utf8'));

function checkEdition(id) {
  const errors = [];
  const e = loadEdition(id);
  const err = (msg) => errors.push(`[${id}] ${msg}`);

  // 1. Schemas, on the files as written (so a misspelt "requires" is caught too).
  for (const m of validate(S.site, e.site)) err(`content/sites/${id}/site.json: ${m}`);
  if (e.site.id !== id) err(`content/sites/${id}/site.json: "id" should be "${id}"`);
  // The profile may only name drugs, ventilators and machines from content/core/catalogue.json.
  const cat = e.catalogue;
  const drugIds = new Set(cat.drugGroups.flatMap((g) => g.drugs.map((d) => d.id)));
  for (const d of Object.keys(e.site.drugs || {})) if (!drugIds.has(d)) err(`content/sites/${id}/site.json: drug "${d}" is not in ${e.files.catalogue}`);
  const eq = e.site.equipment || {};
  for (const [k, list] of [['ventilators', cat.ventilators], ['anaesthesiaMachines', cat.anaesthesiaMachines]]) {
    for (const v of eq[k] || []) if (!list.some((x) => x.id === v)) err(`content/sites/${id}/site.json: equipment.${k} "${v}" is not in ${e.files.catalogue}`);
  }
  for (const { file } of e.algorithms) for (const m of validate(S.algorithm, raw(file))) err(`${file}: ${m}`);
  for (const { file } of e.scenarios) for (const m of validate(S.scenario, raw(file))) err(`${file}: ${m}`);

  // 2. References and rules, on the merged and filtered content this edition will ship.
  // Errors that only appear because "requires" removed something say so.
  const filtered = (file) => (JSON.stringify(raw(file)).includes('"requires"') ? ' (after removing what this site\'s equipment cannot do)' : '');
  const byId = {};
  for (const { file, data: a } of e.algorithms) {
    if (!a.id || !a.title || !Array.isArray(a.blocks)) err(`${file}: needs id, title, blocks`);
    if (byId[a.id]) err(`${file}: duplicate algorithm id ${a.id}`);
    byId[a.id] = a;
    if (!(a.blocks || []).length) err(`${file}: no blocks left${filtered(file)}`);
    const seen = new Set();
    for (const b of a.blocks || []) for (const s of b.steps || []) for (const x of [s, ...(s.sub || [])]) {
      if (seen.has(x.id)) err(`${file}: duplicate step id ${x.id}`);
      seen.add(x.id);
      if (!['red', 'amber', 'green'].includes(b.colour)) err(`${file}: block ${b.id} colour must be red, amber or green`);
    }
  }
  const sids = new Set();
  for (const { file, data: s } of e.scenarios) {
    if (sids.has(s.id)) err(`${file}: duplicate scenario id ${s.id}`);
    sids.add(s.id);
    const a = byId[s.algorithm];
    if (!a) { err(`${file}: unknown algorithm "${s.algorithm}"`); continue; }
    if (!s.patient || !s.patient.weightKg) err(`${file}: patient.weightKg is required`);
    if (!s.monitor || !s.monitor.start) err(`${file}: monitor.start is required`);
    if (!s.monitor || !(s.monitor.show || []).length) err(`${file}: no monitor values left to show${filtered(file)}`);
    if (!(s.steps || []).length) err(`${file}: no questions left${filtered(file)}`);
    (s.steps || []).forEach((st, i) => {
      const where = `${file} step ${i + 1}`;
      if (!a.blocks.some((b) => b.id === st.block)) err(`${where}: unknown block "${st.block}"${filtered(file)}`);
      const correct = (st.options || []).filter((o) => o.correct);
      if (correct.length !== 1) err(`${where}: needs exactly one correct option${filtered(file)}`);
      if ((st.options || []).length < 2 || st.options.length > 4) err(`${where}: needs 2 to 4 options${filtered(file)}`);
      for (const o of st.options || []) {
        if (!o.text && !o.steps && !o.callout) err(`${where}: option needs "steps", "callout" or "text"`);
        if (o.callout) {
          const cb = a.blocks.find((b) => b.id === o.callout);
          if (!cb || !cb.callout) err(`${where}: block "${o.callout}" has no callout${filtered(file)}`);
          else if (o.correct && cb.id !== st.block) err(`${where}: correct callout must belong to block "${st.block}"`);
        }
        if (o.correct && o.text) err(`${where}: the correct option must quote the algorithm ("steps"), not free text`);
        for (const ref of o.steps || []) {
          const f = findStep(a, ref);
          if (!f) err(`${where}: unknown step "${ref}"${filtered(file)}`);
          else if (o.correct && f.block.id !== st.block) err(`${where}: correct option uses "${ref}" from another block`);
        }
      }
    });
  }
  return { errors, summary: `[${id}] ${e.algorithms.length} algorithms, ${e.scenarios.length} scenarios` };
}

const ids = process.env.SITE ? [process.env.SITE] : siteIds();
const results = ids.map(checkEdition);
const errors = results.flatMap((r) => r.errors);
if (errors.length) { console.error('Content errors:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log('Content OK: ' + results.map((r) => r.summary).join('; ') + '.');

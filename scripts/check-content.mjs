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
  // 3. Ventilator simulator (only in editions with a Vivo 50 type ventilator): every default inside the device's
  // ranges, every mode with settings simulated, every patient complete.
  if (e.ventilateur) {
    const { device: d, patients } = e.ventilateur;
    const f = e.files.ventDevice;
    const sims = new Set(d.modes.filter((m) => m.simulated).map((m) => m.id));
    const inRange = (def, v, ctx) => def.options ? def.options.some((o) => o.id === v)
      : v === 'off' ? (def.off === true || (def.offCircuits || []).length > 0 || (def.offModes || []).includes(ctx))
      : typeof v === 'number' && v >= def.min && v <= def.max;
    for (const [mode, st] of Object.entries(d.modeSettings)) {
      if (mode === 'verify' || mode[0] === '_') continue;
      if (!sims.has(mode)) err(`${f}: modeSettings "${mode}" is not a simulated mode`);
      for (const [k, v] of Object.entries(st)) {
        const def = d.settings[k];
        if (!def) err(`${f}: ${mode}.${k} is not in settings`);
        else if (!inRange(def, v, mode)) err(`${f}: ${mode}.${k} = ${v} is outside ${def.min}–${def.max}`);
      }
    }
    for (const m of sims) if (!d.modeSettings[m]) err(`${f}: simulated mode "${m}" has no modeSettings`);
    for (const [k, list] of Object.entries(d.mappings)) if (Array.isArray(list) && list.length !== 9) err(`${f}: mappings.${k} needs 9 values (steps 1–9)`);
    for (const [k, a] of Object.entries(d.alarms)) {
      if (k === 'verify' || k[0] === '_') continue;
      if (!a.onOff && !(a.default >= a.min && a.default <= a.max)) err(`${f}: alarm ${k} default ${a.default} outside ${a.min}–${a.max}`);
      if (!['high', 'medium', 'info'].includes(a.priority)) err(`${f}: alarm ${k} priority must be high, medium or info`);
    }
    for (const k of d.field) if (!d.monitor[k]) err(`${f}: field "${k}" is not in monitor`);
    const need = ['id', 'label', 'weightKg', 'C', 'R', 'rate', 'deadSpace', 'paco2', 'shunt', 'shuntMin', 'peepOpt', 'interface'];
    for (const p of patients) for (const k of need) if (p[k] == null) err(`${e.files.ventPatients}: patient ${p.id || '?'} needs "${k}"`);

    // Fiches: complete, and every setting or alarm they name exists.
    for (const x of e.ventilateur.fiches) {
      if (!x.id || !x.title || !x.what || !['reglage', 'alarme', 'geste'].includes(x.kind)) err(`${e.files.ventFiches}: fiche ${x.id || '?'} needs id, title, what and kind reglage/alarme/geste`);
      for (const k of x.keys || []) if (!d.settings[k] && !d.alarms[k]) err(`${e.files.ventFiches}: fiche ${x.id} key "${k}" is neither a setting nor an alarm`);
    }
    // The hospital protocol: each section has the original (en) and a translation (fr), line for line.
    for (const x of (e.ventilateur.protocole || { sections: [] }).sections) {
      if (!x.id || !x.title || !x.page || !Array.isArray(x.en) || !Array.isArray(x.fr)) err(`${e.files.ventProtocole}: section ${x.id || '?'} needs id, title, page, en and fr`);
      else if (x.en.length !== x.fr.length) err(`${e.files.ventProtocole}: section ${x.id}: ${x.en.length} lines in en but ${x.fr.length} in fr`);
    }
  }
  // D1 lessons, D2 quizzes: translations line for line, every answer index exists, matching solvable.
  if (e.apprendre) {
    for (const l of e.apprendre.lessons) for (const s of l.sections) {
      if (!s.id || !s.title || !Array.isArray(s.fr)) err(`${e.files.lecons}: ${l.id}/${s.id || '?'} needs id, title and fr`);
      if (s.en && s.en.length !== s.fr.length) err(`${e.files.lecons}: ${l.id}/${s.id}: ${s.en.length} lines in en but ${s.fr.length} in fr`);
    }
    for (const q of e.apprendre.quizzes) {
      q.questions.forEach((x, i) => { if (x.type === 'reveal' ? !x.reveal : !(x.answer >= 0 && x.answer < x.options.length)) err(`${e.files.quiz}: ${q.id} question ${i + 1}: answer ${x.answer} is not an option`); });
      const M = q.matching;
      if (M) {
        // Is there a way to give every patient a different compatible donor? (small: try all orders)
        const fit = (i, used) => i === M.patients.length || M.donors.some((d, j) => !used.has(j) && M.patients[i].compatible.includes(d.group) && fit(i + 1, new Set([...used, j])));
        if (!fit(0, new Set())) err(`${e.files.quiz}: ${q.id} matching question has no solution`);
      }
    }
  }
  // B4 pre-op chart headings.
  if (e.preop && (!e.preop.groups.length || !e.preop.asa.length || !e.preop.fasting.items.length)) err(`${e.files.preop}: needs groups, asa and fasting`);
  // C1 recovery: every VITAL letter has scores 2, 1, 0 and the pulse is given for every age band.
  if (e.reveil && e.reveil.vital) {
    const V = e.reveil.vital;
    for (const it of V.items) {
      if (it.levels.map((l) => l.score).join() !== '2,1,0') err(`${e.files.reveil}: VITAL ${it.letter} needs levels 2, 1, 0`);
      for (const l of it.levels) if (l.pulse && V.ages.some((a) => !l.pulse[a.id])) err(`${e.files.reveil}: VITAL ${it.letter} ${l.score}: a pulse is missing for an age band`);
    }
    if (!V.rules || !V.rules.pass || !V.rules.fail || !(V.pass > 0)) err(`${e.files.reveil}: VITAL needs pass and rules.pass/fail`);
  }
  // B3 checklists: unique ids, every list has items.
  if (e.checklists) {
    const seen = new Set();
    for (const l of e.checklists.lists) {
      if (!l.id || seen.has(l.id) || !l.title || !l.source || !['bloc', 'chariot'].includes(l.kind)) err(`${e.files.checklists}: list ${l.id || '?'} needs a unique id, title, source and kind bloc/chariot`);
      seen.add(l.id);
      for (const g of l.groups) if (!g.items.length || g.items.some((i) => !i.text)) err(`${e.files.checklists}: list ${l.id}: a group is empty or has an item without text`);
    }
  }
  // B2 children's card: one value per weight column.
  if (e.enfant) for (const g of e.enfant.groups) for (const r of g.rows) {
    if (r.values.length !== e.enfant.weights.length) err(`${e.files.enfant}: "${r.label}" has ${r.values.length} values for ${e.enfant.weights.length} weights`);
  }
  // B1 drug sheets: tables complete and matching their own formula; protocol text line for line; calc items sound.
  if (e.medicaments) {
    const M = e.medicaments, F = e.files.meds;
    if (M.perfusions) for (const d of M.perfusions.drugs) for (const p of d.preparations) {
      const where = `${F.perfusions}: ${d.id}/${p.id}`;
      if (!(p.mg > 0 && p.ml > 0) || !p.label || !Array.isArray(p.kg) || !['pse', 'serum'].includes(p.route)) { err(`${where} needs mg, ml, label, kg and route pse/serum`); continue; }
      for (const r of p.rows) {
        if (r.mlh.length !== p.kg.length) err(`${where} dose ${r.dose}: ${r.mlh.length} values for ${p.kg.length} weights`);
        if (r.fill && p.legend) for (const f of r.fill) if (!p.legend.some((l) => l.fill === f)) err(`${where} dose ${r.dose}: colour ${f} is not in the legend`);
        r.mlh.forEach((v, i) => {
          const calc = r.dose * p.kg[i] * 60 / (p.mg * 1000 / p.ml), dp = Math.max(...p.rows.flatMap((x) => x.mlh.map((y) => (String(y).split('.')[1] || '').length)), p.route === 'pse' ? 1 : 0);
          if (Math.abs(calc - v) > 0.5 * 10 ** -dp + 1e-9) err(`${where}: ${r.dose} at ${p.kg[i]} kg is ${v} ml/h on the sheet but the formula gives ${calc.toFixed(3)}`);
        });
      }
    }
    for (const k of ['reanimation', 'fentanyl']) {
      const P = M[k]; if (!P) continue;
      const ids = new Set();
      for (const x of P.sections) {
        ids.add(x.id);
        if (!x.id || !x.title || !Array.isArray(x.en) || !Array.isArray(x.fr)) err(`${F[k]}: section ${x.id || '?'} needs id, title, en and fr`);
        else if (x.en.length !== x.fr.length) err(`${F[k]}: section ${x.id}: ${x.en.length} lines in en but ${x.fr.length} in fr`);
      }
      for (const c of P.calc || []) {
        if (!ids.has(c.section)) err(`${F[k]}: calc ${c.id} names section "${c.section}" that does not exist`);
        if (!(c.lo > 0) || (c.hi != null && !(c.hi >= c.lo)) || !['mg', 'mcg', 'ml'].includes(c.unit)) err(`${F[k]}: calc ${c.id} needs lo > 0, hi ≥ lo and unit mg/mcg/ml`);
      }
    }
  }
  return { errors, summary: `[${id}] ${e.algorithms.length} algorithms, ${e.scenarios.length} scenarios${e.ventilateur ? `, ventilator (${e.ventilateur.fiches.length} fiches)` : ''}${e.medicaments ? ', drug sheets' : ''}${e.enfant ? ', children\'s card' : ''}${e.checklists ? `, ${e.checklists.lists.length} checklists` : ''}${e.reveil ? ', recovery cards' : ''}${e.preop ? ', pre-op chart' : ''}${e.apprendre ? `, ${e.apprendre.lessons.length} lessons, ${e.apprendre.quizzes.length} quiz` : ''}` };
}

const ids = process.env.SITE ? [process.env.SITE] : siteIds();
const results = ids.map(checkEdition);
const errors = results.flatMap((r) => r.errors);
if (errors.length) { console.error('Content errors:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log('Content OK: ' + results.map((r) => r.summary).join('; ') + '.');

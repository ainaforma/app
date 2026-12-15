// Rewrites the generated part of REVIEW.md: every piece of scenario text that is NOT from the PDF.
import { readFileSync, writeFileSync } from 'node:fs';
import { readAll, findStep, edition } from './lib.mjs';
import { withAppel } from '../src/vent/escalation.js';
const algos = Object.fromEntries(readAll('algorithms').map(({ data }) => [data.id, data]));
const monitor = edition().monitor;
const v = (o) => Object.entries(o || {}).map(([k, x]) => `${k} ${x}`).join(', ') || '(no change)';
let out = '<!-- GENERATED: run `npm run review` -->\n\n';
out += `### Monitor alarm thresholds (${edition().files.monitor})\nValues at or beyond the first number turn amber, the second red.\n\n`;
for (const [k, s] of Object.entries(monitor)) if (k[0] !== '_') out += `- **${s.label}**: ${s.low ? `low ${s.low.join(' / ')}` : ''}${s.low && s.high ? '; ' : ''}${s.high ? `high ${s.high.join(' / ')}` : ''} ${s.unit}\n`;
for (const { file, data: s } of readAll('scenarios')) {
  const a = algos[s.algorithm];
  out += `\n### ${s.id} – ${a ? a.title : s.algorithm} (\`${file}\`)\n\n`;
  out += `- [ ] **Title:** ${s.title}\n- [ ] **Patient:** ${s.patient.label}, ${s.patient.weightKg} kg${s.patient.child ? ' (child: per-kg doses are calculated)' : ''}\n`;
  out += `- [ ] **Setting:** ${s.setting}\n- [ ] **Story:** ${s.story}\n- [ ] **Monitor at start:** ${v(s.monitor.start)}\n`;
  out += `- [ ] **Each wrong choice:** ${v(s.wrong && s.wrong.change)}, +${(s.wrong && s.wrong.seconds) || 0} s on the clock\n`;
  if (s.monitor.alarms) out += `- [ ] **Alarm limits for this case:** ${Object.entries(s.monitor.alarms).map(([k, x]) => `${k} ${x.low ? 'low ' + x.low.join('/') : ''}${x.high ? ' high ' + x.high.join('/') : ''}`).join('; ')}\n`;
  (s.steps || []).forEach((st, i) => {
    out += `\n**Step ${i + 1} (block ${st.block})**\n\n- [ ] Question: ${st.prompt}\n`;
    for (const o of st.options) {
      if (o.text) out += `- [ ] Wrong option (invented): "${o.text}"${o.feedback ? ` – feedback: "${o.feedback}"` : ''}\n`;
      else if (!o.correct) {
        const here = a.blocks.findIndex((b) => b.id === st.block);
        out += `- [ ] Wrong option (a real step, out of order): ${o.steps.map((r) => { const f = findStep(a, r); const k = a.blocks.indexOf(f.block); return `"${f.step.text}" [${f.block.label}, ${k > here ? 'later block' : k === here ? 'same block' : 'EARLIER block'}]`; }).join(' + ')}\n`;
      }
    }
    if (st.result) out += `- [ ] Result after the right choice: ${st.result}\n`;
    out += `- [ ] Monitor after the right choice: ${v(st.after)}\n`;
  });
}
// The ventilator simulator: every device.json object marked "verify", and the patient presets.
const vent = edition().ventilateur;
if (vent) {
  const d = vent.device;
  out += `\n### Ventilateur (type Vivo 50) – values written by Claude (\`content/core/ventilateur/\`)\n\n`;
  out += `Check against the operating manual (doc. 004970/005003) or a real device. Ranges and the mode list are from the spec sheet and are not listed.\n\n`;
  const ms = d.modeSettings;
  out += `- [ ] **Default settings per mode** (also the order of the Réglages page):\n`;
  for (const [m, st] of Object.entries(ms)) if (m !== 'verify' && m[0] !== '_') out += `  - ${m}: ${Object.entries(st).map(([k, v]) => `${d.settings[k].label} ${v}${d.settings[k].unit ? ' ' + d.settings[k].unit : ''}`).join(', ')}\n`;
  out += `- [x] **Direction of the 1–9 steps** (manual p.66–70): trigger 1 most sensitive, rise 1 fastest, expiratory trigger = step × 10 % fall from peak flow.\n`;
  out += `- [ ] **Values per step (not in the manual):** rise time ${d.mappings.riseMs.join(', ')} ms; inspiratory trigger ${d.mappings.trigInLmin.join(', ')} L/min.\n`;
  out += `- [ ] **Alarms** (text, default limit, priority):\n`;
  for (const [k, a] of Object.entries(d.alarms)) if (k !== 'verify' && k[0] !== '_') out += `  - ${a.verify ? '**Not in the manual pages read:** ' : ''}"${a.text}": default ${a.onOff ? (a.default ? 'On' : 'Off') : `${a.default} ${a.unit}`}, ${a.priority}${a.delayS ? `, after ${a.delayS} s` : ''}${a.breaths ? `, after ${a.breaths} breaths` : ''}${a.off ? ', can be Off' : ''}${a.modes ? `, only in ${a.modes.join(', ')}` : ''}${a.source ? ` (manual ${a.source.split(':')[0]})` : ''}\n`;
  out += `- [ ] **Menu (English as on HVMM's units; sub-pages by pressing a section button again):** ${d.menu.sections.map((x) => `${x.label} (${x.pages.map((p) => p.title).join(', ')})`).join(' · ')}; hold Start/Stop ${d.menu.holdStartStopMs / 1000} s; hold − and + ${d.menu.holdUnlockMs / 1000} s to leave Home mode; audio pause ${d.menu.audioPauseS} s; side switch must confirm the stop within ${d.menu.stopConfirmS} s.\n`;
  out += `- [ ] **Words on the display** (English firmware, as on HVMM's photos; those not on a photo to check on a unit): settings ${Object.entries(d.settings).filter(([k, v]) => v && v.label && k[0] !== '_').map(([k, v]) => `${v.fr || k} = "${v.label}"`).join(', ')}; screen ${Object.entries(d.screen).filter(([k]) => k[0] !== '_' && k !== 'verify').map(([k, v]) => `"${v}"`).join(', ')}; circuits ${d.circuits.map((c) => `"${c.label}"`).join(', ')}.\n`;
  out += `- [ ] **Model constants** (teaching approximations): ${Object.entries(d.model).filter(([k]) => k !== 'verify' && k[0] !== '_').map(([k, v]) => `${k} ${v}`).join(', ')}.\n`;
  out += `- [ ] **Patient presets:**\n`;
  for (const p of vent.patients) out += `  - ${p.label}: ${p.weightKg} kg, C ${p.C} ml/cmH2O, R ${p.R} cmH2O/L/s, breathes ${p.rate}/min (effort set by the model so that breathing alone gives the PaCO2), dead space ${p.deadSpace} ml, PaCO2 ${p.paco2} mmHg, shunt ${p.shunt} (${p.shuntMin} with a mean pressure of ${p.peepOpt} cmH2O), ${p.interface}\n`;
  const escal = (txt) => withAppel(edition().site, txt);
  out += `\n#### Fiches (\`content/core/ventilateur/fiches.json\`): all text written by Claude\n\n`;
  if (vent.protocole) {
    out += `\n#### HVMM ventilation protocol (\`${edition().files.ventProtocole}\`): original transcribed, French translation by Claude\n\n`;
    for (const x of vent.protocole.sections) out += `- [ ] **${x.title}** (p.${x.page}, ${x.en_title}):\n${x.en.map((l, i) => `  - ${l}\n    → ${x.fr[i]}`).join('\n')}\n`;
    if (vent.protocole.inconsistencies.length) out += `- [ ] **Inconsistencies in the protocol, to settle:** ${vent.protocole.inconsistencies.join(' / ')}\n`;
    out += `- [ ] **Notes added by Claude on the protocol page:** ${(vent.protocole.notes || []).join(' / ')}\n`;
  }
  for (const x of vent.fiches) out += `- [ ] **${x.title}** (${x.kind}): ${escal(x.what)}${x.start ? ' Départ : ' + escal(x.start) : ''}${x.steps ? ' Étapes : ' + x.steps.map(escal).join(' / ') : ''}${x.mistakes ? ' Erreurs : ' + x.mistakes.join(' / ') : ''}\n`;
}
// D1 lessons, D2 quiz.
const ap = edition().apprendre;
if (ap) {
  out += `\n### Apprendre (D1 lessons, D2 quiz): \`${edition().files.lecons}\`, \`${edition().files.quiz}\`\n\n`;
  for (const l of ap.lessons) {
    out += `#### ${l.title} (${l.source}): ${l.translated ? 'French translation by Claude' : "the sheet's own French"}\n\n- [ ] **Fixes:** ${(l.fixes || []).join(' / ')}\n`;
    for (const s of l.sections) out += s.en ? `- [ ] **${s.title}** (${s.en_title}):\n${s.en.map((x, i) => `  - ${x}\n    → ${s.fr[i]}`).join('\n')}\n` : `- [ ] **${s.title}:** ${s.fr.join(' / ')}\n`;
    if (l.calc) out += `- [ ] **Calculated with the weight:** ${l.calc.label} ${l.calc.perKg} ${l.calc.unit}/kg × kg, and in ml of ${l.calc.conc.map((c) => `${c.label} (${c.perMl} mg/ml)`).join(', ')}.\n`;
  }
  for (const q of ap.quizzes) {
    out += `#### ${q.title} (${q.source})\n\n- [ ] **Answers (the highlighted ones in the answer document):** ${q.questions.map((x, i) => `${i + 1} ${x.type === 'reveal' ? '“' + x.reveal + '”' : x.options.length > 2 ? 'ABCD'[x.answer] : x.options[x.answer]}`).join(', ')}${q.matching ? '; 22: ' + q.matching.patients.map((p) => `${p.name} ${p.group} ← ${p.compatible.join('/')}`).join(', ') : ''}\n`;
    out += `- [ ] **Fixes:** ${q.fixes.join(' / ')}\n`;
    if (q.id === 'transfusion-001') out += `- [ ] **Question 18:** the highlighted answer is "every 5 minutes for 15 minutes, then every hour for 4 more hours". Please confirm this is the intended answer.\n`;
  }
  out += `- [ ] **Not built:** D3 skills logbook (the "Dossier de compétences" is only a blank sign-off grid; a skills list per role would have to be written); the slides that are mostly pictures or lecture commentary (respiratory tutorial, PAACS I, Surgical Critical Care); the "Traitement d’urgence" slide of the HDU cardiac tutorial (ephedrine "1mg dans 10ml" vs 30 mg in 10 ml in the ICU protocol); the NYSORA article on regional anaesthesia for awake intubation (third-party publication).\n`;
}
// B4 pre-op chart.
const pre = edition().preop;
if (pre) out += `\n### Consultation préanesthésique (B4): \`${edition().files.preop}\` (${pre.source})\n\n- [ ] **Headings:** ${pre.groups.map((g) => `${g.title}${g.items.length ? ': ' + g.items.join(', ') : ''}`).join(' · ')}\n- [ ] **ASA:** ${pre.asa.map((a) => `${a.class} ${a.text}`).join(' / ')}. **Fasting:** ${pre.fasting.items.join(' / ')}\n- [ ] **Not included:** ${pre.notIncluded.join(' / ')}\n`;
// C1 recovery cards.
const rv = edition().reveil;
if (rv) {
  out += `\n### Salle de réveil (C1): \`${edition().files.reveil}\`\n\n`;
  if (rv.vital) {
    const V = rv.vital;
    out += `- [ ] **${V.title}** (${V.source}): ${V.items.map((it) => `${it.letter} ${it.title}: ${it.levels.map((l) => `${l.score} = ${[l.pulse ? 'pouls ' + Object.values(l.pulse).join(' / ') : null, ...l.text].filter(Boolean).join(', ')}`).join('; ')}`).join(' · ')}. Rules: ${Object.values(V.rules).join(' / ')}\n`;
    out += `- [ ] **What the app adds:** it adds up the five letters, shows the sheet's rule for the total, and the under-1-year rule when the age band is 0-11 mois. Nothing saved.\n`;
    out += `- [ ] **Fixes:** ${V.fixes.join(' / ')}\n`;
    out += `- [ ] **Missing:** ${V.missing}\n`;
  }
  if (rv.admission) out += `- [ ] **${rv.admission.title}** (${rv.admission.source}): headings and tick boxes only, no patient fields. ${rv.admission.groups.map((g) => `${g.title}: ${g.items.join(', ')}`).join(' · ')}\n`;
}
// B3 checklists: transcribed, with listed spelling fixes.
const cls = edition().checklists;
if (cls) {
  out += `\n### Check-lists (B3): \`${edition().files.checklists}\`, transcribed from the HVMM sheets\n\n`;
  out += `- [ ] **Spelling and layout fixes:** ${cls.fixes.join(' / ')}\n`;
  out += `- [ ] **Not included:** ${cls.notIncluded.join(' / ')}\n`;
  for (const l of cls.lists) out += `- [ ] **${l.title}** (${l.source}): ${l.groups.map((g) => `${g.title ? g.title + ': ' : ''}${g.items.map((i) => `${i.letter ? i.letter + ' ' : ''}${i.text}${i.detail ? ' (' + i.detail + ')' : ''}${i.qty ? ' ' + i.qty : ''}`).join('; ')}`).join(' · ')}\n`;
}
// B2 children's card: transcribed as is; list the cells that differ from "dose per kg × weight".
const enf = edition().enfant;
if (enf) {
  const num = (s) => parseFloat(String(s).replace(',', '.'));
  const span = (s) => String(s).replace(/(ml|mg)\/kg/, '').trim().split('-').map(num);
  out += `\n### Carte enfant (B2): \`${edition().files.enfant}\`, transcribed from the sheet, nothing calculated\n\n`;
  out += `- [ ] **Transcription fixes:** ${enf.fixes.join(' / ')}\n`;
  const odd = [];
  for (const g of enf.groups) for (const r of g.rows) {
    if (!r.perKg || /4-2-1/.test(r.perKg)) continue;
    const per = span(r.perKg);
    r.values.forEach((v, i) => {
      const got = span(v), kg = enf.weights[i];
      if (got.some(isNaN)) return;
      const want = per.map((x) => x * kg);
      const ok = per.length === 2 && got.length === 1 ? got[0] >= want[0] - 1e-9 && got[0] <= want[1] + 1e-9 : got.length === want.length && got.every((x, j) => Math.abs(x - want[j]) < 1e-6);
      if (!ok) odd.push(`${r.label} at ${kg} kg: sheet ${v} ${r.unit}, ${r.perKg} × ${kg} kg = ${want.map((x) => +x.toFixed(3)).join('-')}`);
    });
  }
  out += `- [ ] **Cells that differ from dose per kg × weight (kept as on the sheet; some may be intended maximums):**\n${odd.map((o) => `  - ${o}`).join('\n')}\n`;
  out += `- [ ] **Empty row:** "ET tube - profondeur (âge/2 + 12)" has no values on the sheet; shown as —.\n`;
  out += `- [ ] **Dashes:** éphédrine "-" at 2,5 and 5 kg; kétamine (IM) "-" from 30 kg. Shown as on the sheet.\n`;
}
// B1 drug calculator: the hospital's sheets, the listed transcription fixes, the translation, and what the app adds.
const meds = edition().medicaments;
if (meds) {
  const F = edition().files.meds;
  out += `\n### Calculs – médicaments (B1): HVMM sheets transcribed (\`content/sites/${edition().id}/medicaments/\`)\n\n`;
  out += `- [ ] **What the app adds (arithmetic only):** for a weight that is not a column of a dilution table (30–100 kg), the rate is calculated with the sheet's own formula (dose × kg × 60 ÷ mcg/ml), which gives every printed cell exactly, shown with the sheet's decimals; outside 30–100 kg nothing is calculated. Perfuser tables also show the volume per 24 h (ml/h × 24). Protocol doses are multiplied by the weight and turned into ml with the concentration the sheet gives. The weight is not saved.\n`;
  if (meds.perfusions) {
    const p = meds.perfusions;
    out += `- [ ] **Dilution tables** (\`${F.perfusions}\`): ${p.drugs.map((d) => `${d.title}: ${d.preparations.map((x) => x.label).join('; ')}`).join(' · ')}. Every cell checked against the formula by \`npm run check\`.\n`;
    out += `- [ ] **Transcription fixes:** ${p.fixes.join(' / ')}\n`;
    const band = { C65911: [0, 1], FCE4D6: [0, 2], F4B084: [2, 3], '808080': [3, 1e9], '4472C4': [0, 1], '8EA9DB': [1, 2], D9E1F2: [2, 3] };
    const odd = [];
    for (const d of p.drugs) for (const x of d.preparations) for (const r of x.rows) (r.fill || []).forEach((f, i) => {
      const L = r.mlh[i] * 24 / 1000, b = band[f];
      if (b && !(L >= b[0] && L < b[1])) odd.push(`${x.label}, ${r.dose} ${d.unit} at ${x.kg[i]} kg: ${r.mlh[i]} ml/h = ${L.toFixed(2)} L/24 h, coloured "${x.legend.find((l) => l.fill === f).text}"`);
    });
    if (odd.length) out += `- [ ] **Perfuser colours that don't match the 24-hour volume (${odd.length}; the app shows the sheet's colours in "Le tableau complet" and the calculated volume in the main table):**\n${odd.map((o) => `  - ${o}`).join('\n')}\n`;
    out += `- [ ] **"veinotoxique" (black) cells:** only in the noradrenaline/adrenaline perfuser tables, at the highest rates. Kept as on the sheet.\n`;
  }
  for (const k of ['reanimation', 'fentanyl']) {
    const P = meds[k]; if (!P) continue;
    out += `\n#### ${P.title} (\`${F[k]}\`): ${P.translated ? 'original transcribed, French translation by Claude' : "the sheet's own English and French, transcribed"}\n\n`;
    if (P.fixes) out += `- [ ] **Transcription fixes:** ${P.fixes.join(' / ')}\n`;
    if (P.translated) for (const x of P.sections) out += `- [ ] **${x.title}** (p.${x.page}, ${x.en_title}):\n${x.en.map((l, i) => `  - ${l}\n    → ${x.fr[i]}`).join('\n')}\n`;
    out += `- [ ] **Doses the app calculates from this sheet:** ${(P.calc || []).map((c) => `${c.label} ${c.lo}${c.hi != null ? '–' + c.hi : ''} ${c.unit}${c.per === 'kg' ? '/kg' : ''}${c.time ? '/h' : ''}${c.conc ? ` (${c.conc.map((x) => `${x.label} ${x.perMl} ${x.unit}/ml`).join(' + ')})` : ''}${c.ml ? ` = ${c.ml} ml` : ''}`).join('; ')}\n`;
  }
  if (meds.fentanyl) out += `- [ ] **Is the fentanyl protocol still in force as written?** It was a 2-month trial from December 2023 (adults, GA with intubation only, not < 16 years, not spinal). The ICU protocol also lists a fentanyl infusion 50–200 mcg/h for ventilated patients (outside theatre).\n`;
}
const p = new URL('../REVIEW.md', import.meta.url);
const md = readFileSync(p, 'utf8');
const mark = '<!-- GENERATED: run `npm run review` -->';
const i = md.indexOf(mark);
writeFileSync(p, (i >= 0 ? md.slice(0, i) : md + '\n') + out);
console.log('REVIEW.md updated.');

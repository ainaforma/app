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
  out += `- [ ] **Menu (French names, sub-pages by pressing a section button again):** ${d.menu.sections.map((x) => `${x.label} (${x.pages.map((p) => p.title).join(', ')})`).join(' · ')}; hold Start/Stop ${d.menu.holdStartStopMs / 1000} s; hold − and + ${d.menu.holdUnlockMs / 1000} s to leave Home mode; audio pause ${d.menu.audioPauseS} s; side switch must confirm the stop within ${d.menu.stopConfirmS} s.\n`;
  out += `- [ ] **Model constants** (teaching approximations): ${Object.entries(d.model).filter(([k]) => k !== 'verify' && k[0] !== '_').map(([k, v]) => `${k} ${v}`).join(', ')}.\n`;
  out += `- [ ] **Patient presets:**\n`;
  for (const p of vent.patients) out += `  - ${p.label}: ${p.weightKg} kg, C ${p.C} ml/cmH2O, R ${p.R} cmH2O/L/s, breathes ${p.rate}/min (effort set by the model so that breathing alone gives the PaCO2), dead space ${p.deadSpace} ml, PaCO2 ${p.paco2} mmHg, shunt ${p.shunt} (${p.shuntMin} with a mean pressure of ${p.peepOpt} cmH2O), ${p.interface}\n`;
  // Scenarios: story, starting state, every task's condition and every event, in words.
  const cond = (c) => c.what === 'setting' || c.what === 'monitor' || c.what === 'limit' || (c.what === 'patient' && typeof c.value !== 'boolean')
    ? `${c.key} ${c.min != null && c.max != null ? (c.min === c.max ? `= ${c.min}` : `${c.min}–${c.max}`) : c.min != null ? `≥ ${c.min}` : c.max != null ? `≤ ${c.max}` : 'set'}`
    : `${c.what}${c.key ? ' ' + c.key : ''}${c.value !== undefined ? ' = ' + c.value : ''}`;
  const escal = (txt) => withAppel(edition().site, txt);
  out += `\n#### Ventilator scenarios (\`content/core/ventilateur/scenarios/\`)\n\nEach one is played through by a scripted nurse in \`src/vent/scenario.test.js\`, so the targets are reachable on the model.\n`;
  for (const scn of vent.scenarios) {
    const st = scn.start || {};
    out += `\n**${scn.order}. ${scn.title}** (${scn.place}): ${scn.summary}\n\n`;
    out += `- [ ] Patient: ${scn.patient.label} (preset ${scn.patient.preset}${scn.patient.set ? ', changed: ' + Object.entries(scn.patient.set).map(([k, v]) => `${k} ${v}`).join(', ') : ''}); circuit ${scn.circuit}\n`;
    out += `- [ ] Start: ${st.power || 'off'}${st.running ? ', running' : ''}, ${st.mode || 'PSV'}${Object.entries(st.settings || {}).map(([m, v]) => ` (${m}: ${Object.entries(v).map(([k, x]) => `${k} ${x}`).join(', ')})`).join('')}${st.patient ? ', patient ' + Object.entries(st.patient).map(([k, v]) => `${k} ${v}`).join(', ') : ''}\n`;
    for (const t of scn.story) out += `- [ ] Story: ${escal(t)}\n`;
    for (const k of scn.tasks) out += `- [ ] Task${k.optional ? ' (optional)' : ''}: ${k.text} — ${k.check.map(cond).join(' and ')}${k.forS ? ` for ${k.forS} s` : ''}${k.after ? `, after ${k.after}` : ''}${k.afterEvent ? `, after event ${k.afterEvent}` : ''}\n`;
    for (const ev of scn.events || []) out += `- [ ] Event: ${ev.at != null ? `at ${ev.at} s${ev.from === 'running' ? ' of ventilation' : ''}` : `${ev.delayS || 0} s after task ${ev.afterTask}`}${ev.if ? ` if ${ev.if.map(cond).join(' and ')}` : ''}: ${Object.entries(ev.set || {}).map(([k, v]) => `${k} ${v}`).join(', ') || 'no change'} — "${ev.say}"\n`;
  }
  out += `\n#### Fiches (\`content/core/ventilateur/fiches.json\`): all text written by Claude\n\n`;
  for (const x of vent.fiches) out += `- [ ] **${x.title}** (${x.kind}): ${escal(x.what)}${x.start ? ' Départ : ' + escal(x.start) : ''}${x.steps ? ' Étapes : ' + x.steps.map(escal).join(' / ') : ''}${x.mistakes ? ' Erreurs : ' + x.mistakes.join(' / ') : ''}\n`;
}
const p = new URL('../REVIEW.md', import.meta.url);
const md = readFileSync(p, 'utf8');
const mark = '<!-- GENERATED: run `npm run review` -->';
const i = md.indexOf(mark);
writeFileSync(p, (i >= 0 ? md.slice(0, i) : md + '\n') + out);
console.log('REVIEW.md updated.');

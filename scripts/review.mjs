// Rewrites the generated part of REVIEW.md: every piece of scenario text that is NOT from the PDF.
import { readFileSync, writeFileSync } from 'node:fs';
import { readAll, findStep } from './lib.mjs';
const algos = Object.fromEntries(readAll('algorithms').map(({ data }) => [data.id, data]));
const monitor = JSON.parse(readFileSync(new URL('../content/monitor.json', import.meta.url), 'utf8'));
const v = (o) => Object.entries(o || {}).map(([k, x]) => `${k} ${x}`).join(', ') || '(no change)';
let out = '<!-- GENERATED: run `npm run review` -->\n\n';
out += '### Monitor alarm thresholds (content/monitor.json)\nValues at or beyond the first number turn amber, the second red.\n\n';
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
const p = new URL('../REVIEW.md', import.meta.url);
const md = readFileSync(p, 'utf8');
const mark = '<!-- GENERATED: run `npm run review` -->';
const i = md.indexOf(mark);
writeFileSync(p, (i >= 0 ? md.slice(0, i) : md + '\n') + out);
console.log('REVIEW.md updated.');

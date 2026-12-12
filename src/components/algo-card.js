import { t } from '../i18n.js';
import { esc } from '../util.js';
import { doseFor, showDose } from '../dose.js';

// One step as list items. A per-kg dose is shown under it when the patient is a child.
export function stepHtml(step, patient) {
  let h = esc(step.text);
  if (showDose(step.dose, patient)) {
    h += `<span class="dose">→ ${esc(doseFor(step.dose, patient.weightKg))} ${esc(t('algo.forWeight', { kg: patient.weightKg }))}</span>`;
  }
  if (step.sub) h += '<ul>' + step.sub.map((s) => `<li>${stepHtml(s, patient)}</li>`).join('') + '</ul>';
  return h;
}

export function blockHtml(block, patient, extraClass = '') {
  return `<section class="block ${extraClass}">
    <div class="tag c-${esc(block.colour)}"><span>${esc(block.label)}</span></div>
    <ul class="steps">${block.steps.map((s) => `<li>${stepHtml(s, patient)}</li>`).join('')}</ul>
  </section>` + (block.callout ? `<p class="callout">${esc(block.callout)}</p>` : '');
}

export function algoCard(algo, patient) {
  return `<article class="algo">
    <h2 class="algo-title">${esc(algo.title)}</h2>
    ${algo.blocks.map((b) => blockHtml(b, patient)).join('')}
    <p class="source">${esc(t('algo.source', { source: algo.source }))}</p>
  </article>`;
}

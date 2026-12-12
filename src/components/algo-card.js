import { t } from '../i18n.js';
import { esc } from '../util.js';
import { doseFor, showDose } from '../dose.js';

// The look of the department poster: a coloured arrow (chevron) with the block name, its steps beside it.
export function stepHtml(step, patient) {
  let h = esc(step.text);
  if (showDose(step.dose, patient)) {
    h += `<span class="dose">${esc(doseFor(step.dose, patient.weightKg))} <small>${esc(t('algo.forWeight', { kg: patient.weightKg }))}</small></span>`;
  }
  if (step.sub) h += '<ul>' + step.sub.map((s) => `<li>${stepHtml(s, patient)}</li>`).join('') + '</ul>';
  return h;
}

// "O2" is the letter O: show it as O₂ so a condensed font doesn't make it look like zero-two
export function labelHtml(label) { return esc(label).replace(/\bO2\b/g, 'O<sub>2</sub>'); }

export function blockHtml(block, patient, extraClass = '') {
  const long = block.label.length > 6 ? ' long' : '';
  return `<section class="block ${extraClass}">
    <div class="chev c-${esc(block.colour)}${long}"><span>${labelHtml(block.label)}</span></div>
    <ul class="steps">${block.steps.map((s) => `<li>${stepHtml(s, patient)}</li>`).join('')}</ul>
  </section>` + (block.callout ? `<p class="callout">${esc(block.callout)}</p>` : '');
}

export function algoCard(algo, patient) {
  return `<article class="algo">
    <header class="algo-head"><p>${esc(t('app.dept'))}</p><h1>${esc(algo.title)}</h1></header>
    <div class="flow">${algo.blocks.map((b) => blockHtml(b, patient)).join('')}</div>
    <p class="source">${esc(t('algo.source', { source: algo.source }))}</p>
  </article>`;
}

// small chevron with a number, for lists
export function miniChev(n, colour = 'red') {
  return `<span class="mini c-${colour}">${String(n).padStart(2, '0')}</span>`;
}

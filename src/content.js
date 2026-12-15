// All clinical content comes from /content: content/core plus this edition's content/sites/<id>, merged at
// build time (scripts/edition.mjs). It is bundled into the app, so it works offline.
import edition from 'virtual:edition';

const byOrder = (a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title, 'fr');

export const site = edition.site;
export const pdfFile = edition.pdf;   // e.g. "algorithmes-mandritsara.pdf", or null
export const algorithms = edition.algorithms.slice().sort(byOrder);
export const scenarios = edition.scenarios.slice().sort(byOrder);
export const sections = edition.sections;
export const monitorSettings = edition.monitor;
export const catalogue = edition.catalogue;
export const ventilateur = edition.ventilateur;
export const medicaments = edition.medicaments;
export const enfant = edition.enfant;
export const checklists = edition.checklists;
export const reveil = edition.reveil;
export const preop = edition.preop;
export const apprendre = edition.apprendre;       // the site's lessons and quizzes (D1, D2), or null               // the site's pre-op chart headings (B4), or null             // the site's recovery cards (C1), or null     // the site's checklists (B3), or null             // the site's paediatric sheet (B2), or null   // { perfusions, reanimation, fentanyl } from the site's sheets, or null   // { device, patients } or null (no Vivo 50 type ventilator)

export function algorithm(id) { return algorithms.find((a) => a.id === id); }
export function scenario(id) { return scenarios.find((s) => s.id === id); }

// Find a step (or a sub-step) by id, with the block it belongs to.
export function findStep(algo, stepId) {
  for (const block of algo.blocks) {
    for (const step of block.steps) {
      if (step.id === stepId) return { step, block };
      for (const sub of step.sub || []) if (sub.id === stepId) return { step: sub, block, parent: step };
    }
  }
  return null;
}

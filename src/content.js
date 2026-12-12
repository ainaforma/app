// All clinical content comes from /content. Files are bundled at build time, so they work offline.
const algoFiles = import.meta.glob('../content/algorithms/*.json', { eager: true, import: 'default' });
const scenarioFiles = import.meta.glob('../content/scenarios/*.json', { eager: true, import: 'default' });
import sectionsFile from '../content/sections.json';
import monitorFile from '../content/monitor.json';

const byOrder = (a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title, 'fr');

export const algorithms = Object.values(algoFiles).sort(byOrder);
export const scenarios = Object.values(scenarioFiles).sort(byOrder);
export const sections = sectionsFile.sections;
export const monitorSettings = monitorFile;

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

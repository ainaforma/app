// Content for the scripts: one edition (SITE=<id>, default mandritsara), merged exactly as the app sees it.
import { loadEdition, DEFAULT_SITE } from './edition.mjs';
export const SITE = process.env.SITE || DEFAULT_SITE;
let cache;
export function edition() { return (cache ||= loadEdition(SITE)); }
export function readAll(kind) { return edition()[kind]; }
export function findStep(algo, id) {
  for (const b of algo.blocks) for (const s of b.steps) {
    if (s.id === id) return { step: s, block: b };
    for (const x of s.sub || []) if (x.id === id) return { step: x, block: b };
  }
  return null;
}

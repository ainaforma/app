import { readFileSync, readdirSync } from 'node:fs';
const dir = (d) => new URL(`../content/${d}/`, import.meta.url);
export function readAll(d) {
  return readdirSync(dir(d)).filter((f) => f.endsWith('.json')).sort()
    .map((f) => ({ file: `content/${d}/${f}`, data: JSON.parse(readFileSync(new URL(f, dir(d)), 'utf8')) }));
}
export function findStep(algo, id) {
  for (const b of algo.blocks) for (const s of b.steps) {
    if (s.id === id) return { step: s, block: b };
    for (const x of s.sub || []) if (x.id === id) return { step: x, block: b };
  }
  return null;
}

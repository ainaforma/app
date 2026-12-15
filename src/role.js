// The user's role, asked once on first opening an edition and changeable in "À propos".
// It only changes the ORDER of the home screen sections. It never hides content.
import { load, save } from './store.js';

export const ROLES = ['anesthesiste', 'reveil', 'autre'];

// Section order per role. Sections not listed keep their sections.json order, after these.
const ORDER = {
  // The ventilator (Vivo 50 type) is used by the recovery / ICU nurses, not the nurse anaesthetists: last for them.
  anesthesiste: ['simulations', 'algorithmes', 'calculs', 'checklists', 'protocoles', 'materiel', 'reveil', 'apprendre', 'quiz', 'ventilateur'],
  reveil: ['ventilateur', 'reveil', 'algorithmes', 'simulations', 'materiel', 'checklists', 'calculs', 'protocoles', 'apprendre', 'quiz'],
  autre: ['apprendre', 'algorithmes', 'simulations', 'ventilateur', 'quiz', 'reveil', 'materiel', 'calculs', 'checklists', 'protocoles']
};

export const getRole = () => { const r = load('role', null); return ROLES.includes(r) ? r : null; };
export const setRole = (r) => { if (ROLES.includes(r)) save('role', r); };

export function orderSections(sections, role = getRole()) {
  const order = ORDER[role];
  if (!order) return sections;
  const rank = (id) => { const i = order.indexOf(id); return i < 0 ? order.length : i; };
  return sections.map((s, i) => ({ s, i })).sort((a, b) => rank(a.s.id) - rank(b.s.id) || a.i - b.i).map((x) => x.s);
}

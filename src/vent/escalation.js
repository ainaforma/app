// Who the recovery / ICU nurse calls, from the edition's site.json (staffing). Used for "{appel}" in the ventilator
// scenarios and Fiches. Wording to check (REVIEW.md).
export function appel(site) {
  const st = (site && site.staffing) || {};
  return st.anaesthetistOnSite ? "l'anesthésiste" : 'le médecin responsable du patient';
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const withAppel = (site, text) => String(text)
  .replace(/(^|[.!?:]\s+)\{appel\}/g, (m, before) => before + cap(appel(site)))
  .replace(/\{appel\}/g, appel(site));

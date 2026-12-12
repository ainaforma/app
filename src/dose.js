// Per-kg doses. Only numbers written in the algorithm data (from the PDF) are used: no rounding,
// no maximum, no minimum is added.
const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });

export function doseFor(dose, kg) {
  if (!dose || !dose.perKg || !kg) return null;
  const [lo, hi] = dose.perKg;
  const a = lo * kg, b = hi * kg;
  return (a === b ? nf.format(a) : `${nf.format(a)}–${nf.format(b)}`) + ' ' + dose.unit;
}
// Show a calculated dose only for a child (the PDF's per-kg doses are paediatric).
export function showDose(dose, patient) {
  return !!(dose && patient && patient.child && patient.weightKg);
}

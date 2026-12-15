// The ventilator's settings: what the Réglages and Alarmes pages show, how + / − change a value, and how the
// settings become the physics in lung.js. All ranges, defaults and mappings come from device.json.

export const OFF = 'off';
const MAX_TI_OFF = 3;            // with "Ti max: Off" the simulator still ends a breath after 3 s

export const isSimulated = (device, mode) => !!(device.modes.find((m) => m.id === mode) || {}).simulated;
export const defaultsFor = (device, mode) => {
  const d = { ...(device.modeSettings[mode] || {}) };
  delete d.verify; delete d._note;
  return d;
};
export const setupItems = (device, mode) => Object.keys(defaultsFor(device, mode));
export const alarmItems = (device) => Object.keys(device.alarms).filter((k) => k[0] !== '_' && k !== 'verify' && !device.alarms[k].fixed);
// The ventilation (Pression / Volume / CPAP) a breath mode belongs to.
export const ventilationOf = (device, mode) => device.menu.ventilation.find((v) => v.modes.includes(mode));
export const defaultLimits = (device) => Object.fromEntries(Object.keys(device.alarms).filter((k) => k[0] !== '_' && k !== 'verify').map((k) => [k, device.alarms[k].default]));

function offAllowed(def, ctx) {
  return def.off === true || (def.offCircuits || []).includes(ctx.circuit) || (def.offModes || []).includes(ctx.mode);
}
const round = (x, step) => Math.round(x / step) * step;

// One press of + (dir 1) or − (dir −1). Below the minimum comes "Off" when the device allows it.
export function stepValue(def, value, dir, ctx = {}) {
  if (def.onOff) return dir > 0;
  if (def.options) {
    const ids = def.options.map((o) => o.id);
    const i = Math.max(0, ids.indexOf(value));
    return ids[Math.min(ids.length - 1, Math.max(0, i + dir))];
  }
  const canOff = offAllowed(def, ctx);
  if (value === OFF) return dir > 0 ? def.min : OFF;
  const min = ctx.min != null ? Math.max(def.min, ctx.min) : def.min;
  const max = ctx.max != null ? Math.min(def.max, ctx.max) : def.max;
  const next = +round(value + dir * def.step, def.step).toFixed(2);
  if (next < min) return canOff ? OFF : min;
  return Math.min(max, next);
}

export function format(def, value) {
  if (def.onOff) return value ? 'On' : 'Off';
  if (value === OFF || value == null) return value === OFF ? 'Off' : '—';
  if (def.options) return (def.options.find((o) => o.id === value) || {}).label || value;
  const dec = def.step < 1 ? (def.step < 0.1 ? 2 : 1) : 0;
  return String(Number(value).toFixed(dec)).replace('.', ',');
}

// Limits that depend on another setting: P insp stays above PEEP; PEEP stays below P insp.
export function context(st, mode, circuit, id) {
  const ctx = { mode, circuit };
  if (id === 'pinsp' && typeof st.peep === 'number') ctx.min = st.peep + 1;
  if (id === 'peep' && typeof st.pinsp === 'number') ctx.max = st.pinsp - 1;
  return ctx;
}

// The device state → the parameters lung.js uses.
export function resolve(device, dev) {
  const st = dev.settings[dev.mode] || {};
  const map = device.mappings;
  const pick = (list, step) => list[Math.min(list.length, Math.max(1, step)) - 1];
  const num = (v, off) => (v === OFF || v == null ? off : v);
  return {
    running: dev.running,
    disconnected: !!dev.patient.disconnected,
    mode: dev.mode,
    circuit: dev.circuit,
    peep: num(st.peep, 0),
    cpap: num(st.cpap, 0),
    pinsp: num(st.pinsp, 0),
    rate: num(st.rate, 12),
    ti: num(st.ti, 1),
    riseMs: dev.mode === 'VCV(A)' || st.rise == null ? 0 : pick(map.riseMs, st.rise),
    trigLmin: st.trigIn === OFF || st.trigIn == null ? null : pick(map.trigInLmin, st.trigIn),
    expPct: st.trigEx == null ? 75 : 100 - pick(map.trigExDropPct, st.trigEx),
    minTi: num(st.minTi, 0),
    maxTi: num(st.maxTi, MAX_TI_OFF),
    backupRate: num(st.backupRate, 12),
    backupTi: num(st.backupTi, 1.2),
    vt: num(st.vt, 450),
    flowPattern: st.flowPattern || 'square',
    vcvFrac: st.riseVcv == null || st.riseVcv === OFF ? 1 : st.riseVcv / 100,
    highP: dev.limits.highP,
    o2Lmin: dev.patient.o2Lmin || 0,
    maskLeakK: dev.patient.maskLeakK || 0,
    secretions: dev.patient.secretions || 0,
    tubeBlock: dev.patient.tubeBlock || 0,
    sitUp: !!dev.patient.sitUp,
    mounted: dev.patient.mounted || dev.circuit,
    maskVented: !!dev.patient.maskVented
  };
}

// The device at the start of Mode libre: switched off, defaults, the circuit that suits the patient's interface.
// mounted: the circuit physically fitted ('leak' leakage valve, 'valve' exhalation valve, 'simple' no valve); maskVented: a
// vented mask. HVMM's protocol (p.15): both its circuits take a NON-vented mask; a simple circuit needs a vented one.
export function setupDevice(device, pt) {
  const trach = pt.interface === 'trachéotomie';
  const dev = {
    power: 'off', running: false, stopConfirmUntil: -1,
    mode: trach ? 'PCV(A)' : 'PSV', circuit: trach ? 'valve' : 'leak', home: false,
    settings: {}, limits: defaultLimits(device),
    patient: { disconnected: false, o2Lmin: 0, maskLeakK: 0, secretions: 0, tubeBlock: 0, sitUp: false, mounted: trach ? 'valve' : 'leak', maskVented: false }
  };
  for (const m of ['PSV', 'CPAP', 'PCV(A)', 'VCV(A)']) dev.settings[m] = defaultsFor(device, m);
  dev.modeShown = dev.mode;
  return dev;
}

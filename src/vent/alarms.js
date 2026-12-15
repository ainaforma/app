// Alarm logic of the ventilator simulator (pure, unit-tested). Conditions, delays and priorities: device.json
// "alarms" (from the operating manual where a page is given). limits: { highP: 30, lowVt: 200 | null (Off),
// highPEEP: true | false, ... }.

export function createAlarms() {
  return { active: {}, log: [], since: {}, pausedUntil: -Infinity, highBreaths: 0, seen: null, reachedLowP: 0, startedAt: 0 };
}

const PRI = { high: 3, medium: 2, info: 1 };
const DEF_KEYS = (defs) => Object.keys(defs).filter((k) => k[0] !== '_' && k !== 'verify');

function raise(a, id, t, def) {
  if (a.active[id]) return;
  a.active[id] = { id, since: t, priority: def.priority, text: def.text };
  a.log.push({ t, id, text: def.text, priority: def.priority });
  if (a.log.length > 50) a.log.shift();
}

// Every step (or every few). defs = device.alarms; mon = monitor(); s = sim state; p = resolved ventilator.
export function evaluate(a, defs, limits, s, p, mon) {
  const t = s.t;
  if (!p.running) { a.active = {}; a.since = {}; return a; }
  const conds = {};
  const lim = (id) => limits[id];
  const on = (id) => defs[id] && lim(id) != null && lim(id) !== false;
  const last = s.history[s.history.length - 1];
  const fresh = last && last.start >= a.startedAt;

  // High pressure: 3 consecutive breaths reaching the limit (counted once per breath).
  if (on('highP') && fresh && last !== a.seen) {
    a.seen = last;
    a.highBreaths = last.ppeak >= lim('highP') ? a.highBreaths + 1 : 0;
  }
  if (on('highP')) conds.highP = a.highBreaths >= (defs.highP.breaths || 1);
  // Low pressure: the pressure has not reached the limit for the delay.
  if (s.paw >= lim('lowP')) a.reachedLowP = t;
  if (on('lowP')) conds.lowP = t - Math.max(a.reachedLowP, a.startedAt) >= (defs.lowP.delayS || 0);
  const setPeep = p.mode === 'CPAP' ? p.cpap : p.peep;
  if (fresh && setPeep > 0) {
    if (on('highPEEP')) conds.highPEEP = mon.peep > setPeep + Math.max(2, 0.3 * setPeep);
    if (on('lowPEEP')) conds.lowPEEP = mon.peep < 0.7 * setPeep;
  }
  if (fresh) {
    if (on('highVt')) conds.highVt = mon.vt != null && mon.vt > lim('highVt');
    if (on('lowVt')) conds.lowVt = mon.vt != null && mon.vt < lim('lowVt');
    if (on('highMV')) conds.highMV = mon.mv != null && mon.mv > lim('highMV');
    if (on('lowMV')) conds.lowMV = mon.mv != null && mon.mv < lim('lowMV');
    if (on('highRate')) conds.highRate = mon.rate != null && mon.rate > lim('highRate');
    if (on('highLeak')) conds.highLeak = mon.leak != null && mon.leak > lim('highLeak');
  }
  // Rebreathing: a leakage circuit with almost no leak, so the expired air may have no way out.
  if (on('rebreathing')) conds.rebreathing = (defs.rebreathing.circuits || []).includes(p.circuit) && !p.disconnected
    && fresh && mon.leakTotal != null && mon.leakTotal < (defs.rebreathing.minLeakLmin || 8);
  if (on('apnoea')) conds.apnoea = (defs.apnoea.modes || []).includes(p.mode) && t - Math.max(s.lastPatient, a.startedAt) > lim('apnoea');

  for (const id of DEF_KEYS(defs)) {
    const c = !!conds[id], delay = (id === 'lowP' || id === 'highP') ? 0 : (defs[id].delayS || 0);
    if (c) { a.since[id] ??= t; if (t - a.since[id] >= delay) raise(a, id, t, defs[id]); }
    else { delete a.since[id]; delete a.active[id]; }
  }
  return a;
}

export const started = (a, t) => { a.startedAt = t; a.active = {}; a.since = {}; a.highBreaths = 0; a.reachedLowP = t; };
export const audioPause = (a, t, seconds = 60) => { a.pausedUntil = t + seconds; };
export const paused = (a, t) => t < a.pausedUntil;

export function top(a) {
  const list = Object.values(a.active).sort((x, y) => PRI[y.priority] - PRI[x.priority] || y.since - x.since);
  return list[0] || null;
}
export const count = (a) => Object.keys(a.active).length;
export const audible = (a, t) => !paused(a, t) && Object.values(a.active).length > 0;
export function leds(a) {
  const v = Object.values(a.active);
  return { red: v.some((x) => x.priority === 'high'), yellow: v.some((x) => x.priority === 'medium') };
}

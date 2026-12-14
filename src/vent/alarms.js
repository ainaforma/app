// Alarm logic of the ventilator simulator (pure, unit-tested). Limits and texts: device.json "alarms".
// limits: { highP: 30, lowP: 3, lowVt: 200 | null (Off), ... }. Breath-based alarms use the last closed breath.

export function createAlarms() {
  return { active: {}, log: [], pausedUntil: -Infinity, lowSince: null, seenBreath: 0 };
}

const PRI = { high: 3, medium: 2, info: 1 };

function set(a, id, on, t, def) {
  if (on && !a.active[id]) {
    a.active[id] = { id, since: t, priority: def.priority, text: def.text };
    a.log.push({ t, id, text: def.text, priority: def.priority });
    if (a.log.length > 50) a.log.shift();
  } else if (!on && a.active[id]) delete a.active[id];
}

// Call every step (or every few). defs = device.alarms; mon = monitor(); s = sim state; p = resolved ventilator.
export function evaluate(a, defs, limits, s, p, mon) {
  const t = s.t;
  if (!p.running) { a.active = {}; a.lowSince = null; return a; }
  const lim = (id) => limits[id];
  const on = (id, cond) => { if (defs[id]) set(a, id, lim(id) != null && cond, t, defs[id]); };
  const last = s.history[s.history.length - 1];
  const fresh = last && last.start >= (a.startedAt ?? 0);

  // Pressure: high at once; low if a breath peaks under the limit, or the pressure stays under it for 3 s (CPAP).
  if (s.paw > lim('highP')) on('highP', true); else if (fresh && last.ppeak <= lim('highP')) on('highP', false);
  a.lowSince = s.paw < lim('lowP') ? (a.lowSince ?? t) : null;
  const lowBreath = fresh && last.ppeak < lim('lowP');
  on('lowP', lowBreath || (a.lowSince != null && t - a.lowSince >= 3));

  if (fresh) {
    on('lowVt', mon.vt != null && mon.vt < lim('lowVt'));
    on('lowMV', mon.mv != null && mon.mv < lim('lowMV'));
    on('highMV', mon.mv != null && mon.mv > lim('highMV'));
    on('highRate', mon.rate != null && mon.rate > lim('highRate'));
    on('highLeak', mon.leak != null && mon.leak > lim('highLeak'));
  }
  const apModes = (defs.apnoea && defs.apnoea.modes) || [];
  on('apnoea', apModes.includes(p.mode) && t - Math.max(s.lastPatient, a.startedAt ?? 0) > lim('apnoea'));
  on('lowSpO2', mon.spo2 < lim('lowSpO2'));
  return a;
}

export const started = (a, t) => { a.startedAt = t; a.active = {}; a.lowSince = null; };
export const audioPause = (a, t, seconds = 60) => { a.pausedUntil = t + seconds; };
export const paused = (a, t) => t < a.pausedUntil;

// The most urgent alarm, and the LED colours: red = high, yellow = medium (info shows text only).
export function top(a) {
  const list = Object.values(a.active).sort((x, y) => PRI[y.priority] - PRI[x.priority] || y.since - x.since);
  return list[0] || null;
}
export const audible = (a, t) => !paused(a, t) && Object.values(a.active).some((x) => x.priority !== 'info');
export function leds(a) {
  const v = Object.values(a.active);
  return { red: v.some((x) => x.priority === 'high'), yellow: v.some((x) => x.priority === 'medium') };
}

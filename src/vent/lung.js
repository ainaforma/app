// The ventilator simulator's patient and machine: a single-compartment lung and a ventilator of the
// "type Vivo 50" kind (CPAP, PSV, PCV(A), VCV(A)). Pure functions, no DOM, 10 ms steps; unit-tested in lung.test.js.
// A TEACHING MODEL, not physiologically exact. Constants come from content/core/ventilateur/device.json ("model").
//
//   Paw = V/C + R·Q − Pmus         V: ml above the relaxed volume, so the set PEEP keeps V = PEEP·C at rest
//
// Units: pressure cmH2O, volume ml, flow L/s inside (L/min on screen), compliance ml/cmH2O, resistance cmH2O/L/s.
//
// p (the ventilator, already resolved from the settings by settings.js):
//   running, disconnected, mode ('CPAP'|'PSV'|'PCV(A)'|'VCV(A)'), circuit ('leak'|'valve'),
//   peep, cpap, pinsp, rate, ti, riseMs, trigLmin (null = Off), expPct (cycle when the flow falls to this % of its peak), minTi, maxTi, backupRate, backupTi,
//   vt, flowPattern ('square'|'decel'), vcvFrac, highP (breath ends there), o2Lmin, maskLeakK (unintended leak: k·P/√10 L/min, so k√P at 10 cmH2O),
//   secretions (0–1: raise R and the shunt; suction clears them), tubeBlock (0–1: plugged or kinked trach, raises R), sitUp,
//   mounted (the circuit fitted: 'leak' with its leak valve, 'valve', or 'simple' with no valve; default = circuit), maskVented
// pt (the patient): see content/core/ventilateur/patients.json. CO2 production follows the weight: an alveolar
// ventilation of vaPerKg × weight gives a PaCO2 of 40. The patient's effort is found (patientEffort) so that their
// unsupported breathing holds their preset PaCO2; pt.effort = 0 makes a passive lung (tests).

export const DT = 0.01;
const PER_MIN = 60;

const sev = (po2) => { const p = Math.max(po2, 0.1); return 1 / (23400 / (p * p * p + 150 * p) + 1); };

// The patient's own unsupported alveolar ventilation (L/min), from one breath of their effort with no ventilator.
// Unsupported breathing then holds the preset's PaCO2: vaNorm = this × PaCO2 / 40.
export function unsupportedVa(pt, m, effort = pt.effort) {
  const period = PER_MIN / pt.rate, tiS = Math.min(m.spontTiMax, m.spontTiFrac * period);
  let V = 0, vin = 0;
  for (let c = 0; c < 3; c++) {
    vin = 0;
    for (let t = 0; t < period; t += DT) {
      const pmus = t < tiS ? effort * Math.sin(Math.PI * t / tiS) : 0;
      const q = (pmus - V / pt.C) / pt.R;
      V = Math.max(0, V + q * 1000 * DT);
      if (q > 0) vin += q * 1000 * DT;
    }
  }
  return Math.max(0, (vin - pt.deadSpace) / 1000 * pt.rate);
}

// The effort (peak Pmus, cmH2O) at which breathing alone gives the preset PaCO2.
export function patientEffort(pt, m) {
  if (pt.effort === 0) return 0;
  const want = m.vaPerKg * pt.weightKg * 40 / pt.paco2;
  let lo = 0, hi = 60;
  for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (unsupportedVa(pt, m, mid) < want) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}

export function createSim(pt, m) {
  const effort = patientEffort(pt, m);
  const va0 = effort ? unsupportedVa(pt, m, effort) : m.vaPerKg * pt.weightKg * 40 / pt.paco2;
  return {
    effort,
    vaNorm: m.vaPerKg * pt.weightKg,
    drive: 1,
    t: 0,
    V: 0,
    paw: 0, pawPat: 0, qPat: 0, qVent: 0, pmus: 0, leakLmin: 0,
    tp: 0,                                  // time in the patient's own breathing cycle
    phase: 'exp', tPhase: 10, lastStart: -100, lastPatient: -100, patientBreath: false,
    peakEst: 0, emaQ: 0, emaSqrt: 0, kEst: 0,
    cur: null, history: [],                 // closed breaths, newest last
    efforts: [], effortPending: false,      // the patient's last efforts: 1 triggered, 0 missed
    vaSmooth: va0,
    paco2: pt.paco2,
    recruitP: 0,
    fio2: 0.21, emaFlow: 0,
    spo2: initialSat(pt, m)
  };
}

function initialSat(pt, m) {
  const pao2 = 0.21 * 713 - pt.paco2 / 0.8;
  return (1 - pt.shunt) * sev(pao2) + pt.shunt * m.svO2;
}

function newBreath(t, patient) {
  return { start: t, patient, ppeak: -Infinity, vin: 0, sumP: 0, n: 0, ti: 0, leakSum: 0, peep: 0 };
}

function closeBreath(s) {
  const b = s.cur;
  if (!b) return;
  b.ttot = s.t - b.start;
  b.pmean = b.n ? b.sumP / b.n : 0;
  b.leak = b.n ? b.leakSum / b.n : 0;
  b.vt = b.vin;
  if (!b.ti) b.ti = b.ttot;
  s.history.push(b);
  if (s.history.length > 30) s.history.shift();
}

function logEffort(s, ok) { s.efforts.push(ok); if (s.efforts.length > 10) s.efforts.shift(); }

function startInsp(s, p, patient) {
  if (patient && s.effortPending) { s.effortPending = false; logEffort(s, 1); }
  closeBreath(s);
  s.cur = newBreath(s.t, patient);
  s.phase = 'insp'; s.tPhase = 0; s.lastStart = s.t; s.patientBreath = patient; s.peakEst = 0; s.vAtStart = s.V;
  if (patient) s.lastPatient = s.t;
}

function endInsp(s) {
  s.phase = 'exp';
  if (s.cur) s.cur.ti = s.tPhase;
  s.tPhase = 0;
}

// Set flow in VCV (L/s) at time tt of a Ti-long inspiration. The volume is delivered over vcvFrac of Ti (the VCV
// "rise time", min 0.3 s; Off = all of Ti), then no flow until Ti ends (manual p.66).
function vcvFlow(p, tt) {
  const tDel = Math.min(p.ti, Math.max(0.3, (p.vcvFrac || 1) * p.ti));
  if (tt >= tDel) return 0;
  const mean = p.vt / 1000 / tDel;
  if (p.flowPattern === 'decel') return Math.max(0, 2 * mean * (1 - tt / tDel));
  return mean;
}

export function step(s, p, pt, m, dt = DT) {
  s.t += dt; s.tPhase += dt;

  // 1. The patient's own effort: a half-sine at the start of each of their breaths.
  const period = PER_MIN / pt.rate;
  s.tp += dt;
  const tiS = Math.min(m.spontTiMax, m.spontTiFrac * period);
  // Each effort is logged: triggered a breath (1) or missed (0). CPAP has no trigger, so no effort is missed there.
  if (s.effortPending && s.tp >= tiS) { s.effortPending = false; logEffort(s, 0); }
  if (s.tp >= period) {
    s.tp -= period;
    if (s.drive >= 0.2 && p.running && !p.disconnected && p.mode !== 'CPAP') s.effortPending = true;
  }
  // Drive falls when the ventilator lowers the PaCO2 below the patient's usual level (and rises above it).
  s.drive = Math.min(1.5, Math.max(0, (s.paco2 - 20) / (pt.paco2 - 20)));
  const effort = s.drive < 0.2 ? 0 : s.effort * s.drive;
  s.pmus = s.tp < tiS ? effort * Math.sin(Math.PI * s.tp / tiS) : 0;

  // The patient's state today: secretions and a blocked tube raise the resistance, sitting up helps the compliance.
  const R = pt.R * (1 + m.secretionRGain * (p.secretions || 0)) * (1 + m.blockRGain * (p.tubeBlock || 0));
  const C = pt.C * (p.sitUp ? m.sitUpCGain : 1);
  s.R = R; s.C = C;
  const vC = s.V / C;
  const connected = p.running && !p.disconnected;
  const isCpap = p.mode === 'CPAP';

  // 2. Breath cycling (not in CPAP, where the patient sets the rhythm). Based on the ventilator's estimate of the
  //    patient's flow: its own flow minus the leak it has learnt, so a sudden leak fools it (auto-trigger, late cycling).
  if (p.running && !isCpap) {
    const est = s.qVent - s.kEst * Math.sqrt(Math.max(s.paw, 0));
    if (s.phase === 'exp') {
      const timerRate = p.mode === 'PSV' ? p.backupRate : p.rate;
      const timed = s.t - s.lastStart >= PER_MIN / timerRate;
      const trig = connected && p.trigLmin != null && s.tPhase >= m.minExpTime && est * PER_MIN > p.trigLmin;
      if (trig) startInsp(s, p, true);
      else if (timed) startInsp(s, p, false);
    } else {
      s.peakEst = Math.max(s.peakEst, est);
      let end;
      if (p.mode === 'PSV' && s.patientBreath) {
        const cycled = connected && s.peakEst > 0 && est <= (p.expPct / 100) * s.peakEst;
        end = (cycled && s.tPhase >= p.minTi) || s.tPhase >= p.maxTi;
      } else {
        end = s.tPhase >= (p.mode === 'PSV' ? p.backupTi : p.ti);
      }
      // The breath ends at once if the pressure reaches the high pressure alarm limit (manual p.112).
      if (p.highP != null && s.paw >= p.highP) end = true;
      if (end) endInsp(s);
    }
  }

  // 3. Pressure and flows.
  let pawPat, q;
  if (!connected) {
    pawPat = 0;                                         // open to the room (disconnected or ventilator stopped)
    q = (pawPat - vC + s.pmus) / R;
  } else if (p.mode === 'VCV(A)' && s.phase === 'insp') {
    q = vcvFlow(p, s.tPhase);
    pawPat = vC + R * q - s.pmus;
  } else {
    let target;
    if (isCpap) target = p.cpap;
    else if (s.phase === 'insp' && p.mode !== 'VCV(A)') {
      const ramp = p.riseMs > 0 ? Math.min(1, s.tPhase * 1000 / p.riseMs) : 1;
      target = p.peep + (p.pinsp - p.peep) * ramp;
    } else target = p.peep;
    pawPat = target;
    q = (pawPat - vC + s.pmus) / R;
  }
  s.V = Math.max(0, s.V + q * 1000 * dt);
  s.qPat = q; s.pawPat = pawPat;

  // What the ventilator sees.
  if (!p.running) { s.paw = 0; s.qVent = 0; s.leakLmin = 0; }
  else if (p.disconnected) {
    s.paw = m.disconnectedPaw;
    s.qVent = (s.phase === 'insp' ? 120 : 40) / PER_MIN;
    s.leakLmin = s.qVent * PER_MIN;
  } else {
    s.paw = pawPat;
    const root = Math.sqrt(Math.max(pawPat, 0));
    // The way out for the expired air: the leak valve of a leakage circuit, or the holes of a vented mask on a simple
    // circuit. A vented mask on a leakage or exhalation-valve circuit is an extra leak. A simple circuit with a
    // non-vented mask has no way out: the patient rebreathes their CO2 (see the gas exchange below).
    const mounted = p.mounted || p.circuit;
    const intentional = mounted === 'leak' || (mounted === 'simple' && p.maskVented) ? m.intentionalLeakK * root : 0;
    const extra = p.maskVented && mounted !== 'simple' ? m.intentionalLeakK * root : 0;
    // A mask leak grows faster with pressure than the ventilator's √P estimate (the mask lifts off): so a big
    // leak is under-estimated in inspiration (late cycling) and over-estimated in expiration (missed triggers).
    const unintended = (p.maskLeakK || 0) * Math.max(pawPat, 0) / Math.sqrt(10) + extra;
    s.leakLmin = unintended;
    s.leakTotal = intentional + unintended;
    s.qVent = q + (intentional + unintended) / PER_MIN;
    // Leak learnt over a few seconds: the patient's net flow over time is about zero.
    const a = dt / m.leakEstTau;
    s.emaQ += (s.qVent - s.emaQ) * a; s.emaSqrt += (root - s.emaSqrt) * a;
    s.kEst = s.emaSqrt > 0.1 ? Math.max(0, s.emaQ / s.emaSqrt) : 0;
  }

  // CPAP: the patient's own flow marks the breaths.
  if (p.running && isCpap) {
    if (s.phase === 'exp' && q > 0.03 && s.tPhase >= m.minExpTime) startInsp(s, p, true);
    else if (s.phase === 'insp' && q < 0) endInsp(s);
  }

  // 4. Per-breath measurements.
  if (s.cur && p.running) {
    const b = s.cur;
    b.ppeak = Math.max(b.ppeak, s.paw); b.sumP += s.paw; b.n++; b.leakSum += s.leakLmin;
    if (q > 0 && (s.phase === 'insp' || isCpap)) b.vin += q * 1000 * dt;
    if (s.phase === 'exp') b.peep = s.paw;
  }

  // 5. Gas exchange (teaching approximation, sped up).
  const lastBreath = s.history[s.history.length - 1];
  if (lastBreath && lastBreath !== s.counted) {          // each closed breath adds its alveolar volume once
    s.counted = lastBreath;
    const rebreath = p.running && !p.disconnected && p.mounted === 'simple' && !p.maskVented ? (m.rebreathFrac || 0) : 0;
    s.vaSmooth += Math.max(0, lastBreath.vt - pt.deadSpace) * (1 - rebreath) / 1000 * PER_MIN / m.vaTau;
  }
  // Spontaneous breaths with the ventilator stopped still count (open to the room).
  if (!p.running) {
    if (s.prevQ <= 0 && q > 0) s.spontVin = 0;
    if (q > 0) s.spontVin = (s.spontVin || 0) + q * 1000 * dt;
    if (s.prevQ > 0 && q <= 0) s.vaSmooth += Math.max(0, (s.spontVin || 0) - pt.deadSpace) / 1000 * PER_MIN / m.vaTau;
  }
  s.prevQ = q;
  s.vaSmooth -= s.vaSmooth * dt / m.vaTau;
  const paco2Target = Math.min(150, 40 * s.vaNorm / Math.max(s.vaSmooth, 0.05));
  s.paco2 += (paco2Target - s.paco2) * dt / m.paco2Tau;

  s.recruitP += (pawPat - s.recruitP) * dt / m.recruitTau;
  const shunt = Math.min(0.6, (pt.shuntMin + (pt.shunt - pt.shuntMin) * Math.max(0, 1 - s.recruitP / pt.peepOpt)
    + m.secretionShunt * (p.secretions || 0)) * (p.sitUp ? m.sitUpShuntGain : 1));
  s.emaFlow += (Math.max(s.qVent, 0) * PER_MIN - s.emaFlow) * dt / 3;
  const o2 = p.o2Lmin || 0;
  s.fio2 = connected
    ? Math.min(1, 0.21 + 0.79 * o2 / Math.max(o2 + s.emaFlow, o2 + 1))
    : Math.min(0.6, 0.21 + 0.04 * o2);
  const pao2 = s.fio2 * 713 - s.paco2 / 0.8;
  const sa = (1 - shunt) * sev(pao2) + shunt * m.svO2;
  s.spo2 += (sa - s.spo2) * dt / m.spo2Tau;
  s.shunt = shunt;
}

// Values shown on the screen, from the last few closed breaths. null = no value yet.
export function monitor(s, pt, m) {
  const h = s.history.filter((b) => b.start > s.t - 30);
  const last = h[h.length - 1];
  const recent = h.slice(-4);
  const avg = (f) => (recent.length ? recent.reduce((a, b) => a + f(b), 0) / recent.length : null);
  const ttot = avg((b) => b.ttot);
  const rate = recent.length && s.t - (last.start + last.ttot) < 15 ? PER_MIN / ttot : (h.length ? 0 : null);
  const vt = avg((b) => b.vt);
  const spont = h.slice(-8);
  const spontPct = spont.length ? Math.round(100 * spont.filter((b) => b.patient).length / spont.length) : null;
  const ie = last ? `1:${Math.max(0.1, (last.ttot - last.ti) / Math.max(last.ti, 0.05)).toFixed(1)}` : null;
  const vtLast = last ? last.vt : 0;
  const breathing = last && s.t - (last.start + last.ttot) < 15;
  return {
    ppeak: last ? last.ppeak : null,
    peep: last ? last.peep : null,
    pmean: last ? last.pmean : null,
    vt,
    mv: vt != null && rate != null ? vt * rate / 1000 : null,
    rate,
    spontRate: rate != null && spontPct != null ? rate * spontPct / 100 : null,
    spontPct,
    ie,
    ti: last ? last.ti : null,
    leak: last ? last.leak : null,
    leakTotal: s.leakTotal ?? null,
    spo2: s.spo2 * 100,
    pulse: 80 + (s.spo2 < 0.9 ? 25 : 0) + (s.paco2 > 60 ? 10 : 0),
    fio2: s.fio2 * 100,
    etco2: breathing ? s.paco2 * (1 - m.etco2Gap * Math.min(1, pt.deadSpace / Math.max(vtLast, 1))) : 0,
    paco2: s.paco2,
    missedPct: s.efforts.length >= 5 ? Math.round(100 * s.efforts.filter((e) => !e).length / s.efforts.length) : 0
  };
}

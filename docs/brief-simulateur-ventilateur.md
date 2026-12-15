# Brief: home-ventilator training simulator (Vivo 50 type)

For Claude Code, working in this repository. Read README.md, CONTENT_GUIDE.md and REVIEW.md first, and follow the same conventions: clinical content in `content/`, French on screen, offline, no backend, everything written by Claude listed for clinical review.

## Goal

A new section, **Ventilateur**, that teaches **recovery nurses** (salle de réveil), the users of this ventilator (and ICU nurses; not the nurse anaesthetists, Joel Dec 2026), to set up and run a ventilator of the Breas Vivo 50 type in recovery in three uses:

1. **CPAP** (mask)
2. **VNI**: pressure support with a backup rate (mask, leak circuit)
3. **Ventilation invasive (IPPV)** through a tracheostomy: pressure-controlled assisted (PCV(A)) and volume-controlled assisted (VCV(A))

The learner should practise the real sequence of actions on the device (keys, menus, settings, alarm limits, starting and stopping), see how a virtual patient responds (waveforms and monitored values), and recognise and manage alarms.

## Legal and safety rules (non-negotiable)

- This is a **teaching simulator, not affiliated with Breas Medical**. Use no Breas logo, no trademark styling and no photo of the device. Name the section "Ventilateur (type Vivo 50)" and describe the panel as "inspiré du Vivo 50". Draw the device generically: same control logic, our own visual design.
- Banner on every screen: "Simulateur pédagogique – les réglages réels sont ceux de la prescription et du manuel du fabricant."
- The patient model is educational, not physiologically exact. Say so on the "À propos" screen.
- Every number Claude invents (defaults, scenario targets, patient values, scale mappings) goes into REVIEW.md via `npm run review` for Joel to check.

## What we know about the device (from the manufacturer's spec sheet and manuals)

Keep all of this in **one data file, `content/ventilateur/device.json`**, not in code, so it can be corrected from the manual without touching the engine.

**Modes** (spec sheet): PSV, PSV(TgV), PCV, PCV(TgV), PCV(A), PCV(A+TgV), VCV, VCV(A), CPAP, PCV-SIMV, VCV-SIMV, PCV-MPV, VCV-MPV.
**Version 1 simulates CPAP, PSV, PCV(A) and VCV(A).** List the others in the mode menu but greyed out ("non simulé dans cette version").

**Setting ranges** (spec sheet):
| Setting | Range |
|---|---|
| Inspiratory pressure | 4–50 cmH2O |
| PEEP | leak circuit: from 2 cmH2O; active exhalation valve circuit: Off or 2–30 cmH2O |
| CPAP | 4–20 cmH2O |
| Breath rate (PCV, VCV) / backup rate (PSV) | 4–40 /min |
| Inspiratory time / backup Ti | 0.3–5 s |
| Rise time | 1–9 (PSV, PCV); 50–90 % or Off (VCV) |
| Inspiratory trigger | 1–9 (PSV, PCV, VCV); Off possible in PCV and VCV |
| Expiratory trigger | 1–9 (PSV) |
| Min Ti / max Ti | Off or 0.3–3 s / 0.3–3 s or Off |
| Tidal volume / target volume | 100–2500 ml |
| Flow pattern (VCV) | square or decelerating |

**Monitored values** (spec sheet): Ppeak, PEEP, Pmean, leak, MV, Vt, total rate, spontaneous rate, % spontaneous, I:E, Ti, rise time, SpO2, pulse rate, FiO2, EtCO2. **Waveforms:** pressure, flow, volume.

**Alarms** (spec sheet): high/low pressure, high/low PEEP, high/low Vt, high/low MV, high/low rate, apnoea, disconnection, rebreathing, high/low SpO2, high/low EtCO2, high/low pulse, high/low FiO2, high InspCO2, low last power source.
Version 1 implements: high pressure, low pressure / disconnection, low Vt, low and high MV, high rate, apnoea, low SpO2, high leak (as an information message).

**Controls and behaviour** (operating manual and an NHS patient leaflet):
- **Up/Down** arrows select an item; **+ / −** change the value and enter/leave submenus.
- **Start/Stop**: press and hold until a progress bar crosses the screen (start and stop). Stopping also needs the side On/Off switch to confirm.
- **Audio pause** silences alarms for 60 s.
- Red and yellow alarm LEDs show priority; a separate indicator lights when the patient triggers a breath. Alarm text appears on the screen.
- **Clinical mode / Home mode**: Home mode locks settings and alarm limits. Holding + and − together until the bar fills returns to Clinical mode.
- Clinical menu sections include Mode (ventilation mode, device mode), Setup (treatment settings, 2 pages), Alarm (limits, 2 pages), Alarm/Event history, Monitor, Others. Most screens show a small field of 8 monitored values; the curve screens have a value panel on the right.

**Unknown or uncertain. Mark it `"verify": true` in device.json and list it in REVIEW.md:**
- exact page names, order and French wording of the menus on the real firmware
- exact button positions on the panel
- how rise-time steps 1–9 and trigger steps 1–9 map to milliseconds, flow (L/min) and % of peak flow
- French alarm texts
- default values per mode
Joel will check these against the operating manual (doc. 004970/005003) or a real device. If he attaches the manual PDF, use it and drop the flags it settles.

## Screens

Phone first, portrait, works with no network once installed.

1. **Ventilateur (index)**: Mode libre · Scénarios · Fiches.
2. **Device screen**: the panel (screen plus keys) takes the top part. The screen shows the tab/page row, 8 monitored values, and pressure/flow/volume curves scrolling in real time. LEDs: red alarm, yellow alarm, patient-trigger. Keys are tappable buttons with the real names. Keep the key-based navigation faithful, because the point is muscle memory. Add an optional "aide" overlay that names each key.
3. **Patient panel** (below or in a drawer): a simple drawing of the patient with interface (mask or trach), SpO2, rate and effort, plus colour cues ("tire", "confortable"). Interventions the nurse can make on the patient: reposition the mask, suction the trach, reconnect the circuit, add O2 (L/min into the circuit), sit the patient up.
4. **Fiches**: one short French card per setting (what it does, typical starting values, common mistakes) and per alarm (what it means, check the patient first, then the causes). The text lives in `content/ventilateur/fiches/*.json`.

## Patient model (`src/vent/lung.js`, pure functions, unit-tested)

Single-compartment model, 10 ms steps:

- Equation of motion: `Paw(t) = V(t)/C + R·Q(t) + PEEPtot − Pmus(t)`
- Parameters per patient: compliance C (ml/cmH2O), resistance R (cmH2O/L/s), spontaneous rate and effort amplitude (Pmus with a half-sine shape), dead space, weight.
- **Leak**:
  - leak circuit: an intentional exhalation-port leak rising with pressure (≈ k·√P), plus unintentional mask leak, set by scenario events and reduced by "reposition the mask"
  - active-valve circuit: no intentional leak; a cuff leak is optional
  - disconnection = near-total leak with pressure collapse
- **Ventilator logic**:
  - pressure target with a rise ramp
  - flow trigger (sensitivity 1–9 mapped from device.json)
  - expiratory cycling at a % of peak inspiratory flow (exp trigger 1–9) with max Ti
  - backup rate and Ti in PSV
  - time-cycled PCV(A)
  - VCV(A) delivering set Vt with square or decelerating flow; pressure is then the output
  - CPAP = constant pressure with patient effort
- **Asynchronies to show** (scenario-controlled): ineffective efforts (trigger too insensitive or high intrinsic PEEP), auto-triggering (trigger too sensitive or a leak), late cycling with a big leak.
- **Gas exchange (teaching approximation, clearly labelled)**:
  - Alveolar ventilation = (Vt − dead space) × rate. PaCO2 and EtCO2 drift towards a value inversely proportional to it, with a time constant of a few minutes, sped up in the simulator.
  - SpO2 rises with PEEP/CPAP (recruitment, up to the patient's limit), O2 flow and adequate ventilation, and falls with hypoventilation, disconnection and secretions.
- **Monitored values per breath** with the same names as the device; alarms evaluated against the limits set on the Alarm pages.

Unit tests (Vitest or plain node assert, no heavy dependency):
- In PCV with C = 50 ml/cmH2O, R = 10 cmH2O/L/s and ΔP = 15, Vt approaches 750 ml × (1 − e^(−Ti/τ)) with τ = R·C.
- In VCV, Ppeak − PEEP ≈ Vt/C + R·Q at end-inspiration.
- Disconnection raises the low-pressure/disconnection alarm within one breath.
- Audio pause lasts 60 s.

## Scenarios (`content/ventilateur/scenarios/*.json`)

**Dropped (Joel, 15 Dec 2026):** the section is a simulator to play with and learn the device (Mode libre), not scenarios. Kept below for the record.

Same philosophy as the existing simulations: the story and patient values are content, the engine is generic. Each scenario has:
- patient (label, weight, C, R, effort, dead space, baseline SpO2/PaCO2)
- interface and circuit
- starting device state (powered off, standby, or running with wrong settings)
- `tasks`: ordered goals checked automatically, such as "mode PSV sélectionné", "PEEP entre 4 et 6", "Vt entre 6 et 8 ml/kg pendant 5 cycles", "alarme Vt bas réglée", "SpO2 ≥ 92 %"
- timed or triggered `events` (mask leak at 60 s, secretions, disconnection, effort increase)
- a debrief listing what was done, in what order, the time to each goal, and the matching Fiche for each missed step

All scenarios take place **in recovery**, from the recovery nurse's point of view: who decides to start, what to watch, when and how to escalate (wording from site.json staffing and referral).

Starter set (all values to review):
1. **CPAP au réveil**: obese patient after surgery, desaturating. Choose CPAP, set the pressure, fit the mask, add O2, then titrate.
2. **VNI au réveil pour hypercapnie** (BPCO, or residual drowsiness after opioids): start PSV with backup, set IPAP/EPAP, rise and triggers. Ineffective efforts appear and get fixed by adjusting the trigger and PEEP. PaCO2 should fall.
3. **Fuite au masque et alarmes**: patient on VNI, leak grows, then a disconnection. Recognise each, check the patient first, fix, silence and reset.
4. **Trachéotomie en PCV(A)**: set up IPPV with an active-valve circuit. Low Vt from secretions, then suction. Teach the alarm logic.
5. **Trachéotomie en VCV(A)**: high-pressure alarm from a kinked or blocked trach. Systematic approach (patient, tube, circuit, device).
6. **Démarrage et arrêt**: power on, pre-use test, choose a profile, start, switch to Home mode for discharge, stop correctly.

Plus **Mode libre**: choose a patient preset (normal, obese, BPCO, neuromuscular, child) and try anything.

## Integration

- After Phase 0: add `{ "id": "ventilateur", "visible": true }` to the site's sections.json and a view in `src/views/`, following the existing pattern. Put it first on the home screen for the **recovery nurse** role, and link it from the Recovery section. Offer it only in editions whose site.json lists this ventilator.
- Extend `scripts/check-content.mjs`: scenario task fields exist, settings stay inside device.json ranges, and every mode named is simulated.
- Extend `scripts/review.mjs` so REVIEW.md lists device.json fields with `verify` plus all scenario numbers.
- New strings in `src/i18n/fr.json`. Keep content files in French, with stable ids so Malagasy can be added later.
- Keep the bundle small, with no chart library (draw curves on a canvas). It must run smoothly on a cheap Android phone.
- Add a CHANGELOG entry ("Quoi de neuf: simulateur de ventilateur…").

## Order of work

1. device.json, the lung model and its unit tests.
2. The device screen in Mode libre (keys, menus, settings, start/stop, curves, monitored values).
3. Alarms and audio pause; patient panel and interventions.
4. The scenario engine and scenarios 1 and 4.
5. Scenarios 2, 3, 5 and 6; the Fiches.
6. Check on a phone (offline after first load), run `npm run check` and `npm run review`, then commit.

Stop after step 2 and show Joel before going further. Ask before changing anything in the existing simulations.

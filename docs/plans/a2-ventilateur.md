# A2 – Ventilateur (type Vivo 50): plan and progress

Full spec: `docs/brief-simulateur-ventilateur.md`. Offered only in editions whose `site.json` lists `"vivo50"`
(Mandritsara). **Audience: the recovery / ICU nurses** (Joel, Dec 2026: at Mandritsara the Vivo 50 is theirs, not the
nurse anaesthetists'; the brief's "also nurse anaesthetists" no longer applies). First on the home screen for the
"réveil / réanimation" role, last for the nurse anaesthetist role (roles only reorder, never hide).

**Files**
- `content/core/ventilateur/device.json`: modes, ranges (spec sheet), defaults per mode, 1–9 step mappings, alarms,
  menu pages, model constants. Everything not from the spec sheet is marked `"verify": true` and listed in REVIEW.md.
- `content/core/ventilateur/patients.json`: 5 presets for Mode libre (normal, obese, BPCO, neuromuscular, child).
- `src/vent/lung.js`: single-compartment lung + ventilator (pure, 10 ms steps); `alarms.js`; `settings.js`.
- `src/vent/lung.test.js`: the brief's 4 tests (PCV Vt vs τ, VCV Ppeak, disconnection alarm within one breath,
  60 s audio pause). `npm test`; also run by `npm run check`.
- `src/views/vent.js`: index, patient choice, device screen. Routes `#/ventilateur`, `#/ventilateur/libre/<patient>`.

**Progress (brief's order of work)**
1. ✓ device.json, lung model, unit tests.
2. ✓ Device screen in Mode libre (rebuilt to the manual's layout, see below): I/O side switch, boot, hold Start/Stop with progress bar, stop confirmed by the side
   switch, pages Moniteur / Mode / Réglages / Alarmes / Historique, ▲▼ to select, − + to change a value or a page,
   all 13 modes listed (9 shown as "non simulé"), circuit change only in standby, Home mode lock and hold − + to
   unlock, live pressure / flow / volume curves, 8-value field, alarm bar and LEDs, 60 s audio pause, beeps, "Aide"
   overlay naming each key. Minimal patient strip (SpO2, comfort, O2 L/min, disconnect) until step 3.
   Reviewed by Joel and merged (PR #3).
3. ✓ Patient panel: side-view drawing (mask or trach, chest rising with the volume, sitting up, circuit hanging open
   when disconnected, secretions and mask leak shown), separate patient monitor (SpO2, pulse), own rate and effort,
   "fatigué / confortable" cue; actions: O2 L/min, reposition the mask, suction the trach, sit up / lie down,
   disconnect / reconnect. Model: secretions and a blocked tube raise R (and secretions the shunt), sitting up raises
   C and lowers the shunt; one more unit test. In Mode libre nothing causes secretions or a mask leak yet: the
   scenario events (step 4) will.
4. ✗ Scenarios dropped (Joel, 15 Dec 2026): the Vivo 50 section is a simulator to learn the device by playing with it,
   not a set of scenarios. The scenario engine, six scenarios and debrief were built (PR #5) and removed again.
5. ✓ Fiches (`fiches.json`): 27 short French cards, one per action, alarm and setting, linked from the index and the
   device page. check-content checks them; review lists their text.
6. ✓ Phone width (390 px) and offline cache checked on the built site.

**Model change (kept):** CO2 production now follows the weight (alveolar ventilation `vaPerKg` × weight
gives a PaCO2 of 40) and each patient's effort is solved so that breathing alone gives their preset PaCO2. Before,
weak breathers produced almost no CO2 and any support drove their PaCO2 below 10. The model also counts missed
efforts (monitor().missedPct): too much pressure with late cycling (expiratory trigger 8) lowers the drive and traps
air, the classic COPD asynchrony, visible on the curves and as a total rate below the patient's own.

**Model notes** (all teaching approximations, REVIEW.md)
- A patient breathing alone keeps their preset PaCO2; their drive falls when the ventilator lowers the PaCO2.
- A mask leak grows with pressure faster than the ventilator's estimate, so big leaks cause late cycling and missed
  triggers; a sudden leak can auto-trigger.
- SpO2 from a shunt that pressure (mean airway pressure vs `peepOpt`) recruits; O2 helps hypoventilation more than shunt.

**From the operating manual** (ManualsLib 1929232, read Dec 2026; page numbers in device.json "source")
- Trigger 1 = most sensitive; rise 1 = fastest; expiratory trigger n = cycle when the flow has fallen n × 10 % from its
  peak (1 = earliest); VCV rise = % of Ti over which the volume is delivered (Off = 100 %).
- Screen: title (ventilation · breath mode · device mode), pressure and volume bargraphs with alarm limits, alarm
  line (">>" when several), screen title with page number and time, 8-value monitoring field, navigation field with
  5 buttons (Mode, Setup, Alarm, Monitor, Others). Volumes are Vte/MVe with a leak circuit, Vti/MVi with a valve.
- Start: side On/Off, then hold Start/Stop until the bar fills. Stop: hold Start/Stop, then side On/Off within 10 s.
  Home mode: Device mode → Home, confirm "Yes"; back: hold − and +. Circuit type under Others, only in standby.
- Alarms: high pressure after 3 breaths (breath ended at the limit); low pressure when not reached for 15 s (the
  brief said "within one breath": the manual wins); high/low PEEP; low Vt (high priority), high Vt, high MV after 15 s.
- HVMM's units have no SpO2, FiO2 or CO2 accessory: SpO2 is on a separate patient monitor in the simulator.

**From a photo of a running unit** (DOTmed used-equipment listing 4897622, image found by web image search; not
copied into the repo): title line = breath mode on the left, "page(of) | time" on the right; pressure bargraph
0–60 cmH2O with ticks every 10, volume 0–3000 ml every 1000, current value to the right, red limit marks; alarm in a
red box ending in "»"; Monitor page in four columns (Ppeak, PEEP, Pmean, Leakage / MV, Vt, FiO2, % in TgV / Total
rate, Spont rate, % Spont, SpO2, Pulse rate / I:E, Insp time, Rise time, EtCO2, InspCO2) with unmeasured values greyed
and empty (Leakage greyed on a valve circuit), "Press Monitor for Curves"; ▲ − + ▼ as a cross beside the screen,
five round buttons under it, Start/Stop below. Standby screen reads "VENTILATOR STANDBY".

**From HVMM's own units** (Joel's photos, Dec 2026, kept private in sources/photos/): English firmware. Vivo 50:
LEDs down the left (Ti, mains, DC, batteries, alarm, audio paused); screen in two halves: left = mode title (VCV(A)),
pressure and volume bargraphs, "Monitoring" box with battery and circuit icons and 4 values (Total Rate, % Spont,
MVi, I:E); right = the section page with the time. Mode page: rows of choices, the current one boxed: Ventilation
Mode [Pressure | Volume | CPAP], Breath Mode [Support | MPV | Assist/Control | SIMV], Device Mode [Clinical | Home],
Reset to Basic Settings. Vivo 65 (also at HVMM): same layout plus Patient Mode [Adult | Paediatric], title
"PCV(A)-Adult", ◀ ▶ instead of − +, VENTILATOR STANDBY in the bargraph area.

**Language (Joel):** the display shows the device's English words, because the nurses must recognise them to make
changes; everything around it (hints under the screen, help, patient panel, Fiches) is French. Each Fiche gives the
English words to look for ("À l'écran"). English words not seen on a photo are listed in REVIEW.md to check.

**Circuits and masks (HVMM ITU ventilation protocol, 5/12/23, p.5 and p.15):** HVMM has a leakage valve circuit (CPAP)
and an active exhalation valve circuit (intubated patients); both take a NON-vented mask. A simple single-limb circuit
with no valve needs a vented mask. Simulated: the patient panel's "Circuit monté" (leak / valve / simple) and "Masque"
(vented or not); a simple circuit with a non-vented mask → CO2 rebreathed (model.rebreathFrac) and the Rebreathing
alarm (to verify); a vented mask on the hospital's circuits is an extra leak; the Pre-use Test (simplified) says
whether the fitted circuit matches "Patient Circuit". The protocol's set-up sections are transcribed in
content/sites/mandritsara/ventilateur/protocole.json (English original + French translation to check).

**Still open**
- Not found in the manual pages read: low MV, high rate, apnoea, high leak alarms; L/min per trigger step; ms per rise
  step; default settings; audio pause duration (60 s from the NHS leaflet); French wording on the firmware.
- How sub-pages are reached (the simulator: press the section's button again).

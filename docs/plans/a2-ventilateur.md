# A2 – Ventilateur (type Vivo 50): plan and progress

Full spec: `docs/brief-simulateur-ventilateur.md`. Offered only in editions whose `site.json` lists `"vivo50"`
(Mandritsara). First on the home screen for the recovery nurse role.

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
2. ✓ Device screen in Mode libre: I/O side switch, boot, hold Start/Stop with progress bar, stop confirmed by the side
   switch, pages Moniteur / Mode / Réglages / Alarmes / Historique, ▲▼ to select, − + to change a value or a page,
   all 13 modes listed (9 shown as "non simulé"), circuit change only in standby, Home mode lock and hold − + to
   unlock, live pressure / flow / volume curves, 8-value field, alarm bar and LEDs, 60 s audio pause, beeps, "Aide"
   overlay naming each key. Minimal patient strip (SpO2, comfort, O2 L/min, disconnect) until step 3.
   **Stopped here for Joel.**
3. Alarms polish and the full patient panel (drawing, mask reposition, suction, sit up).
4. Scenario engine; scenarios 1 (CPAP au réveil) and 4 (trachéotomie PCV(A)).
5. Scenarios 2, 3, 5, 6; the Fiches.
6. Phone check offline, review, CHANGELOG.

**Model notes** (all teaching approximations, REVIEW.md)
- A patient breathing alone keeps their preset PaCO2; their drive falls when the ventilator lowers the PaCO2.
- A mask leak grows with pressure faster than the ventilator's estimate, so big leaks cause late cycling and missed
  triggers; a sudden leak can auto-trigger.
- SpO2 from a shunt that pressure (mean airway pressure vs `peepOpt`) recruits; O2 helps hypoventilation more than shunt.

**Questions for Joel**
- Real menu page names and order, and the French alarm texts on your firmware.
- Is trigger step 1 the most sensitive? Rise 1 the fastest? Exp trigger 1 = late or early cycling?
- Does your unit have the SpO2 accessory (SpO2 on the ventilator screen)? FiO2 and EtCO2 accessories? The simulator
  shows SpO2 and FiO2 for now.

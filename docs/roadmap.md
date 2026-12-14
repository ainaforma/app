# Aina – product roadmap (for Claude Code)

Save as `docs/roadmap.md`. It builds on Phase 0 (`docs/brief-infrastructure-ainaforma.md`): editions per site, `site.json`, the core + site content layers, the `requires` mechanism, and the chooser page. **Do not start any module here until Phase 0 is merged.**

## Who it is for

Nurse anaesthetists and recovery nurses in Madagascar. Many work **without an anaesthetist on site**, in hospitals with very different equipment, drugs, oxygen supply and referral distances. Context is everything: the same core content must adapt to what each hospital actually has.

## Rules for every module

1. **Offline after first load.** No network at run time: no CDN, web fonts, external images or analytics. Anything that sends data (WhatsApp, export) prepares it offline and sends when there is signal.
2. **No backend, no login, no patient identifiers.** Everything stays on the phone unless the user chooses to export.
3. **Cheap Android first.** Small bundle, no heavy libraries, canvas or SVG for graphics, readable in sunlight, large tap targets, works at 360 px wide.
4. **French on screen**, with all text in content or i18n files and stable ids, ready for Malagasy later.
5. **Clinical content is data, not code.** It lives in `content/core/…` or `content/sites/<id>/…`, is validated by a JSON Schema and `npm run check`, and every number or sentence Claude writes goes into REVIEW.md via `npm run review`. **Never invent a drug dose, threshold or clinical step without marking it for review.** Calculators only use numbers from reviewed content files.
6. **Adapt to the site.** Use `site.json` (equipment, drugs and ampoule strengths, staffing, referral) and `requires` tags. Where `staffing.anaesthetistOnSite` is false, phrases like "appeler l'anesthésiste" are replaced by the site's escalation ("préparer le transfert vers {referral}").
7. **Every module can be switched on or off per site** in `sections.json`, and appears on the home screen in the order set by the user's role.
8. **Print where useful.** Anything a nurse might pin on a wall (algorithms, checklists, children's dose card) has an A4 print view and goes into the site's PDF.
9. **One module per branch and pull request.** Each module starts with a short plan for Joel (files, content schema, open questions) and stops for review after the first working screen.

## Modules

Priority: **P1** next, **P2** after, **P3** later.

### A. Practise

**A1. Crisis simulations (exists).** Keep the current engine. Add support for `requires` (Phase 0 mechanism) and for the escalation wording above. New scenarios are content only.

**A2. Device simulators – P1 for the ventilator, P2 for the others.** A generic "device" engine: a panel with keys and screen, a device state machine, a simple patient model, alarms, and scenarios with automatic tasks and a debrief. Devices are offered per site from `site.json.equipment`.
- **Vivo 50–type ventilator** (NIV, CPAP, IPPV): full spec in `docs/brief-simulateur-ventilateur.md`. **Its main users are recovery nurses**, who run it in the salle de réveil. Show it first for the recovery role, link it from the Recovery section (C1), and set its scenarios in recovery.
- **Oxygen concentrator**: flow setting, purity alarm, power cut, switching to a cylinder, a cylinder-duration calculator.
- **Patient monitor alarms**: recognising artefact versus real (probe off, bad cuff, ECG leads), setting limits.
- **Draw-over vaporiser and circuit** where the site uses one.
- **Defibrillator / AED** basics, if listed in the equipment.
No brand logos or trademark styling: "type Vivo 50", "concentrateur d'oxygène", and so on.

**A3. Trainer mode – P2.** A local trainer runs a low-fidelity simulation with one phone as the patient monitor: big full-screen vital signs and traces, with values changed from a hidden control drawer on the same phone (long-press to open) or from a pre-scripted timeline taken from a scenario. Includes a debrief checklist. No network sync between phones in this version.

### B. Do the job

**B1. Drug and dilution calculator – P1.**
- Input: weight (and age band for children). Output: dose in mg **and in ml of the site's own ampoule or dilution**, with the preparation steps ("1 ampoule de 1 mg dans 10 ml → 0,1 mg/ml").
- Data: `content/core/drugs/*.json` (indications, mg/kg ranges, max doses, rounding rules, warnings) plus `site.json.drugs` (what is stocked, ampoule strengths, local dilutions). A drug not in the site's list is not shown.
- Infusions: ml/h from dose/kg/min and concentration.
- Every dose rule shows its source and review status. Missing or unreviewed data means the drug is hidden in production builds.

**B2. Children's card – P1.** One screen per weight band (or entered weight): tube size and depth, airway sizes, emergency drugs (from B1 data), fluids (maintenance and bolus), defibrillation energy, normal vital signs. Printable as an A4 card per band.

**B3. Interactive checklists – P1.** A checklist engine (sections, items, yes/no/n.a., required items, timestamp, print). Content: WHO surgical safety checklist (local adaptation), anaesthesia machine and equipment check, pre-op check, recovery discharge criteria (score-based, e.g. an Aldrete-type score with review), transfer checklist. Nothing is stored beyond the current session unless the user saves it, and nothing identifies a patient.

**B4. Pre-op decision aid – P2.** Guided questions: fasting, airway risk, ASA-type status, children, obstetric, anaemia, and so on. Output: **go / delay / refer**, with reasons and what to prepare. Wording adapts to staffing and referral time. Clearly labelled as decision support, with every rule in reviewed content.

**B5. Local protocols and posters – P2.** The site's own protocols (non-emergency) as cards, plus a PDF builder for posters, extending the existing `npm run pdf`.

### C. Recovery (salle de réveil)

**C1. Recovery section – P1 (content) and P2 (simulations).** Cards in the same format as the algorithms: airway obstruction, desaturation, hypoventilation and residual block, hypotension, bleeding, pain, PONV, hypothermia, agitation or delirium, delayed waking, children in recovery, discharge criteria. Each ends with **what to do now** and **if it isn't working** (escalation per site). Recovery scenarios reuse the simulation engine. The recovery home screen also gives direct access to the ventilator simulator (A2) and to the ventilator cards (settings and alarms).

### D. Learn and progress

**D1. Learning paths – P2.** Short lessons (text plus simple diagrams, no video by default), grouped into paths per role: nurse anaesthetist, recovery nurse, new starter. Each lesson links to related algorithms, simulations and calculators. Progress is kept on the phone.

**D2. Quiz with spaced repetition – P2.** Multiple-choice questions in content files, each linked to a lesson or algorithm step, with Leitner-style review scheduling stored locally. Questions about doses use B1 data, so they can't contradict the calculator.

**D3. Skills logbook – P2.** A list of skills per role (spinal, intubation, paediatric induction, NIV set-up…) with levels (observed, supervised, independent). A local senior "signs off" by entering their name, with the date. Export as a PDF or text summary to share. No patient data.

**D4. Glossary – P3.** French – Malagasy – English for clinical and device terms, searchable offline.

### E. Stay connected

**E1. Remote-advice helper – P1.** A structured case summary (SBAR-style: situation, background, assessment, request) with fields for vital signs, drugs given and equipment available, pre-filled from the site profile. It builds a short, clear text and opens WhatsApp (`https://wa.me/?text=…`) or the share sheet. It can be prepared offline. It warns the user not to include names or identifying details.

**E2. Anonymous case log and incident reporting – P3.** A minimal record per anaesthetic (type, age band, ASA, urgency, technique, complications) and a separate critical-incident form. Stored locally. A monthly **aggregate export** (counts only) as text or a QR code for the local lead. No identifiers, no free-text patient details. **Before building: Joel must confirm the data items, local approval and data-protection requirements.**

### F. Site set-up

**F1. Site profile intake – P1.** A guided form, inside the general edition or as a standalone page, that a hospital lead fills in: hospital and place, staffing and referral, theatres and recovery beds, oxygen source, monitors, machines and ventilators, drugs and ampoule strengths, blood availability, languages, local lead and sign-off. It produces a valid `site.json` the lead can send to Joel (copy, download, or WhatsApp). Joel then adds it to `content/sites/<id>/` through a pull request. Validate against the site.json schema.

**F2. Malagasy – P2.** `mg.json` for the interface, then Malagasy explanations alongside the French clinical terms, keyed by stable ids. Missing translations fall back to French, and the check lists them.

### G. Patients – P3

Pre-operative fasting instructions and simple anaesthesia explanations in Malagasy (text, optional small audio files), printable for families.

## Suggested order

1. Phase 0 (infrastructure): in progress.
2. **F1** site profile intake: fill in Mandritsara properly.
3. **A2** Vivo 50 simulator (own brief).
4. **B1** drug calculator, then **B2** children's card.
5. **B3** checklists and **C1** recovery cards.
6. **E1** remote-advice helper.
7. P2 modules (trainer mode, pre-op aid, learning paths, quiz, logbook, Malagasy).
8. P3 modules.

For each module: plan → schema and content files → first working screen (stop for Joel) → the rest → `npm run check` and `npm run review` → CHANGELOG entry → pull request.

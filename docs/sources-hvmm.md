# HVMM documents → Aina modules

The Mandritsara department's own documents (perioperative checklists, protocols, inventories). They are kept
privately in `sources/hvmm-docs/` (not in the repository). Each module that uses one transcribes it into
`content/sites/mandritsara/`, word for word apart from listed spelling fixes, as was done for the algorithms. So for
Mandritsara, Claude writes no dose or threshold: it comes from these sheets, and the sheet is named as the source.

| Document (date) | What it gives | Module |
|---|---|---|
| Anaesthetic equipment inventory (Dec 2022) | equipment, sizes, monitors, capnography, ventilators in HDU | `site.json` (done), A2, B2 |
| Prix pour un cas… (Oct 2022) | exact ampoule strengths and volumes of the stocked drugs | `site.json` drugs (done), B1 |
| norad_adr_dopamine (PSE and sérum) | dilutions and ml/h tables, 30–100 kg | B1 infusions (done: `medicaments/perfusions.json`) |
| fentanylHVMMlaunch (Dec 2023) | fentanyl indications, doses, monitoring, naloxone | B1 (done: `medicaments/fentanyl.json`), C1 |
| paeds cheat sheet – Anesthésie pédiatrique HVMM (Aug 2023) | per-kg doses, tube and airway sizes, ventilation, fluids, 2.5–40 kg | **B2 children's card** (done: `enfant/carte.json`), B1 |
| checklistanesthesie (Apr 2022), liste de contrôle table, Set up and test (Glostavent) | daily machine and equipment check, monthly sign-off | B3 (done: `checklists/checklists.json`) |
| Check list theatre: briefing (CRPE), sécurité du patient (PPPP), passation post-op (PACS) | team briefing, safety checklist, handover | B3 (done) |
| checklist intubation difficile attendue | expected difficult intubation checklist (only the headings in the file) | B3 (done) |
| Chariots d'urgence – listes de contenu (Aug 2024) | contents of 5 trolleys (urgence, néonatale, maternelle, intubation difficile adulte and pédiatrique), plans A–D labels | B3 trolley checks (done), intubation difficile cards |
| Cricothyroïdotomie = Bistouri→Bougie→Sonde | plan D equipment | intubation difficile |
| Score VITAL adult (Jan 2022) and pédiatrique (Apr 2022) | recovery discharge score, ≥ 9 to transfer | **C1 discharge criteria** (done: paediatric only, `reveil/reveil.json`), B3 |
| FORMULAIRE d'admission soins intensifs (Oct 2022) | reasons for HDU admission, planned treatment | C1 escalation (done: headings only) |
| CODES TRANSFUSION (Sept 2022) | urgency codes rouge / jaune / vert, lab codes 0–3 | `site.json` blood (done), hémorragie cards |
| preop anaes chart (Oct 2022) | pre-op assessment items, fasting times, ASA, Mallampati | B4 pre-op aid (done: `preop/preop.json`) |
| Awake fibreoptic intubation | topical lidocaine technique and maximum | D1 lesson (done: `apprendre/lecons.json`) |
| Transfusion competency assessment, Dossier de compétences (Jan 2024) | competency questions and sign-off grid | D2 quiz (done: `apprendre/quiz.json`), D3 logbook (not built: blank grid only) |
| Tatitra (audit), consent form malagasy | post-op recall audit, consent in Malagasy | E2, G |
| PAACS and HDU tutorials (pptx) | teaching slides | D1 (done: airway emergencies, inotropes, recovery, fluids/renal in `apprendre/lecons.json`) |
| Endoscope reprocessing, autoclave, distiller manuals | not anaesthesia | none |

The ICU ventilation protocol (5/12/23, `sources/hvmm-icu/`) also gives the intubation drugs (p.3) and the sedation options (p.11): transcribed with a French translation in `medicaments/reanimation.json` (B1).

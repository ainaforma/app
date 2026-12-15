# Changelog

The newest entry appears in the app: version, date, and the "Quoi de neuf" bullets (in French, for the nurses).
Add a new entry at the top for every release. "Notes" is for us only.

## 0.14.0 – 2026-12-15
### Quoi de neuf
- Apprendre : quatre nouvelles fiches tirées des formations de l'hôpital. Urgences et gestion des voies aériennes (avril 2024), Inotropes et vasopresseurs (HDU), Salle de réveil (douleur, nausées, température), Liquides, rein et potassium (HDU).
- Quiz de révision « Urgences des voies aériennes » : vrai ou faux, et réponses à montrer.
### Notes
- From the HVMM slide decks; English slides (PAACS II) translated with the original kept. REVIEW.md: slide typos to confirm (diurèse "mg/kg/hr", "Calcium glucose"), and the HDU emergency-bolus slide left out (ephedrine 1 mg/10 ml vs 30 mg/10 ml in the ICU protocol).

## 0.13.0 – 2026-12-15
### Quoi de neuf
- Nouveau : Apprendre. Les fiches de l'hôpital « Intubation éveillée » (avec la dose maximale de lidocaïne selon le poids) et « La meilleure position pour l'intubation » (adulte, enfant, bébé).
- Quiz : l'évaluation de compétence en transfusion sanguine (22 questions), avec correction. Le meilleur score est gardé sur le téléphone.
### Notes
- D1/D2 from the HVMM training and competency files; answers are the ones highlighted in the answer document. D3 logbook not built (no skills list in the sources).

## 0.12.0 – 2026-12-15
### Quoi de neuf
- Nouveau : Consultation préanesthésique. Les rubriques de la fiche de l'hôpital (antécédents, examen, labo, intubation, ASA, jeûne, plan), pour ne rien oublier pendant la visite.
### Notes
- B4 from the HVMM pre-op chart (V3 10/22), headings only, no patient fields.

## 0.11.0 – 2026-12-15
### Quoi de neuf
- Nouveau : Salle de réveil. Le score VITAL pédiatrique (<12 ans) à coter sur le téléphone, avec la règle de sortie de l'hôpital, et les rubriques du formulaire d'admission en soins intensifs.
- Protocole de ventilation : sevrage, critères d'extubation et extubation (pages 13–14), en français avec le texte anglais.
### Notes
- C1 from the HVMM VITAL sheets and HDU admission form. Both VITAL files are the paediatric score: the adult VITAL is missing (REVIEW.md).

## 0.10.0 – 2026-12-15
### Quoi de neuf
- Nouveau : Check-lists. Celles du bloc (au quotidien, briefing CREP, sécurité du patient PPPP, passation PACS, intubation difficile attendue, contrôle de la salle) et les listes de contenu des chariots d'urgence (urgence, néonatale, maternelle, intubation difficile adulte et pédiatrique, plan D). À cocher sur le téléphone ou à imprimer.
### Notes
- B3 transcribed from the HVMM files; REVIEW.md lists the spelling fixes and what was left out (plans A–D labels, board signs, the Glostavent manual).

## 0.9.0 – 2026-12-15
### Quoi de neuf
- Nouveau : Carte enfant. La feuille « Anesthésie pédiatrique (HVMM) » par poids (2,5 à 40 kg) : doses, voie aérienne, ventilateur, liquides. Une carte à imprimer par poids.
### Notes
- B2 transcribed from the Aug 23 xlsx, nothing calculated. REVIEW.md lists 9 cells that differ from dose/kg × weight (propofol 35 kg, ampicilline 2,5 and 30 kg, ceftriaxone and métronidazole caps) and the empty ET depth row.

## 0.8.0 – 2026-12-15
### Quoi de neuf
- Nouveau : Calculs – médicaments. Entrez le poids du patient : débits en ml/h de noradrénaline, adrénaline et dopamine (pousse-seringue ou perfuseur), d'après les tableaux de l'hôpital, avec le tableau complet.
- Sédation et médicaments de l'intubation en réanimation (protocole du 5/12/23), et le protocole fentanyl au bloc (adultes) avec les doses en microgrammes et en ml.
### Notes
- B1 for Mandritsara only, from the HVMM sheets transcribed word for word (content/sites/mandritsara/medicaments/). The app only multiplies by the weight; every table cell is checked against the sheet's formula. REVIEW.md lists the ICU translation, the 19 perfuser colours that don't match the 24-h volume, and the question whether the fentanyl trial protocol is still in force.

## 0.7.0 – 2026-12-15
### Quoi de neuf
- Ventilateur : choix de l'appareil, type Vivo 50 ou type Vivo 65 (rangée Patient Mode, flèches ◀ ▶, changements validés par « Next »).
- Protocole de ventilation en réanimation de l'hôpital (5/12/23) : la préparation du Vivo 50, en français avec le texte anglais d'origine.
- Panneau patient : circuit monté (à valve de fuite, à valve expiratoire, simple sans valve) et masque ventilé ou non. Sans sortie pour l'air expiré, le CO2 monte et l'alarme « Rebreathing » sonne. Le test avant utilisation dit si le circuit monté correspond au réglage.
- Fiches : type de circuit complété selon le protocole, nouvelles fiches « Masque ventilé ou non ventilé » et « Réinhalation ».
### Notes
- Vivo 65 from Joel's photos; Cancel/Next flow, ◀▶ unlock and the Rebreathing alarm (name, delay, leak threshold) are marked to check on a unit in REVIEW.md. Setting labels now "Insp. Pressure", "Exp. Trigger"… as photographed. Decimal points on the display.

## 0.6.0 – 2026-12-15
### Quoi de neuf
- Ventilateur : l'écran ressemble maintenant à celui des Vivo 50 de l'hôpital, en anglais comme sur l'appareil (Mode, Setup, Alarm, Monitor, Others). Les conseils restent en français sous l'écran, et chaque fiche indique les mots anglais à chercher.
### Notes
- From Joel's photos of HVMM's units: two-half screen, Mode page as rows of choices (Pressure/Volume/CPAP × Support/MPV/Assist/Control/SIMV), 4-value Monitoring box, Ti/mains/alarm/audio-pause LEDs, round section buttons. English words in device.json ("label", "screen"; French kept as "fr"); REVIEW.md lists them.

## 0.5.0 – 2026-12-15
### Quoi de neuf
- Ventilateur : 27 fiches courtes, une par réglage, par alarme et par geste, pour apprendre à se servir de l'appareil.
- Ventilateur : boutons pour provoquer un problème (fuite au masque, sécrétions, canule bouchée) et s'entraîner à reconnaître l'alarme et à corriger.
### Notes
- Roadmap A2: Fiches in content/core/ventilateur/fiches.json, in REVIEW.md. Scenarios dropped: the section is a free simulator (Mode libre).
- Model: CO2 production from the weight, patient effort solved from the preset PaCO2; missed efforts counted. Volume bar empty in standby.
- Problem sizes in device.json model (problemLeakK, problemSecretions, problemBlock), in REVIEW.md.
- Mandritsara site.json: Vivo 65 added to the ventilators (catalogue entry vivo65); no simulator for it yet.

## 0.4.1 – 2026-12-14
### Quoi de neuf
- Ventilateur : le patient est dessiné sous l'appareil (masque ou canule), avec un moniteur séparé pour la SpO2, et les gestes de l'infirmier : oxygène, repositionner le masque, aspirer la canule, asseoir le patient, rebrancher le circuit.
### Notes
- Roadmap A2 step 3. Model: secretions and a blocked tube raise R (secretions also the shunt); sitting up raises C and lowers the shunt. Constants in device.json, listed in REVIEW.md.

## 0.4.0 – 2026-12-14
### Quoi de neuf
- Ventilateur (type Vivo 50), mode libre : allumer, régler (CPAP, VNI, PCV(A), VCV(A)), démarrer et arrêter comme sur l'appareil, avec courbes et alarmes, sur un patient virtuel.
### Notes
- Roadmap A2, steps 1–2 of docs/brief-simulateur-ventilateur.md (plan: docs/plans/a2-ventilateur.md). Only in editions whose site.json lists vivo50.
- device.json and patients.json in content/core/ventilateur/, values to check in REVIEW.md (npm run review lists them).
- src/vent/: lung model, alarms, settings; unit tests run by npm run check.
- Screen, controls, step directions and alarm conditions follow the operating manual; no SpO2/FiO2 on the ventilator (separate patient monitor).

## 0.3.0 – 2026-12-14
### Quoi de neuf
- Profil de l'hôpital : le responsable du service décrit son hôpital (personnel, oxygène, matériel, médicaments) et l'envoie par WhatsApp, pour une édition adaptée. Dans « À propos ».
### Notes
- Roadmap module F1. Route #/profil in every edition; linked from the general edition's home, the chooser and À propos.
- site.schema.json: optional facilities, oxygen, power, blood, lead, notes; more staffing and equipment fields; drugs as id → { presentations }.
- content/core/catalogue.json: drug names, ventilators and anaesthesia machines offered by the form (names only, REVIEW.md 2d). npm run check rejects ids not in it.
- validate.mjs: additionalProperties may be a schema.
- docs/roadmap.md and docs/brief-simulateur-ventilateur.md added.
- Mandritsara site.json filled in from the department's documents (sources kept private in sources/hvmm-docs/, mapped to modules in docs/sources-hvmm.md). Catalogue: noradrénaline, dopamine, lidocaïne adrénalinée, chlorpromazine, nifédipine, antibiotics.

## 0.2.0 – 2026-12-13
### Quoi de neuf
- Nouvelle adresse : ainaforma.org/mandritsara. Même contenu.
### Notes
- The app is now Aina, at ainaforma.org, from the repository ainaforma/app (formerly mandritsara/anesthesie).
- Editions: content/core plus content/sites/<id>, merged at build time (scripts/edition.mjs); site.json profile per hospital; optional "requires" filtering by equipment (no content tagged yet).
- One build per edition into dist/<id>/ with its own manifest, service worker scope and storage prefix aina:<id>: (progress saved at the old address does not carry over: it belongs to the old address).
- Mandritsara and General editions; chooser page at the root (no service worker); dist/CNAME ainaforma.org.
- npm run check: JSON Schemas (content/schema/) and every rule, per edition after merging and filtering.
- Role question on first launch (only reorders the home sections), À propos screen, hidden section placeholders.
- Home title "Aina" plus the tagline "Formation en anesthésie et salle de réveil"; hospital names now come from site.json.
- PDF per edition: public/algorithmes-<id>.pdf; npm run pdf takes SITE.
- moved/: redirect page and self-unregistering service worker for the old address (not published).

## 0.1.0 – 2026-12-12
### Quoi de neuf
- Première version : 6 simulations (une par algorithme) et fiches des 6 algorithmes du service.
- Fonctionne hors ligne après la première visite.
- PDF des 6 algorithmes (orthographe corrigée) à télécharger depuis « Algorithmes ».
### Notes
- App shell (home, Simulations, Algorithmes), update banner, offline service worker.
- All 6 algorithms transcribed from the Oct 2022 PDF (spelling fixes only, listed in REVIEW.md).
- Scenarios: hypoxie-01, hypotension-01, rachianesthesie-totale-01, laryngospasme-pediatrie-01 (child, 16 kg: per-kg doses), hemorragie-grave-01, intubation-difficile-01.
- Engine: several questions per block, an answer can quote a block's red box (callout), per-scenario monitor alarm limits (used for the child).
- Deploy: GitHub Actions builds (content check included) and publishes to GitHub Pages on every push to main.
- Redesign: poster chevrons for cards/feedback/debrief, monitor with moving ECG/pleth/CO2 traces, alarm line, optional SpO2 beep; home is an index instead of tiles.
- Corrected PDF: #/imprimer lays out each algorithm on an A4 page; `npm run pdf` writes public/algorithmes-hvmm.pdf (refuses if a page would overflow). Spelling fixes only; the flagged possible errors are unchanged.

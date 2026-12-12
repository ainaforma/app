# REVIEW – to check clinically before release

Tick each box when checked. Section 3 is regenerated from the content files by `npm run review`; sections 1 and 2 are written by hand.

## 1. Possible errors in the PDF (kept exactly as in the PDF until you decide)

- [ ] **Hypotension, C:** "Si le pouls est **fiable** ou TA basse". Probably "**faible**".
- [ ] **Hypotension, doses:** atropine (0,5-1mg), ephedrine (6-12mg) and adrenaline doses are adult doses; only the fluid bolus has a paediatric dose (10 ml/kg). Paediatric hypotension scenarios therefore cannot show drug doses.
- [ ] **Hypoxie:** block O2 already says "ventiler manuellement par ballon autogonflant", then block AMBU says "Ventilation par AMBU". Intended repetition, or should AMBU be only "si résolu, chercher des fuites…"?
- [ ] **Rachianesthésie totale, O2:** "Mise en Trendelenburg **inversé** (la tête plus élevée que les pieds)". The Hypotension algorithm says "tête bas / élévation des jambes", and block C says left lateral. Please confirm head-up is intended here.
- [ ] **Rachianesthésie totale, E:** "jusqu'à l'anesthésie se léger" reads as garbled. Perhaps "jusqu'à ce que l'anesthésie s'allège (environ > 30 min)"?
- [ ] **Rachianesthésie totale:** "Le patient" in ANTICIPER, "la patiente" and "césarienne" in C. Obstetric only?
- [ ] **Hémorragie grave, MÉDICAMENT:** "10ml de 10% calcium gluconate/chloride" presents them as interchangeable; 10% calcium chloride contains about 3 times more calcium than 10% gluconate. No paediatric calcium dose.
- [ ] **Hémorragie grave, STABILISER:** "administrer de l'éphédrine" has no dose on this page (6-12mg appears on the other pages; not copied over).
- [ ] **Hémorragie grave, MÉDICAMENT:** tranexamic acid "1g ou 10-15mg/kg": the app shows the per-kg dose only for a child, and does not apply a maximum.
- [ ] **Intubation difficile, PLAN C:** "Propofol" has no dose, and its role next to "envisager de réveiller le patient" is unclear.
- [ ] **Laryngospasme en pédiatrie:** blocks go O2, A, B, D, E (no C). Atropine 0.02mg/kg has no minimum or maximum dose; the app shows only weight × 0.02 mg.
- [ ] **Doses in the app:** calculated as weight × the PDF dose, not rounded, no minimum or maximum.

## 2. Spelling and typing fixes made in the transcription

No word, drug, dose or order was changed beyond these.

- **All pages:** "02" (zero) written as "O2"; "Sp02 / EtC02" → "SpO2 / EtCO2".
- **Hypoxie:** debranchements → débranchements (×2); cubitale → cubital; deplacement → déplacement; d'epanchement pleurale → d'épanchement pleural; anéthesie → anesthésie; équipment → équipement; obstructions des circuit → des circuits.
- **Hypotension:** cubitale → cubital; voie aérienne → voies aériennes; le symétrie → la symétrie; ÉPHEDRINE → ÉPHÉDRINE; declive → déclive; adminstrer → administrer; Medicale → Médicale.
- **Rachianesthésie totale:** se plainte → se plaint; plus élevé → plus élevée; guedel → Guedel; éphedrine → éphédrine; reanimation → réanimation; se leger → se léger; environs → environ.
- **Laryngospasme:** stimulation chirurgical → chirurgicale; voie aeriénne → voies aériennes; stray ". " removed before "Traction forte"; Manoeuvre → Manœuvre; secretions → sécrétions.
- **Hémorragie grave:** Verifier le catheter veineuse → Vérifier le cathéter veineux; d'autre catheter → d'autre cathéter; verte → vert; un couverture → une couverture; eteindre l'acclimatiseur → éteindre le climatiseur; rechauffer IV serum dans l'eau chaud → Réchauffer IV sérum dans l'eau chaude; bouillotte → bouillottes; le temperature → la température; MEDICAMENT → MÉDICAMENT; d'administration → l'administration; 5 minute → 5 minutes.
- **Intubation difficile:** approacher → approcher; Laryngoscopy → Laryngoscopie.

## 2b. The corrected PDF (`public/algorithmes-hvmm.pdf`)

- [ ] Same text as the app cards: the original wording with only the spelling fixes in section 2. The possible errors in section 1 are **not** corrected in it.
- [ ] Footer reads "Mise à jour oct 2022 · orthographe corrigée 12/2026". Header as on the original.
- [ ] Layout differs slightly from the original poster (same colours and order, simpler arrows).

## 3. Content written for the app (not in the PDF)

Correct answers always quote the algorithm itself, so they are not listed. Everything below was written by Claude and needs checking.

Also invented, in the app itself:
- [ ] The score rule: 1 point per step answered right first time.
- [ ] The scenario ends when the cause is identified; no treatment beyond the algorithm is shown.


<!-- GENERATED: run `npm run review` -->

### Monitor alarm thresholds (content/monitor.json)
Values at or beyond the first number turn amber, the second red.

- **FC**: low 50 / 40; high 120 / 140 /min
- **PA**: low 90 / 70 mmHg
- **SpO2**: low 94 / 90 %
- **EtCO2**: low 30 / 20; high 50 / 60 mmHg

### hypoxie-01 – Hypoxie (`content/scenarios/hypoxie-01.json`)

- [ ] **Title:** Désaturation pendant une laparotomie
- [ ] **Patient:** Homme, 36 ans, 60 kg
- [ ] **Setting:** Bloc opératoire. Anesthésie générale, patient intubé et ventilé au respirateur.
- [ ] **Story:** Laparotomie pour occlusion intestinale. Le chirurgien a demandé de baisser la tête de la table. Une minute plus tard, l'alarme du saturomètre sonne.
- [ ] **Monitor at start:** hr 96, sys 118, dia 72, spo2 89, etco2 38
- [ ] **Each wrong choice:** spo2 -3, hr 5, +30 s on the clock

**Step 1 (block o2)**

- [ ] Question: SpO2 89 % et en baisse. Que faites-vous en premier ?
- [ ] Wrong option (a real step, out of order): "Assurer une profondeur adéquate d'anesthésie et d'analgésie" [D, later block]
- [ ] Wrong option (a real step, out of order): "Considérer aspiration trachéale" [A+B, later block]
- [ ] Wrong option (invented): "Attendre une minute et revérifier la SpO2"
- [ ] Result after the right choice: Oxygène à 100 %. Une collègue arrive. Au ballon, les poumons sont un peu plus durs à insuffler que d'habitude.
- [ ] Monitor after the right choice: spo2 90, hr 98

**Step 2 (block ab)**

- [ ] Question: La SpO2 reste basse. Que faites-vous maintenant ?
- [ ] Wrong option (a real step, out of order): "Vérifier la fréquence cardiaque, le rythme, la circulation, revérifier la tension artérielle." [C, later block]
- [ ] Wrong option (a real step, out of order): "C - hypotension, crise cardiaque, anaphylaxie" [E, later block]
- [ ] Wrong option (invented): "Augmenter le débit de gaz frais et remettre le respirateur en marche"
- [ ] Result after the right choice: Murmure vésiculaire présent à droite, très diminué à gauche. Pas de sifflements, pas de râles. EtCO2 présente, courbe normale. La sonde est à 25 cm aux dents.
- [ ] Monitor after the right choice: spo2 90

**Step 3 (block ambu)**

- [ ] Question: Quelle est l'étape suivante ?
- [ ] Wrong option (a real step, out of order): "Assurer une profondeur adéquate d'anesthésie et d'analgésie" [D, later block]
- [ ] Wrong option (invented): "Changer le capteur de saturation de doigt et attendre"
- [ ] Result after the right choice: Ventilation par AMBU : la SpO2 remonte à peine. Ce n'est pas résolu, donc ce n'est pas une fuite ou un débranchement du ventilateur.
- [ ] Monitor after the right choice: spo2 91

**Step 4 (block c)**

- [ ] Question: Et ensuite ?
- [ ] Wrong option (a real step, out of order): "B - pneumothorax, bronchospasme, œdème pulmonaire, d'épanchement pleural, d'inhalation" [E, later block]
- [ ] Wrong option (a real step, out of order): "Assurer une profondeur adéquate d'anesthésie et d'analgésie" [D, later block]
- [ ] Wrong option (invented): "Demander au chirurgien de continuer, la SpO2 va remonter"
- [ ] Result after the right choice: Pouls radial bien frappé, FC 100 régulière, TA 115/70.
- [ ] Monitor after the right choice: hr 100, sys 115, dia 70

**Step 5 (block d)**

- [ ] Question: Quelle est l'étape suivante ?
- [ ] Wrong option (a real step, out of order): "E - équipement - fuites, débranchements, obstructions des circuits ventilateur" [E, later block]
- [ ] Wrong option (invented): "Arrêter l'anesthésie pour réveiller le patient"
- [ ] Result after the right choice: Anesthésie et analgésie adéquates : le patient ne lutte pas contre le respirateur.
- [ ] Monitor after the right choice: (no change)

**Step 6 (block e)**

- [ ] Question: Exclure les causes. Murmure très diminué à gauche, sonde à 25 cm, poumons un peu durs au ballon. Quelle cause est la plus probable ?
- [ ] Wrong option (a real step, out of order): "B - pneumothorax, bronchospasme, œdème pulmonaire, d'épanchement pleural, d'inhalation" [E, same block]
- [ ] Wrong option (a real step, out of order): "C - hypotension, crise cardiaque, anaphylaxie" [E, same block]
- [ ] Wrong option (a real step, out of order): "E - équipement - fuites, débranchements, obstructions des circuits ventilateur" [E, same block]
- [ ] Result after the right choice: Cause identifiée : A - intubation bronchique sélective.
- [ ] Monitor after the right choice: (no change)

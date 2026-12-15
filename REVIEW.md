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

## 2b. The corrected PDF (`public/algorithmes-mandritsara.pdf`)

- [ ] Same text as the app cards: the original wording with only the spelling fixes in section 2. The possible errors in section 1 are **not** corrected in it.
- [ ] Footer reads "Mise à jour oct 2022 · orthographe corrigée 12/2026". Header as on the original.
- [ ] Layout differs slightly from the original poster (same colours and order, simpler arrows).

## 2c. site.json – à confirmer

The Mandritsara edition's profile (`content/sites/mandritsara/site.json`), now filled in from the department's own
documents (list in `docs/sources-hvmm.md`). Nothing in it changes what the nurses see yet, except the names and the
theme colour. Only what a document states is filled in; everything else is left empty.

- [ ] **Anaesthetist on site: no.** No referral hospital or transfer time yet (not in the documents).
- [x] **Theatres: 2; recovery 4 beds; HDU/ICU 4 beds**, facing each other next to theatre, same building (Joel, 14/12/2026).
- [ ] **Oxygen:** concentrator, cylinder as back-up (Glostavent test procedure). Piped oxygen and generator not stated.
- [x] **Equipment:** SpO2, PNI, ECG, EtCO2, suction yes. **No defibrillator** (Joel).
- [ ] **Anaesthesia machine:** draw-over (Glostavent Helix).
- [x] **Ventilators:** 2 × Vivo 50 type, used for NIV/CPAP and IPPV (Joel). The ventilator simulator (A2) will be offered in this edition.
- [ ] **Drugs and presentations** (from the October 2022 cost sheet, the norad/dopamine tables and the fentanyl protocol): diazepam 5 mg/ml 2 ml; kétamine 50 mg/ml 10 ml; propofol 1 % 20 ml; pancuronium 2 mg/ml 2 ml; néostigmine 0,5 mg/ml 1 ml; atropine 1 mg/ml 1 ml; adrénaline 1 mg/1 ml; noradrénaline 8 mg/4 ml; dopamine 200 mg/5 ml; fentanyl 100 µg/2 ml (trial protocol, Dec 2023); naloxone 400 µg; bupivacaïne 0,5 % hyperbare 4 ml and isobare 20 ml; lidocaïne 2 % 20 ml; glucosé 10 %. Listed without a strength (from the trolleys, checklists and paediatric sheet): éphédrine, morphine, lidocaïne adrénalinée, magnésium, calcium (gluconate assumed: the trolley says "Calcium"), ocytocine, misoprostol, acide tranexamique, chlorpromazine, nifédipine, salbutamol, ceftriaxone, ampicilline, oxacilline, gentamicine, métronidazole. **No thiopental, halothane or isoflurane: intravenous anaesthesia only, no volatile agent** (Joel).
- [ ] **Blood:** available through donors; the transfusion codes of September 2022 copied into the note.

## 2d. Hospital profile form (`#/profil`, `content/core/catalogue.json`) – à confirmer

Written by Claude for the form. No dose or strength anywhere: each hospital types its own presentations.

- [ ] **Drug list** (names and groups in `content/core/catalogue.json`): right drugs for Madagascar? Missing any (e.g. a local spinal drug, an antibiotic for prophylaxis)? Anything never used? The ids will be the drug calculator's (B1).
- [ ] **Anaesthesia machines:** "gaz frais continu" and "circuit ouvert (draw-over)" enough as two choices?
- [ ] **Ventilators:** only "type Vivo 50" for now.
- [ ] **Required questions:** hospital name, town, short name, address, anaesthetist on site, SpO2, PNI, ECG, EtCO2. Everything else may stay empty.
- [ ] **Wording of the questions** (`profil.*` in `src/i18n/fr.json`), especially "Un médecin anesthésiste est-il présent sur place ?" and the public-profile warning.

## 3. Content written for the app (not in the PDF)

Correct answers always quote the algorithm itself, so they are not listed. Everything below was written by Claude and needs checking.

Also invented, in the app itself:
- [ ] The score rule: 1 point per step answered right first time.
- [ ] Hypoxie and Hypotension end when the cause is identified; no treatment beyond the algorithm is shown.
- [ ] Intubation difficile: the last question's right answer is the red box ("SI LA VENTILATION EST POSSIBLE, ENVISAGER DE RÉVEILLER LE PATIENT…"); Plan D is shown as "Pas nécessaire dans ce cas".
- [ ] Laryngospasme: the child's monitor uses its own alarm limits (listed under that scenario).
- [ ] Rachianesthésie totale: the first question asks which signs suggest it; the right answer is the ANTICIPER text, the two wrong ones are invented signs.
- [ ] Role question on first launch: "Je suis : Infirmier(ère) anesthésiste / Infirmier(ère) de salle de réveil / Autre", with the note "Cela change seulement l'ordre des rubriques sur l'accueil…".
- [ ] Home order by role (only Simulations and Algorithmes are visible today): anesthésiste → Simulations, then Algorithmes; salle de réveil and Autre → Algorithmes, then Simulations. Full order in `src/role.js`.
- [ ] Chooser page (ainaforma.org): "Choisissez votre hôpital", the general button's subtitle "Pour tout hôpital", and the line "Simulations d'urgence et fiches d'algorithmes pour les infirmiers anesthésistes et de salle de réveil. Fonctionne hors ligne après la première visite."
- [ ] Hidden placeholder sections: Salle de réveil, Matériel, Apprendre (plus Calculs, Quiz, Protocoles as before), each "(bientôt)".
- [ ] The old-address page (`moved/index.html`, not published): "L'application a déménagé…", redirect after 6 seconds.


<!-- GENERATED: run `npm run review` -->

### Monitor alarm thresholds (content/core/monitor.json)
Values at or beyond the first number turn amber, the second red.

- **FC**: low 50 / 40; high 120 / 140 /min
- **PA**: low 90 / 70 mmHg
- **SpO2**: low 94 / 90 %
- **EtCO2**: low 30 / 20; high 50 / 60 mmHg

### hemorragie-grave-01 – Hémorragie grave (>1.5 litres) (`content/sites/mandritsara/scenarios/hemorragie-grave-01.json`)

- [ ] **Title:** Hémorragie pendant une césarienne
- [ ] **Patient:** Femme, 26 ans, 60 kg
- [ ] **Setting:** Bloc opératoire. Césarienne sous rachianesthésie, patiente consciente.
- [ ] **Story:** Le bébé va bien. Mais l'utérus ne se contracte pas : le chirurgien annonce environ 1,8 litre de sang perdu, et ça continue.
- [ ] **Monitor at start:** hr 128, sys 84, dia 48, spo2 96
- [ ] **Each wrong choice:** hr 6, sys -6, dia -4, +45 s on the clock

**Step 1 (block o2)**

- [ ] Question: Pertes > 1,5 litre, FC 128, PA 84/48. Que faites-vous en premier ?
- [ ] Wrong option (a real step, out of order): "Envisager l'acide tranexamique (1g ou 10-15mg/kg)" [MÉDICAMENT, later block]
- [ ] Wrong option (a real step, out of order): "Appeler labo pour transfusion et dire que c'est urgent" [TRANSFUSION, later block]
- [ ] Wrong option (invented): "Attendre la fin de l'intervention pour mesurer les pertes"
- [ ] Result after the right choice: Oxygène à 100 %. Une collègue arrive.
- [ ] Monitor after the right choice: spo2 99

**Step 2 (block stabiliser)**

- [ ] Question: Quelle est l'étape suivante ?
- [ ] Wrong option (a real step, out of order): "Réchauffer le patient" [RÉCHAUFFEMENT, later block]
- [ ] Wrong option (a real step, out of order): "Envisager l'administration de calcium IV après transfusion - 10ml de 10% calcium gluconate/chloride pendant 5 minutes" [MÉDICAMENT, later block]
- [ ] Wrong option (invented): "Ralentir la perfusion pour ne pas diluer le sang"
- [ ] Result after the right choice: Le cathéter fonctionne, un deuxième cathéter 18 G est posé. Flacon pressé, éphédrine donnée. PA 92/52.
- [ ] Monitor after the right choice: hr 122, sys 92, dia 52

**Step 3 (block transfusion)**

- [ ] Question: Et ensuite ?
- [ ] Wrong option (a real step, out of order): "Envisager l'administration de calcium IV après transfusion - 10ml de 10% calcium gluconate/chloride pendant 5 minutes" [MÉDICAMENT, later block]
- [ ] Wrong option (invented): "Attendre le résultat de l'hémoglobine avant d'appeler le labo"
- [ ] Result after the right choice: Le labo est prévenu : sang en urgence.
- [ ] Monitor after the right choice: (no change)

**Step 4 (block rechauffement)**

- [ ] Question: La patiente tremble et a froid. Que faites-vous ?
- [ ] Wrong option (a real step, out of order): "Envisager l'administration de calcium IV après transfusion - 10ml de 10% calcium gluconate/chloride pendant 5 minutes" [MÉDICAMENT, later block]
- [ ] Wrong option (invented): "Mettre le climatiseur plus fort pour le confort de l'équipe"
- [ ] Result after the right choice: Couverture chaude, climatiseur éteint, sérums réchauffés, bouillottes. Température surveillée.
- [ ] Monitor after the right choice: hr 116, sys 96, dia 56

**Step 5 (block medicament)**

- [ ] Question: Quels médicaments envisager ?
- [ ] Wrong option (invented): "Donner le calcium avant de commencer la transfusion"
- [ ] Wrong option (invented): "Aucun médicament : seul le sang compte"
- [ ] Result after the right choice: Acide tranexamique donné. Calcium prévu après la transfusion. Le saignement ralentit.
- [ ] Monitor after the right choice: hr 108, sys 102, dia 60

### hypotension-01 – Hypotension (`content/sites/mandritsara/scenarios/hypotension-01.json`)

- [ ] **Title:** Bradycardie et hypotension pendant une laparotomie
- [ ] **Patient:** Homme, 52 ans, 70 kg
- [ ] **Setting:** Bloc opératoire. Anesthésie générale, patient intubé et ventilé.
- [ ] **Story:** Laparotomie pour une hernie étranglée. La chirurgienne tire sur le mésentère pour sortir l'intestin. Le moniteur sonne.
- [ ] **Monitor at start:** hr 44, sys 72, dia 40, spo2 97, etco2 34
- [ ] **Each wrong choice:** sys -5, dia -3, hr -2, +30 s on the clock

**Step 1 (block pouls)**

- [ ] Question: FC 44, PA 72/40. Que faites-vous en premier ?
- [ ] Wrong option (a real step, out of order): "Assurer une profondeur adéquate d'anesthésie et d'analgésie" [D, later block]
- [ ] Wrong option (a real step, out of order): "Équipement - un brassard de tensiomètre surdimensionné peut donner une mesure faussement basse" [E, later block]
- [ ] Wrong option (invented): "Demander à la chirurgienne de se dépêcher de finir"
- [ ] Result after the right choice: Pouls radial lent et faible, pouls carotidien présent. Oxygène à 100 %. Une collègue arrive.
- [ ] Monitor after the right choice: spo2 99

**Step 2 (block a)**

- [ ] Question: Quelle est l'étape suivante ?
- [ ] Wrong option (a real step, out of order): "Assurer une profondeur adéquate d'anesthésie et d'analgésie" [D, later block]
- [ ] Wrong option (invented): "Changer le brassard de tension de bras"
- [ ] Result after the right choice: La sonde endotrachéale est bien en place et dégagée.
- [ ] Monitor after the right choice: (no change)

**Step 3 (block b)**

- [ ] Question: Et ensuite ?
- [ ] Wrong option (a real step, out of order): "Si le pouls carotidien est absent, commencer massage cardiaque et administrer de l'ADRÉNALINE 1mg (1 ampoule)" [C, later block]
- [ ] Wrong option (a real step, out of order): "Médicale - Pneumothorax, Ischémie cardiaque, Anaphylaxie, Tamponnade cardiaque, Toxicité des anesthésiques locaux, Septicémie, Problème valvulaire cardiaque, Cause endocrinienne (par exemple, dépendance aux stéroïdes)" [E, later block]
- [ ] Wrong option (invented): "Arrêter la ventilation pour mieux écouter le cœur"
- [ ] Result after the right choice: Murmure vésiculaire symétrique, fréquence normale, pas de bruits anormaux. SpO2 99 %, EtCO2 34.
- [ ] Monitor after the right choice: (no change)

**Step 4 (block c)**

- [ ] Question: FC toujours à 44, PA 72/40. Que faites-vous ?
- [ ] Wrong option (a real step, out of order): "Si le pouls carotidien est absent, commencer massage cardiaque et administrer de l'ADRÉNALINE 1mg (1 ampoule)" [C, same block]
- [ ] Wrong option (a real step, out of order): "Assurer une profondeur adéquate d'anesthésie et d'analgésie" [D, later block]
- [ ] Wrong option (invented): "Attendre que la chirurgienne ait fini de tirer"
- [ ] Result after the right choice: Atropine donnée. La chirurgienne arrête de tirer. FC 76, mais PA encore basse : 86/48.
- [ ] Monitor after the right choice: hr 76, sys 86, dia 48

**Step 5 (block c)**

- [ ] Question: FC 76, PA 86/48. Que faites-vous maintenant ?
- [ ] Wrong option (a real step, out of order): "Si le pouls carotidien est absent, commencer massage cardiaque et administrer de l'ADRÉNALINE 1mg (1 ampoule)" [C, same block]
- [ ] Wrong option (invented): "Rien : la fréquence cardiaque est normale, c'est suffisant"
- [ ] Result after the right choice: Éphédrine, tête un peu basse, bolus de 500 ml. PA 108/64.
- [ ] Monitor after the right choice: hr 80, sys 108, dia 64

**Step 6 (block d)**

- [ ] Question: La tension remonte. Quelle est l'étape suivante ?
- [ ] Wrong option (a real step, out of order): "Équipement - un brassard de tensiomètre surdimensionné peut donner une mesure faussement basse" [E, later block]
- [ ] Wrong option (invented): "Réveiller le patient tout de suite"
- [ ] Result after the right choice: Profondeur d'anesthésie et analgésie adéquates.
- [ ] Monitor after the right choice: (no change)

**Step 7 (block e)**

- [ ] Question: Exclure les causes. FC lente et PA basse juste quand la chirurgienne a tiré sur le mésentère. Quelle cause est la plus probable ?
- [ ] Wrong option (a real step, out of order): "Médicale - Pneumothorax, Ischémie cardiaque, Anaphylaxie, Tamponnade cardiaque, Toxicité des anesthésiques locaux, Septicémie, Problème valvulaire cardiaque, Cause endocrinienne (par exemple, dépendance aux stéroïdes)" [E, same block]
- [ ] Wrong option (a real step, out of order): "Équipement - un brassard de tensiomètre surdimensionné peut donner une mesure faussement basse" [E, same block]
- [ ] Result after the right choice: Cause identifiée : réaction vagale à la stimulation chirurgicale (cause chirurgicale).
- [ ] Monitor after the right choice: (no change)

### hypoxie-01 – Hypoxie (`content/sites/mandritsara/scenarios/hypoxie-01.json`)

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

### intubation-difficile-01 – Intubation difficile (`content/sites/mandritsara/scenarios/intubation-difficile-01.json`)

- [ ] **Title:** On ne voit pas la glotte
- [ ] **Patient:** Homme, 47 ans, obèse, 105 kg
- [ ] **Setting:** Bloc opératoire. Anesthésie générale pour cholécystectomie. Induction faite, patient endormi et curarisé.
- [ ] **Story:** À la laryngoscopie, vous ne voyez que l'épiglotte. Première tentative d'intubation échouée.
- [ ] **Monitor at start:** hr 92, sys 128, dia 78, spo2 96, etco2 0
- [ ] **Each wrong choice:** spo2 -4, hr 6, +30 s on the clock

**Step 1 (block o2)**

- [ ] Question: Intubation impossible au premier essai. SpO2 96 %. Que faites-vous en premier ?
- [ ] Wrong option (a real step, out of order): "Ventiler par masque laryngé (IGEL est préféré)" [PLAN B, later block]
- [ ] Wrong option (a real step, out of order): "Cricothyroïdotomie ou trachéostomie d'urgence par chirurgien/ne" [PLAN D, later block]
- [ ] Wrong option (invented): "Continuer les tentatives d'intubation sans s'arrêter"
- [ ] Result after the right choice: Oxygène à 100 %, aide appelée, chariot d'intubation difficile à côté de vous.
- [ ] Monitor after the right choice: spo2 95

**Step 2 (block plan-a)**

- [ ] Question: Plan A : que faites-vous pour améliorer l'intubation ?
- [ ] Wrong option (a real step, out of order): "Ventilation masque facial avec 2 personnes" [PLAN C, later block]
- [ ] Wrong option (a real step, out of order): "Cricothyroïdotomie ou trachéostomie d'urgence par chirurgien/ne" [PLAN D, later block]
- [ ] Result after the right choice: Position optimisée, bougie, manœuvre BURP : toujours impossible d'intuber. SpO2 90 %.
- [ ] Monitor after the right choice: spo2 90, hr 100

**Step 3 (block plan-b)**

- [ ] Question: L'intubation a échoué. Que faites-vous ?
- [ ] Wrong option (a real step, out of order): "Cricothyroïdotomie ou trachéostomie d'urgence par chirurgien/ne" [PLAN D, later block]
- [ ] Wrong option (invented): "Faire encore 3 tentatives de laryngoscopie"
- [ ] Result after the right choice: IGEL posé, mais la ventilation passe mal : pas de vraie courbe de CO2. SpO2 86 %.
- [ ] Monitor after the right choice: spo2 86, etco2 8, hr 108

**Step 4 (block plan-c)**

- [ ] Question: La ventilation par IGEL ne marche pas. Que faites-vous ?
- [ ] Wrong option (a real step, out of order): "Cricothyroïdotomie ou trachéostomie d'urgence par chirurgien/ne" [PLAN D, later block]
- [ ] Wrong option (invented): "Tout retirer et attendre que le patient respire seul"
- [ ] Result after the right choice: Ventilation au masque à 2 personnes avec Guedel : efficace. Courbe de CO2 présente, SpO2 94 %.
- [ ] Monitor after the right choice: spo2 94, etco2 36, hr 96

**Step 5 (block plan-c)**

- [ ] Question: La ventilation au masque marche. Que faites-vous maintenant ?
- [ ] Wrong option (a real step, out of order): "Cricothyroïdotomie ou trachéostomie d'urgence par chirurgien/ne" [PLAN D, later block]
- [ ] Wrong option (invented): "Refaire une laryngoscopie directe tout de suite"
- [ ] Result after the right choice: Vous continuez la ventilation au masque et laissez le patient se réveiller. Plan D pas nécessaire.
- [ ] Monitor after the right choice: spo2 97

### laryngospasme-pediatrie-01 – Laryngospasme en pédiatrie (`content/sites/mandritsara/scenarios/laryngospasme-pediatrie-01.json`)

- [ ] **Title:** Laryngospasme à l'induction
- [ ] **Patient:** Garçon, 4 ans, 16 kg (child: per-kg doses are calculated)
- [ ] **Setting:** Bloc opératoire. Induction inhalatoire au masque pour une cure de hernie inguinale.
- [ ] **Story:** L'enfant s'endort. Pendant que vous posez la voie veineuse, il fait un bruit aigu (stridor), puis plus rien : le thorax bouge mais aucun air ne passe.
- [ ] **Monitor at start:** hr 132, sys 95, dia 55, spo2 91, etco2 0
- [ ] **Each wrong choice:** spo2 -5, hr -6, +20 s on the clock
- [ ] **Alarm limits for this case:** hr low 90/70 high 160/180; sys low 75/65

**Step 1 (block o2)**

- [ ] Question: SpO2 91 % et en baisse, pas de courbe de CO2. Que faites-vous en premier ?
- [ ] Wrong option (a real step, out of order): "Propofol 1-2mg/kg" [D, later block]
- [ ] Wrong option (a real step, out of order): "Intubation si pas d'amélioration" [E, later block]
- [ ] Wrong option (invented): "Enlever le masque pour laisser l'enfant respirer l'air de la salle"
- [ ] Result after the right choice: Oxygène à 100 %, aide appelée, le chirurgien arrête. Toujours pas d'air qui passe.
- [ ] Monitor after the right choice: spo2 87

**Step 2 (block a)**

- [ ] Question: Que faites-vous pour libérer les voies aériennes ?
- [ ] Wrong option (a real step, out of order): "Propofol 1-2mg/kg" [D, later block]
- [ ] Wrong option (a real step, out of order): "Décompression gastrique avec sonde" [E, later block]
- [ ] Result after the right choice: Subluxation de la mâchoire et forte pression derrière l'angle de la mandibule.
- [ ] Monitor after the right choice: spo2 85

**Step 3 (block b)**

- [ ] Question: Et ensuite ?
- [ ] Wrong option (a real step, out of order): "Intubation si pas d'amélioration" [E, later block]
- [ ] Wrong option (invented): "Attendre que le spasme cède tout seul"
- [ ] Result after the right choice: Ventilation en pression positive : un peu d'air passe, petite courbe de CO2. La SpO2 ne remonte pas.
- [ ] Monitor after the right choice: spo2 82, etco2 18, hr 118

**Step 4 (block d)**

- [ ] Question: Le spasme continue. Que faites-vous ?
- [ ] Wrong option (a real step, out of order): "Intubation si pas d'amélioration" [E, later block]
- [ ] Wrong option (invented): "Retirer le masque et stimuler l'enfant pour le réveiller"
- [ ] Result after the right choice: Propofol donné. Le spasme cède à moitié, mais la SpO2 reste basse et la FC baisse.
- [ ] Monitor after the right choice: spo2 78, hr 72, etco2 22

**Step 5 (block e)**

- [ ] Question: Pas d'amélioration, FC 72 (bradycardie pour son âge). Que faites-vous ?
- [ ] Wrong option (invented): "Continuer à attendre au masque"
- [ ] Wrong option (invented): "Réveiller l'enfant et reporter l'intervention"
- [ ] Result after the right choice: Atropine, intubation, sonde gastrique. La SpO2 remonte à 97 %, FC 125.
- [ ] Monitor after the right choice: spo2 97, hr 125, etco2 38

### rachianesthesie-totale-01 – Rachianesthésie totale (`content/sites/mandritsara/scenarios/rachianesthesie-totale-01.json`)

- [ ] **Title:** Rachianesthésie pour césarienne
- [ ] **Patient:** Femme, 29 ans, à terme, 68 kg
- [ ] **Setting:** Bloc opératoire. Rachianesthésie pour césarienne programmée. Patiente consciente.
- [ ] **Story:** Trois minutes après l'injection de la rachianesthésie, la patiente vous regarde, inquiète. Sa voix est très faible.
- [ ] **Monitor at start:** hr 58, sys 82, dia 44, spo2 94
- [ ] **Each wrong choice:** spo2 -3, sys -5, dia -3, hr -4, +30 s on the clock

**Step 1 (block anticiper)**

- [ ] Question: Quels signes doivent vous faire penser à une rachianesthésie totale ?
- [ ] Wrong option (invented): "La patiente a des frissons et des nausées"
- [ ] Wrong option (invented): "La patiente sent encore le froid au niveau des pieds"
- [ ] Result after the right choice: Elle dit qu'elle a du mal à parler et à respirer. Elle est angoissée.
- [ ] Monitor after the right choice: spo2 92, hr 54, sys 78, dia 42

**Step 2 (block o2)**

- [ ] Question: Que faites-vous en premier ?
- [ ] Wrong option (a real step, out of order): "Se préparer pour une éventuelle césarienne en urgence" [C, later block]
- [ ] Wrong option (a real step, out of order): "Si besoin d'intubation, envisager la sédation" [D, later block]
- [ ] Wrong option (invented): "Attendre 5 minutes pour voir si les signes passent"
- [ ] Result after the right choice: Oxygène à 100 %, aide appelée, table inclinée tête plus haute que les pieds. Elle respire de moins en moins.
- [ ] Monitor after the right choice: spo2 90

**Step 3 (block ab)**

- [ ] Question: Elle respire très faiblement. Que faites-vous ?
- [ ] Wrong option (a real step, out of order): "Si besoin d'intubation, envisager la sédation" [D, later block]
- [ ] Wrong option (a real step, out of order): "S'attendre à continuer la ventilation jusqu'à l'anesthésie se léger (environ > 30 min)" [E, later block]
- [ ] Result after the right choice: Ventilation assistée par AMBU avec Guedel : le thorax se soulève, la SpO2 remonte.
- [ ] Monitor after the right choice: spo2 96

**Step 4 (block c)**

- [ ] Question: FC 50, PA 72/38. Que faites-vous ?
- [ ] Wrong option (a real step, out of order): "Si arrêt cardiaque, commencer réanimation" [C, same block]
- [ ] Wrong option (a real step, out of order): "Si besoin d'intubation, envisager la sédation" [D, later block]
- [ ] Wrong option (invented): "Arrêter le remplissage pour éviter l'œdème pulmonaire"
- [ ] Result after the right choice: Atropine, éphédrine, remplissage rapide. FC 76, PA 96/54.
- [ ] Monitor after the right choice: hr 76, sys 96, dia 54

**Step 5 (block c)**

- [ ] Question: Et pour la patiente et le bébé, que faites-vous aussi ?
- [ ] Wrong option (a real step, out of order): "Si arrêt cardiaque, commencer réanimation" [C, same block]
- [ ] Wrong option (a real step, out of order): "S'attendre à continuer la ventilation jusqu'à l'anesthésie se léger (environ > 30 min)" [E, later block]
- [ ] Result after the right choice: Décubitus latéral gauche. L'équipe se prépare pour une césarienne en urgence.
- [ ] Monitor after the right choice: sys 102, dia 58

**Step 6 (block d)**

- [ ] Question: Il faut intuber pour protéger ses voies aériennes. Que faites-vous ?
- [ ] Wrong option (a real step, out of order): "S'attendre à continuer la ventilation jusqu'à l'anesthésie se léger (environ > 30 min)" [E, later block]
- [ ] Wrong option (invented): "Intuber sans rien donner : elle est déjà paralysée"
- [ ] Result after the right choice: Sédation, puis intubation. Ventilation contrôlée.
- [ ] Monitor after the right choice: spo2 99

**Step 7 (block e)**

- [ ] Question: Combien de temps faudra-t-il continuer la ventilation ?
- [ ] Wrong option (invented): "Extuber dès la fin de la césarienne"
- [ ] Wrong option (invented): "Arrêter la ventilation dès que la SpO2 est normale"
- [ ] Result after the right choice: Ventilation poursuivie jusqu'à ce que la rachianesthésie s'estompe.
- [ ] Monitor after the right choice: (no change)

### Ventilateur (type Vivo 50) – values written by Claude (`content/core/ventilateur/`)

Check against the operating manual (doc. 004970/005003) or a real device. Ranges and the mode list are from the spec sheet and are not listed.

- [ ] **Default settings per mode** (also the order of the Réglages page):
  - CPAP: CPAP 8 cmH2O
  - PSV: Insp. Pressure 14 cmH2O, PEEP 5 cmH2O, Rise Time 3, Insp. Trigger 3, Exp. Trigger 5, Min Insp. Time 0.5 s, Max Insp. Time 1.5 s, Backup Rate 12 /min, Backup Insp. Time 1.2 s
  - PCV(A): Insp. Pressure 18 cmH2O, PEEP 5 cmH2O, Breath Rate 14 /min, Insp Time 1 s, Rise Time 2, Insp. Trigger 3
  - VCV(A): Tidal Volume 450 ml, PEEP 5 cmH2O, Breath Rate 14 /min, Insp Time 1 s, Rise Time off %, Flow Pattern square, Insp. Trigger 3
- [x] **Direction of the 1–9 steps** (manual p.66–70): trigger 1 most sensitive, rise 1 fastest, expiratory trigger = step × 10 % fall from peak flow.
- [ ] **Values per step (not in the manual):** rise time 100, 200, 300, 400, 500, 600, 700, 800, 900 ms; inspiratory trigger 1, 2, 3, 4, 5, 6, 8, 10, 12 L/min.
- [ ] **Alarms** (text, default limit, priority):
  - "High Pressure": default 30 cmH2O, high, after 3 breaths (manual p.112)
  - "Low Pressure": default 3 cmH2O, high, after 15 s (manual p.114)
  - "High PEEP": default On, medium, after 15 s (manual p.116)
  - "Low PEEP": default On, medium, after 60 s (manual p.117)
  - "High Vt": default 1000 ml, medium, after 15 s, can be Off (manual p.118–119)
  - "Low Vt": default 200 ml, high, after 15 s, can be Off (manual p.120–121)
  - "High MV": default 15 L/min, medium, after 15 s, can be Off (manual p.122–123)
  - **Not in the manual pages read:** "Low MV": default 3 L/min, medium, after 15 s, can be Off
  - **Not in the manual pages read:** "High Breath Rate": default 35 /min, medium, after 15 s, can be Off
  - **Not in the manual pages read:** "Apnea": default 15 s, high, can be Off, only in PSV, CPAP
  - **Not in the manual pages read:** "High Leakage": default 60 L/min, info, after 15 s, can be Off
  - **Not in the manual pages read:** "Rebreathing": default On, high, after 20 s
- [ ] **Menu (English as on HVMM's units; sub-pages by pressing a section button again):** Mode (Mode) · Setup (Settings, Settings) · Alarm (Alarm Settings, Alarm Settings, Alarm/Event History) · Monitor (Monitor, Curves, Trends) · Others (Others); hold Start/Stop 1.5 s; hold − and + 3 s to leave Home mode; audio pause 60 s; side switch must confirm the stop within 10 s.
- [ ] **Words on the display** (English firmware, as on HVMM's photos; those not on a photo to check on a unit): settings P insp = "Insp. Pressure", PEEP = "PEEP", CPAP = "CPAP", Fréquence = "Breath Rate", Fréq. secours = "Backup Rate", Ti = "Insp Time", Ti secours = "Backup Insp. Time", Montée = "Rise Time", Montée = "Rise Time", Trigger insp = "Insp. Trigger", Trigger exp = "Exp. Trigger", Ti min = "Min Insp. Time", Ti max = "Max Insp. Time", Vt = "Tidal Volume", Débit = "Flow Pattern"; screen "VENTILATOR STANDBY", "Monitoring", "Pressure (cmH2O)", "Volume (ml)", "Ventilation Mode", "Breath Mode", "Device Mode", "Clinical", "Home", "Reset to Basic Settings", "Patient Circuit", "Pre-use Test", "Yes", "No", "Press Monitor for Curves", "—", "Patient Mode", "Adult", "Paediatric", "Cancel", "Next", "Press Next to adjust settings", "PScalc", "Target Volume", "Max Pressure", "Min Pressure"; circuits "Leakage", "Exhalation Valve".
- [ ] **Model constants** (teaching approximations): intentionalLeakK 9.5, leakEstTau 3, minExpTime 0.3, spontTiFrac 0.4, spontTiMax 1, paco2Tau 20, vaTau 15, spo2Tau 8, recruitTau 20, svO2 0.7, etco2Gap 0.5, disconnectedPaw 0.5, secretionRGain 3, blockRGain 15, secretionShunt 0.1, sitUpCGain 1.15, sitUpShuntGain 0.8, maskResidualK 0, vaPerKg 0.07, problemLeakK 40, problemSecretions 0.7, problemBlock 0.3, rebreathFrac 0.6.
- [ ] **Patient presets:**
  - Adulte, poumons normaux: 60 kg, C 60 ml/cmH2O, R 8 cmH2O/L/s, breathes 14/min (effort set by the model so that breathing alone gives the PaCO2), dead space 120 ml, PaCO2 40 mmHg, shunt 0.05 (0.03 with a mean pressure of 5 cmH2O), masque
  - Adulte obèse après chirurgie abdominale: 110 kg, C 35 ml/cmH2O, R 12 cmH2O/L/s, breathes 24/min (effort set by the model so that breathing alone gives the PaCO2), dead space 150 ml, PaCO2 45 mmHg, shunt 0.3 (0.07 with a mean pressure of 10 cmH2O), masque
  - BPCO, somnolent (hypercapnie): 55 kg, C 55 ml/cmH2O, R 22 cmH2O/L/s, breathes 22/min (effort set by the model so that breathing alone gives the PaCO2), dead space 150 ml, PaCO2 70 mmHg, shunt 0.12 (0.06 with a mean pressure of 6 cmH2O), masque
  - Maladie neuromusculaire (muscles faibles): 50 kg, C 40 ml/cmH2O, R 10 cmH2O/L/s, breathes 26/min (effort set by the model so that breathing alone gives the PaCO2), dead space 100 ml, PaCO2 55 mmHg, shunt 0.1 (0.04 with a mean pressure of 6 cmH2O), trachéotomie
  - Enfant de 20 kg: 20 kg, C 20 ml/cmH2O, R 25 cmH2O/L/s, breathes 24/min (effort set by the model so that breathing alone gives the PaCO2), dead space 40 ml, PaCO2 42 mmHg, shunt 0.08 (0.03 with a mean pressure of 6 cmH2O), masque

#### Fiches (`content/core/ventilateur/fiches.json`): all text written by Claude


#### HVMM ventilation protocol (`content/sites/mandritsara/ventilateur/protocole.json`): original transcribed, French translation by Claude

- [ ] **Préparer le ventilateur (patient intubé)** (p.4, Ventilator set-up checks):
  - 1) Attach the exhalation valve circuit, including oxygen tubing between the valve and the machine (see picture)
    → 1) Monter le circuit à valve expiratoire, avec le tuyau (de commande) entre la valve et l'appareil (voir l'image).
  - 2) Attach 10L/min oxygen to the oxygen input and turn oxygen machine on
    → 2) Brancher l'oxygène à 10 L/min sur l'entrée d'oxygène et allumer le concentrateur.
  - 3) Turn ventilator on (the “ON/OFF” button is located on the right side of the ventilator) Make sure the ventilator is in “Clinical Mode”. “VENTILATOR STANDBY” will appear at the top of the screen. If not, switch to clinical mode by pressing simultaneously on “-“ and “+” keys located on the right side of the monitoring screen for a few seconds.
    → 3) Allumer le ventilateur (le bouton « ON/OFF » est sur le côté droit de l'appareil). Vérifier que le ventilateur est en mode clinique (« Clinical ») : « VENTILATOR STANDBY » s'affiche en haut de l'écran. Sinon, passer en mode clinique en appuyant en même temps sur les touches « − » et « + », à droite de l'écran, pendant quelques secondes.
  - 4) Perform Pre-check
    → 4) Faire le test avant utilisation (« Pre-use Test »).
  - a. Machine should recognise an “exhalation valve circuit”
    → a. L'appareil doit reconnaître un circuit à valve expiratoire (« Exhalation Valve »).
  - 5) Basic Starting set-up for ventilator in an average 60kg patient is as follows (see photo)
    → 5) Réglages de départ pour un patient moyen de 60 kg (voir la photo) :
  - a. Ventilation mode: Volume
    → a. Ventilation Mode : Volume
  - b. Breathing mode: Assist/Control
    → b. Breath Mode : Assist/Control
  - c. Tidal volume: 500ml
    → c. Volume courant (« Tidal Volume ») : 500 ml
  - d. PEEP: 5cmH2O
    → d. PEEP : 5 cmH2O
  - e. Breath rate: 12 breaths/min
    → e. Fréquence (« Breath Rate ») : 12/min
  - f. Inspiratory time: 1.6 seconds
    → f. Temps inspiratoire (« Insp. Time ») : 1,6 s
  - g. IE ratio: 1:2
    → g. Rapport I:E : 1:2
  - 6) Perform all this set-up before intubation if time allows, and leave machine turned on
    → 6) Si le temps le permet, tout préparer avant l'intubation et laisser l'appareil allumé.
- [ ] **Types de circuit** (p.5, Types of Circuit):
  - Leakage valve circuit / Active exhalation valve circuit
    → Circuit à valve de fuite (« Leakage ») / circuit à valve expiratoire active (« Exhalation Valve »).
  - A leakage circuit needs to be used for CPAP.
    → La CPAP se fait avec un circuit à fuite.
  - For ventilation of intubated patients, use an exhalation valve circuit.
    → Pour ventiler un patient intubé, utiliser un circuit à valve expiratoire.
  - If changing between CPAP and invasive ventilation, the machine needs to be turned fully off and a pre-check with the new circuit attached needs to be performed.
    → Pour passer de la CPAP à la ventilation invasive (ou l'inverse), éteindre complètement l'appareil, monter le nouveau circuit et refaire le test avant utilisation.
- [ ] **Réglage des alarmes** (p.6, Alarm settings):
  - It is important to set the pressure alarms in the first instance, as the delivery of breath will be terminated below the level of pressure alarm set. If the high pressure is too low, this would lead to insufficient delivery of the target breath.
    → Régler d'abord les alarmes de pression : l'insufflation s'arrête dès que la pression atteint la limite de l'alarme de pression haute. Si cette limite est trop basse, le patient ne reçoit pas tout le volume ou toute la pression prévus.
  - Set high pressure at: 35cmH20
    → Pression haute (« High Pressure ») : 35 cmH2O
  - Low pressure at: 10cmH20
    → Pression basse (« Low Pressure ») : 10 cmH2O
- [ ] **Réglages de départ en VCV(A) et surveillance** (p.9, Settings for VCV(A)):
  - Start the ventilator with the following settings:
    → Démarrer le ventilateur avec ces réglages :
  - Tidal Volume 6-8ml/kg (approx 400ml in the average adult)
    → « Tidal Volume » : 6–8 ml/kg (environ 400 ml chez l'adulte moyen)
  - PEEP 5.0 cmH2O
    → « PEEP » : 5,0 cmH2O
  - breath rate 12 bpm
    → « Breath Rate » : 12/min
  - Insp. Time 1.6 s
    → « Insp. Time » : 1,6 s
  - I:E ratio 1:2
    → Rapport I:E : 1:2
  - Rise Time 3
    → « Rise Time » : 3
  - Insp. Trigger 2
    → « Insp. Trigger » : 2
  - After starting the ventilator, It is important to monitor the following parameters and their targets:
    → Après le démarrage, surveiller ces valeurs et leurs cibles :
  - 1. Oxygen saturation (Sp02): 92-96% (88-92% if dependence on a hypoxic drive such as in advanced COPD is suspected)
    → 1. Saturation (SpO2) : 92–96 % (88–92 % si on suspecte une dépendance à l'hypoxie, comme dans la BPCO avancée)
  - 2. End Tidal Carbon Dioxide (EtC02): 4.7 – 6 kPa OR 35-45mmHg (higher targets are permitted in permissive hypercapnia.
    → 2. CO2 expiré (EtCO2) : 4,7–6 kPa ou 35–45 mmHg (des cibles plus hautes sont permises en hypercapnie permissive)
  - 3. Tidal Volume: 6-8ml/kg (240-480ml range for the average adult)
    → 3. Volume courant : 6–8 ml/kg (240–480 ml chez l'adulte moyen)
  - 4. Peak inspiratory pressure: 30cmH20
    → 4. Pression de pointe : 30 cmH2O
- [ ] **Réglages de départ en VCV-SIMV (sevrage)** (p.12, Settings for VCV-SIMV):
  - Start the ventilator with the following settings:
    → Démarrer le ventilateur avec ces réglages :
  - Mandatory Breathing Settings
    → Cycles imposés
  - Insp. Volume 6-8ml/kg (approx 400ml in the average adult)
    → « Insp. Volume » : 6–8 ml/kg (environ 400 ml chez l'adulte moyen)
  - PEEP 5.0 cmH2O
    → « PEEP » : 5,0 cmH2O
  - SIMV rate 12 bpm
    → « SIMV Rate » : 12/min
  - Insp. Time 1.6 s
    → « Insp. Time » : 1,6 s
  - I:E ratio 1:2
    → Rapport I:E : 1:2
  - Rise Time 3
    → « Rise Time » : 3
  - Insp. Trigger 2
    → « Insp. Trigger » : 2
  - Support Breath Settings
    → Cycles aidés
  - Sup. Pressure 15 cmH20
    → « Sup. Pressure » : 15 cmH2O
  - Exp. Trigger 3
    → « Exp. Trigger » : 3
- [ ] **Sevrage du ventilateur** (p.13, Weaning):
  - Weaning should be step-wise and incremental, and followed by frequent reassessments. Weaning should be considered as soon as there is evidence of clinical resolution, for example, a reduction in FiO2 to maintain adequate SpO2 or improvement in compliance (the tidal volume achieved for a given pressure.)
    → Le sevrage se fait par petites étapes, avec des réévaluations fréquentes. On y pense dès que la situation clinique s'améliore, par exemple quand il faut moins d'oxygène pour garder une SpO2 correcte ou quand la compliance s'améliore (le volume courant obtenu pour une pression donnée).
  - Throughout weaning the patient should be maintaining average tidal volumes of 6-8ml/kg PBW, SpO2 ≥92% and an end-tidal CO2 in the normal range.
    → Pendant tout le sevrage, le patient doit garder un volume courant moyen de 6–8 ml/kg de poids idéal, une SpO2 ≥ 92 % et une EtCO2 normale.
  - Weaning can be encouraged by employing the following strategies:
    → Pour favoriser le sevrage :
  - 1. Sedation holds followed by maintaining the patients on the minimum possible amount of sedation to maintain ventilator synchrony.
    → 1. Fenêtres de sédation, puis la sédation la plus légère possible qui garde le patient synchrone avec le ventilateur.
  - 2. Reducing overall mandatory ventilation by reducing SIMV rate to 8bpm, thereby encouraging patient-triggered breaths.
    → 2. Réduire la ventilation imposée en baissant la fréquence SIMV à 8/min, pour encourager les cycles déclenchés par le patient.
  - 3. Reduce the inspiratory pressure to maintain a tidal volume of 6-8ml/kgPBW.
    → 3. Baisser la pression inspiratoire en gardant un volume courant de 6–8 ml/kg de poids idéal.
  - 4. If adequate oxygenation on 5L oxygen, gradual reduction in PEEP by 1-2cmH2O to a minimum of 5cmH2O.
    → 4. Si l'oxygénation est bonne avec 5 L d'oxygène, baisser la PEEP de 1–2 cmH2O à la fois, jusqu'à 5 cmH2O au minimum.
  - 5. Gradual reduction in 1-2cmH2O of support pressure down to 5 cmH2O
    → 5. Baisser l'aide inspiratoire de 1–2 cmH2O à la fois, jusqu'à 5 cmH2O.
  - 6. Switching from SIMV-VCV to Pressure Support mode. No mandatory breaths are delivered and all ventilatory effort is triggered by patient
    → 6. Passer de SIMV-VCV en aide inspiratoire (Pressure Support) : plus de cycles imposés, tous les cycles sont déclenchés par le patient.
  - 7. Spontaneous breathing trials. See below.
    → 7. Épreuves de ventilation spontanée : voir ci-dessous.
  - A spontaneous breathing trial (SBT) involves a brief trial (usually 30 mins) of providing minimal ventilatory support. This can involve using support pressure of 0cmH2O or using a T-piece (T-bag) whilst remaining intubated. Features during a SBT which would predict an unsuccessful extubation attempt include increased RR or work of breathing (>30bpm), reduction in SpO2 or tachycardia.
    → Une épreuve de ventilation spontanée (EVS) est un court essai (en général 30 min) avec une aide minimale : aide inspiratoire à 0 cmH2O, ou pièce en T, le patient restant intubé. Annoncent un échec de l'extubation : fréquence respiratoire ou travail respiratoire qui augmente (> 30/min), SpO2 qui baisse, ou tachycardie.
- [ ] **Critères d'extubation** (p.13, Criteria for extubation):
  - 1. Maintaining adequate SpO2 values on minimal amounts of oxygen
    → 1. SpO2 correcte avec très peu d'oxygène
  - 2. Ventilatory mode. Mode should be pressure support or SIMV with RR: 8.0
    → 2. Mode : aide inspiratoire, ou SIMV avec une fréquence de 8
  - 3. Most if not all breaths should be patient triggered
    → 3. La plupart des cycles, sinon tous, sont déclenchés par le patient
  - 4. FiO2 5L/min or less
    → 4. Oxygène à 5 L/min ou moins
  - 5. Pressure support of 5-8cmH2O
    → 5. Aide inspiratoire de 5–8 cmH2O
  - 6. PEEP: 5-7cm H2O
    → 6. PEEP : 5–7 cmH2O
  - 7. Spontaneous RR < 30 bpm
    → 7. Fréquence respiratoire spontanée < 30/min
  - 8. A successful SBT of at least 30 mins: RR maintained < 30bpm, minimal change in work of breath, minimal haemodynamic disturbance
    → 8. Une épreuve de ventilation spontanée réussie d'au moins 30 min : fréquence restée < 30/min, travail respiratoire presque inchangé, peu de retentissement hémodynamique
  - 9. Minimal secretions or adequate cough when secretions present.
    → 9. Peu de sécrétions, ou une toux efficace s'il y en a.
  - 10. Appropriate neurology. Assess GCS. Assess if able to open eyes spontaneously and obey commands. Patient should be relatively calm and able to follow simple commands.
    → 10. État neurologique adapté. Évaluer le score de Glasgow. Le patient ouvre-t-il les yeux spontanément, obéit-il aux ordres ? Il doit être plutôt calme et capable de suivre des ordres simples.
  - 11. Assess if gag reflex is present and cough. Good cough strength in response to tracheal stimulation from suction catheter and to command.
    → 11. Vérifier le réflexe nauséeux et la toux. Toux forte quand on stimule la trachée avec la sonde d'aspiration, et à la demande.
  - 12. Improving clinical trajectory
    → 12. Évolution clinique qui s'améliore
  - 13. Minimal amounts of other organ support.
    → 13. Peu d'autres suppléances d'organes.
- [ ] **Extubation** (p.14, Extubation):
  - Prior to extubation:
    → Avant l'extubation :
  - 1) Ensure criteria for extubation are met.
    → 1) Vérifier que les critères d'extubation sont remplis.
  - 2) Turn off sedation. Ensure sufficient time has passed for infusions to wean off. Consider Naloxone if patient has been on a morphine infusion. If patient responds to naxolone, keep intubated until morphine has worn off (RR > 12 and normal pupillary size) as the half life of naloxone is shorter than morphine.
    → 2) Arrêter la sédation. Attendre assez longtemps pour que les perfusions ne fassent plus effet. Penser à la naloxone si le patient était sous morphine en perfusion. S'il répond à la naloxone, le garder intubé jusqu'à ce que la morphine ne fasse plus effet (FR > 12 et pupilles de taille normale), car la naloxone agit moins longtemps que la morphine.
  - 3) If extubating to CPAP / BIPAP, ensure that the machine and circuit are functional
    → 3) Si on extube vers une CPAP / VNI, vérifier que l'appareil et le circuit fonctionnent
  - 4) Suction down ET tube +/-saline flushes to remove excess secretions.
    → 4) Aspirer dans la sonde, +/- avec du sérum salé, pour enlever les sécrétions.
  - 5) Check glucose
    → 5) Contrôler la glycémie
  - 6) Sit the patient up
    → 6) Asseoir le patient
  - 7) Suction down throat (next to ET tube)
    → 7) Aspirer la gorge (à côté de la sonde)
  - 8) Take patient off ventilator and put them on a T-piece (or ambu bag with oxygen), and assess respiratory rate, effort and Sp02.
    → 8) Débrancher le patient du ventilateur, le mettre sur une pièce en T (ou un ballon autogonflant avec oxygène), et évaluer la fréquence respiratoire, l'effort et la SpO2.
- [ ] **VNI et CPAP : masque et circuit** (p.15, Non-invasive ventilation / CPAP):
  - Both of these require a special facemask to work properly. There are nasal and helmet alternatives as well, which are not available in HVMM. Well-sealed facemasks come in two forms: vented and non-vented. As a simple rule, leakage valve and active exhalation valve circuits need non-vented facemasks to work properly, and simple single limb circuits need vented facemasks to allow air to escape.
    → Les deux demandent un masque facial adapté. Les masques nasaux et les casques n'existent pas à l'HVMM. Les masques étanches sont de deux sortes : ventilés (avec orifices) et non ventilés. Règle simple : les circuits à valve de fuite et à valve expiratoire active demandent un masque NON ventilé ; les circuits simples à une branche (sans valve) demandent un masque ventilé, pour que l'air puisse sortir.
  - For the Vivo 50 machine, CPAP can only be used with the leakage valve circuit. NIV can be used with either circuit. A non-vent facemask is ideal with both circuits.
    → Sur le Vivo 50, la CPAP ne se fait qu'avec le circuit à valve de fuite. La VNI peut se faire avec l'un ou l'autre circuit. Un masque non ventilé est l'idéal avec les deux circuits.
  - CPAP pressure settings can range from 5 to 12 cmH20.
    → Pression de CPAP : de 5 à 12 cmH2O.
  - NIV pressure settings can range from 8-20 cmH20 for inspiratory pressure and 5-10 cmH20 for expiratory pressure. Bear in mind that the inspiratory pressure for the Vivo 50 refers to the total peak inspiratory pressure rather than the difference between inspiratory and expiratory pressure.
    → VNI : pression inspiratoire de 8 à 20 cmH2O, pression expiratoire de 5 à 10 cmH2O. Attention : sur le Vivo 50, la pression inspiratoire (« Insp. Pressure ») est la pression de pointe totale, pas la différence entre pression inspiratoire et expiratoire.
  - Select: Ventilation mode: Pressure; Breath mode: assist/control; Inspiratory pressure: 8-20cmH20; Expiratory pressure: 5-10cmH20
    → Choisir : « Ventilation Mode » Pressure ; « Breath Mode » Assist/Control ; « Insp. Pressure » 8–20 cmH2O ; pression expiratoire (« PEEP ») 5–10 cmH2O.
  - Application of the facemask requires care and patience in order to improve patient tolerance. Start with the lowest pressure setting and place it near the patient’s face. Once the patient is used to the sensation, the mask can be held tightly onto the face unstrapped first, then finally strapped firmly and pressure built up incrementally.
    → Poser le masque demande du soin et de la patience pour qu'il soit bien toléré. Commencer avec la pression la plus basse et approcher le masque du visage. Quand le patient est habitué, tenir le masque fermement sur le visage sans les sangles, puis le sangler fermement et monter la pression par paliers.
- [ ] **Guide de mise en route rapide** (p.16, Quick setup guide):
  - 1. Switch on the Vivo 50 main power using the on/off switch on the left side panel.
    → 1. Allumer le Vivo 50 avec l'interrupteur marche/arrêt du panneau latéral gauche.
  - 2. Press the start/stop button on the front panel until the progress bar is filled.
    → 2. Appuyer sur le bouton Start/Stop, sur la face avant, jusqu'à ce que la barre de progression soit pleine.
  - 3. Connect the oxygen
    → 3. Brancher l'oxygène.
  - 4. Set up the correct circuit – leakage valve circuit for CPAP. Active exhalation valve circuit for NIV / IPPV.
    → 4. Monter le bon circuit : circuit à valve de fuite pour la CPAP, circuit à valve expiratoire active pour la VNI et la ventilation invasive.
  - 5. Run the pre-use test
    → 5. Faire le test avant utilisation (« Pre-use Test »).
  - 6. Adjust the pressure alarm settings: High pressure: 35cmH20; Low pressure: 10cmH20
    → 6. Régler les alarmes de pression : « High Pressure » 35 cmH2O ; « Low Pressure » 10 cmH2O.
  - 7. Set the ventilation parameter settings.
    → 7. Régler les paramètres de ventilation.
  - For mechanical ventilation, start with VCV(A): Tidal Volume 6-8ml/kg (approx 400ml in the average adult); PEEP 5.0 cmH2O; breath rate 12 bpm; Insp. Time 1.6 s; I:E ratio 1:2; Rise Time 3; Insp. Trigger 2
    → Ventilation invasive : commencer en VCV(A) : « Tidal Volume » 6–8 ml/kg (environ 400 ml chez l'adulte moyen) ; « PEEP » 5,0 cmH2O ; « Breath Rate » 12/min ; « Insp. Time » 1,6 s ; I:E 1:2 ; « Rise Time » 3 ; « Insp. Trigger » 2.
  - For NIV: Ventilation mode: Pressure; Breath mode: assist/control; Inspiratory pressure: 8-20cmH20; Expiratory pressure: 5-10cmH20
    → VNI : « Ventilation Mode » Pressure ; « Breath Mode » Assist/Control ; « Insp. Pressure » 8–20 cmH2O ; pression expiratoire 5–10 cmH2O.
  - For CPAP: Pressure: 5-12cmH20
    → CPAP : pression 5–12 cmH2O.
- [ ] **Notes added by Claude on the protocol page:** Interrupteur ON/OFF : sur le côté droit de l'appareil (p.4). Le guide rapide (p.16) dit « panneau latéral gauche » : d'après l'équipe, c'est bien le côté droit (à confirmer sur l'appareil). / VNI : l'appareil accepte les deux circuits (p.15) ; le guide rapide de l'hôpital demande le circuit à valve expiratoire pour la VNI (p.16). La CPAP se fait toujours avec le circuit à fuite.
- [ ] **Regarder le patient d'abord** (geste): Devant toute alarme ou tout changement, le patient passe avant l'appareil. Étapes : Regarder d'abord le patient : conscience, couleur, mouvements du thorax, SpO2 sur le moniteur patient. / Puis l'interface : masque bien posé, canule en place et perméable. / Puis le circuit : branché, pas plié, pas d'eau dedans. / Enfin l'appareil : mode, réglages, limites d'alarme. / Patient demi-assis s'il le tolère : il respire mieux. / Si le patient va mal : ventiler au ballon avec de l'oxygène et appeler le médecin responsable du patient.
- [ ] **Allumer et démarrer** (geste): Le ventilateur s'allume par le bouton latéral, puis démarre la ventilation quand on maintient Start/Stop. Étapes : Appuyer sur le bouton latéral : l'appareil s'allume en veille. / Sur un vrai appareil : faire le test avant utilisation (non simulé ici). / Vérifier le circuit (« Others » → « Patient Circuit »), le mode (« Mode ») et les réglages (« Setup ») selon la prescription. / Régler les alarmes (« Alarm »). / Brancher le patient, puis maintenir Start/Stop jusqu'à ce que la barre soit pleine. Erreurs : Démarrer avant d'avoir vérifié les réglages laissés par le patient précédent. / Oublier de changer de circuit entre un patient au masque et un patient trachéotomisé.
- [ ] **Arrêter et éteindre** (geste): L'arrêt demande deux gestes, pour éviter un arrêt par erreur. Étapes : Maintenir Start/Stop jusqu'à ce que la barre soit pleine. / Dans les 10 secondes, appuyer sur le bouton latéral pour confirmer l'arrêt. / L'appareil repasse en veille. Appuyer encore sur le bouton latéral pour l'éteindre. Erreurs : Débrancher le patient avant d'avoir arrêté : l'alarme de pression basse se déclenche.
- [ ] **Mode domicile** (geste): En mode domicile, les réglages sont verrouillés : le patient ou la famille ne peut pas les changer par erreur. Étapes : « Mode » → « Device Mode » → « Home », puis confirmer avec le bouton « Yes ». / Pour revenir en mode clinique : maintenir − et + ensemble jusqu'à ce que la barre soit pleine. Erreurs : Laisser l'appareil en mode clinique quand le patient retourne dans le service ou chez lui.
- [ ] **Type de circuit** (geste): Deux circuits : le circuit à valve de fuite (« Leakage ») et le circuit à valve expiratoire active (« Exhalation Valve »). La CPAP se fait avec le circuit à fuite ; un patient intubé ou trachéotomisé est ventilé avec le circuit à valve expiratoire. Départ : Avant de brancher : regarder le circuit monté sur l'appareil, puis le réglage « Patient Circuit ». Les deux doivent être pareils. Étapes : Reconnaître le circuit (photos du protocole de l'hôpital, p.5) : le circuit « Leakage » est un tuyau simple qui finit par un embout violet avec un petit orifice de fuite : c'est par là que sort l'air expiré. Le circuit « Exhalation Valve » a une valve ronde grise près du patient, avec de petits tuyaux fins qui reviennent à l'appareil. / « Others » → « Patient Circuit » : « Leakage » ou « Exhalation Valve ». Le changement n'est possible qu'en veille. / Pour passer de la CPAP à la ventilation invasive (ou l'inverse) : éteindre complètement l'appareil, monter le nouveau circuit, puis refaire le test avant utilisation (« Others » → « Pre-use Test »). Le test doit reconnaître le circuit monté. / Avec ces deux circuits, utiliser un masque NON ventilé (voir la fiche « Masque ventilé ou non ventilé »). Erreurs : Garder le réglage « Leakage » pour un patient intubé ou trachéotomisé : les volumes affichés et les alarmes sont faux. / Réglage « Patient Circuit » différent du circuit monté. / Changer de circuit sans refaire le test avant utilisation. / Utiliser un circuit simple sans valve avec un masque non ventilé : l'air expiré n'a aucune sortie, le patient réinhale son CO2. DANGER. / Couvrir l'orifice de fuite de l'embout violet (drap, oreiller) : l'air expiré ne sort plus.
- [ ] **Masque ventilé ou non ventilé** (geste): Un masque ventilé a de petits orifices (sur la coque ou le coude) par où sort l'air expiré. Un masque non ventilé n'en a pas. À l'HVMM, avec le circuit à valve de fuite et le circuit à valve expiratoire, on utilise un masque NON ventilé : c'est la valve du circuit qui laisse sortir l'air. Départ : Regarder le masque : y a-t-il des orifices ? Lire l'étiquette du masque ou du coude (« vented », « non-vented », « NV »). Puis regarder le circuit : a-t-il une valve ? Étapes : Circuit à valve de fuite (« Leakage ») ou à valve expiratoire (« Exhalation Valve ») : masque non ventilé. / Circuit simple à une branche, sans valve (celui d'autres appareils) : il faut un masque ventilé, sinon l'air expiré ne sort pas. / Il doit toujours y avoir une sortie pour l'air expiré : la valve du circuit, ou les orifices du masque. / Dans le simulateur : les boutons « Circuit monté » et « Masque » du patient. Essayez un circuit simple avec un masque non ventilé, et regardez ce qui se passe. Erreurs : Masque non ventilé sur un circuit simple sans valve : aucune sortie pour l'air expiré, réinhalation du CO2, le patient devient somnolent et s'épuise. DANGER. / Masque ventilé sur le circuit à fuite ou à valve expiratoire : fuite en plus, volumes faux, alarmes de fuite. / Boucher les orifices d'un masque ventilé (drap, oreiller, pansement).
- [ ] **Pause audio des alarmes** (geste): Le bouton de pause audio (cloche barrée) coupe le son des alarmes pendant 60 secondes. L'alarme reste affichée. Étapes : Appuyer sur la pause pour travailler au calme. / Regarder le patient, corriger la cause. / Si l'alarme revient, chercher encore la cause. Erreurs : Mettre en pause et partir. / Changer la limite d'alarme pour faire taire une alarme.
- [ ] **CPAP** (reglage): Une pression positive continue, la même à l'inspiration et à l'expiration. Elle ouvre les alvéoles fermées et améliore l'oxygénation. Le patient respire seul : elle n'aide pas à éliminer le CO2. Départ : Souvent 5 à 10 cmH2O, selon la prescription, à augmenter par paliers de 1 à 2 cmH2O selon la SpO2. Erreurs : Choisir la CPAP pour un patient qui respire trop peu (somnolent, hypercapnique) : il lui faut une aide inspiratoire. / Un masque qui fuit : la pression n'est pas maintenue.
- [ ] **P insp (aide ou pression inspiratoire)** (reglage): La pression envoyée à chaque inspiration. La différence P insp − PEEP fait le volume courant. Départ : En VNI pour hypercapnie, la P insp est souvent montée vers 20 cmH2O en 10 à 30 minutes, selon la prescription. Erreurs : Trop basse : petits volumes, le CO2 ne baisse pas. / Trop haute : fuites, inconfort, efforts du patient qui ne déclenchent plus de cycle.
- [ ] **PEEP** (reglage): La pression gardée en fin d'expiration. Elle garde les alvéoles ouvertes et, au masque, aide à évacuer le CO2 du circuit. Départ : Souvent 4 à 5 cmH2O au masque, selon la prescription. Erreurs : La PEEP s'ajoute : avec P insp 20 et PEEP 5, l'aide n'est que de 15 cmH2O.
- [ ] **Montée (temps de montée)** (reglage): La vitesse à laquelle la pression monte au début de l'inspiration. 1 = la plus rapide, 9 = la plus lente. Départ : Rapide pour un patient essoufflé ou BPCO, plus lente si la montée est inconfortable.
- [ ] **Trigger inspiratoire** (reglage): La sensibilité avec laquelle l'appareil détecte le début d'un effort du patient. 1 = le plus sensible, 9 = le moins sensible. Départ : Assez sensible (bas) pour que chaque effort déclenche un cycle, sans autodéclenchement. Erreurs : Trop peu sensible : le patient fait des efforts que l'appareil ne suit pas (fréquence affichée plus basse que celle du patient). / Trop sensible : l'appareil se déclenche tout seul, surtout s'il y a une fuite.
- [ ] **Trigger expiratoire** (reglage): Quand l'appareil arrête l'inspiration : quand le débit a baissé de 10 % (1) à 90 % (9) par rapport à son pic. Un chiffre bas arrête l'inspiration plus tôt. Départ : Pour un patient BPCO : plutôt tôt (chiffre bas) pour lui laisser le temps d'expirer. Erreurs : Trop tard (chiffre haut) chez le BPCO : inspiration longue, l'air reste piégé et les efforts suivants ne déclenchent plus de cycle. / Avec une grosse fuite, le débit ne baisse pas assez : l'inspiration se prolonge.
- [ ] **Ti min et Ti max (PSV)** (reglage): Les durées minimale et maximale d'une inspiration en aide inspiratoire. Erreurs : Ti max trop long avec une fuite : inspirations interminables.
- [ ] **Fréquence et Ti de secours (PSV)** (reglage): Si le patient ne déclenche pas de cycle assez souvent, l'appareil envoie des cycles de secours à cette fréquence. Départ : En VNI pour hypercapnie, souvent 16 à 20/min selon la prescription.
- [ ] **PCV(A) : ventilation en pression contrôlée assistée** (reglage): L'appareil envoie la pression réglée pendant le Ti réglé, à la fréquence réglée ; le patient peut déclencher des cycles en plus. Le volume dépend des poumons : il baisse si les poumons ou la canule se bouchent. Départ : Viser un Vt d'environ 6 à 8 ml/kg de poids idéal, selon la prescription. Erreurs : Ne pas régler d'alarme Vt bas : un bouchon ou des sécrétions passent inaperçus.
- [ ] **VCV(A) : ventilation en volume contrôlé assisté** (reglage): L'appareil envoie le volume réglé. Si le passage se rétrécit (sécrétions, canule pliée ou bouchée), c'est la pression qui monte. Départ : Vt d'environ 6 à 8 ml/kg de poids idéal, selon la prescription. Erreurs : Monter la limite de pression haute au lieu de chercher la cause.
- [ ] **Pression haute** (alarme): La pression a atteint la limite pendant 3 cycles de suite. L'appareil arrête chaque inspiration à la limite : le patient reçoit moins de volume. Étapes : Regarder d'abord le patient : conscience, couleur, mouvements du thorax, SpO2 sur le moniteur patient. / Le patient tousse, se bat contre l'appareil ? / Canule bouchée par des sécrétions : aspirer. / Canule ou circuit plié, eau dans le circuit. / Si vous ne trouvez pas la cause ou si le patient va mal : ventiler au ballon avec de l'oxygène et appeler le médecin responsable du patient. Erreurs : Monter la limite pour faire taire l'alarme.
- [ ] **Pression basse** (alarme): La pression n'a pas atteint la limite depuis 15 secondes. Première cause : un débranchement. Étapes : Regarder d'abord le patient : conscience, couleur, mouvements du thorax, SpO2 sur le moniteur patient. / Circuit débranché du masque, de la canule ou de l'appareil : rebrancher. / Grosse fuite au masque : repositionner. / Ballonnet de canule dégonflé. / Si vous ne trouvez pas la cause ou si le patient va mal : ventiler au ballon avec de l'oxygène et appeler le médecin responsable du patient.
- [ ] **PEEP haute** (alarme): La PEEP mesurée est au-dessus de la PEEP réglée depuis 15 secondes. Étapes : Regarder d'abord le patient : conscience, couleur, mouvements du thorax, SpO2 sur le moniteur patient. / Le patient n'a pas le temps d'expirer (fréquence élevée, inspiration trop longue) ? / Circuit ou valve expiratoire bouchés ? / Si vous ne trouvez pas la cause ou si le patient va mal : ventiler au ballon avec de l'oxygène et appeler le médecin responsable du patient.
- [ ] **PEEP basse** (alarme): La PEEP mesurée est en dessous de la PEEP réglée depuis 60 secondes. Étapes : Regarder d'abord le patient : conscience, couleur, mouvements du thorax, SpO2 sur le moniteur patient. / Fuite au masque ou au circuit. / Débranchement partiel. / Si vous ne trouvez pas la cause ou si le patient va mal : ventiler au ballon avec de l'oxygène et appeler le médecin responsable du patient.
- [ ] **Vt haut** (alarme): Le volume courant est au-dessus de la limite depuis 15 secondes. Étapes : Regarder d'abord le patient : conscience, couleur, mouvements du thorax, SpO2 sur le moniteur patient. / Le patient respire plus fort (douleur, agitation) ? / Fuite (en circuit à fuite, le volume mesuré peut être faux). / Si vous ne trouvez pas la cause ou si le patient va mal : ventiler au ballon avec de l'oxygène et appeler le médecin responsable du patient.
- [ ] **Vt bas** (alarme): Le volume courant est en dessous de la limite depuis 15 secondes. Priorité haute. Étapes : Regarder d'abord le patient : conscience, couleur, mouvements du thorax, SpO2 sur le moniteur patient. / Sécrétions dans la canule : aspirer. / Fuite au masque ou débranchement. / Le patient se fatigue (en PSV, il fait moins d'efforts). / Si vous ne trouvez pas la cause ou si le patient va mal : ventiler au ballon avec de l'oxygène et appeler le médecin responsable du patient.
- [ ] **Volume minute haut** (alarme): La ventilation minute est au-dessus de la limite. Étapes : Regarder d'abord le patient : conscience, couleur, mouvements du thorax, SpO2 sur le moniteur patient. / Le patient respire plus vite (douleur, fièvre, angoisse) ? / Autodéclenchement par une fuite. / Si vous ne trouvez pas la cause ou si le patient va mal : ventiler au ballon avec de l'oxygène et appeler le médecin responsable du patient.
- [ ] **Volume minute bas** (alarme): La ventilation minute est en dessous de la limite. Étapes : Regarder d'abord le patient : conscience, couleur, mouvements du thorax, SpO2 sur le moniteur patient. / Le patient respire moins (somnolence, morphiniques) ? / Fuite, débranchement, sécrétions. / Si vous ne trouvez pas la cause ou si le patient va mal : ventiler au ballon avec de l'oxygène et appeler le médecin responsable du patient.
- [ ] **Fréquence haute** (alarme): La fréquence est au-dessus de la limite. Étapes : Regarder d'abord le patient : conscience, couleur, mouvements du thorax, SpO2 sur le moniteur patient. / Le patient est-il en détresse ? / Autodéclenchement (trigger trop sensible, fuite). / Si vous ne trouvez pas la cause ou si le patient va mal : ventiler au ballon avec de l'oxygène et appeler le médecin responsable du patient.
- [ ] **Apnée** (alarme): Aucun cycle déclenché par le patient pendant le délai réglé. Étapes : Regarder d'abord le patient : conscience, couleur, mouvements du thorax, SpO2 sur le moniteur patient. / Le patient est-il réveillable ? Respire-t-il ? / Trigger trop peu sensible. / Si vous ne trouvez pas la cause ou si le patient va mal : ventiler au ballon avec de l'oxygène et appeler le médecin responsable du patient.
- [ ] **Fuite importante** (alarme): La fuite non intentionnelle est au-dessus de la limite. Étapes : Regarder d'abord le patient : conscience, couleur, mouvements du thorax, SpO2 sur le moniteur patient. / Masque mal posé ou mal serré : repositionner. / Bouche ouverte sous masque nasal. / Circuit percé ou mal branché. / Si vous ne trouvez pas la cause ou si le patient va mal : ventiler au ballon avec de l'oxygène et appeler le médecin responsable du patient. Erreurs : Serrer très fort le masque : blessure du nez, inconfort.
- [ ] **Réinhalation** (alarme): Le circuit est réglé sur « Leakage » mais l'appareil ne mesure presque pas de fuite : l'air expiré ne sort peut-être pas, et le patient réinhale son CO2. Étapes : Regarder le patient d'abord : conscience, respiration, SpO2. / Chercher la sortie de l'air expiré : la valve de fuite du circuit est-elle là et libre ? Si le circuit n'a pas de valve, le masque est-il ventilé ? / Vérifier le réglage « Patient Circuit » : il doit être celui du circuit monté (faire le test avant utilisation en veille). / Si le patient est somnolent, épuisé ou désature : appeler le médecin responsable du patient. Erreurs : Couper le son et repartir sans chercher la cause. / Boucher la valve de fuite ou les orifices du masque pour « réduire la fuite ».

### Apprendre (D1 lessons, D2 quiz): `content/sites/mandritsara/apprendre/lecons.json`, `content/sites/mandritsara/apprendre/quiz.json`

#### Intubation éveillée (fibroscopie) (HVMM, « Awake fibreoptic intubation HVMM »): French translation by Claude

- [ ] **Fixes:** « Con rm », « e cacy » : lettres « fi », « ffi » perdues dans le PDF, rétablies (« Confirm », « efficacy »). « max ow » lu comme « max flow ».
- [ ] **Intubation éveillée : 7 règles** (Awake Intubation):
  - 1. Prepare EVERYTHING before patient enters.
    → 1. Tout préparer AVANT que le patient entre.
  - 2. Stay calm, quiet & patient.
    → 2. Rester calme, silencieux et patient.
  - 3. Educate team and the patient.
    → 3. Expliquer à l'équipe et au patient.
  - 4. Maintain oxygen throughout procedure. (i.e Nasal prongs max flow)
    → 4. Garder l'oxygène pendant toute la procédure (par ex. lunettes nasales, débit maximal).
  - 5. Take time for Local anaesthetic to work. (Repeat as needed).
    → 5. Laisser à l'anesthésique local le temps d'agir (recommencer si besoin).
  - 6. Be ready and willing to postpone procedure.
    → 6. Être prêt à reporter la procédure, et accepter de le faire.
  - 7. Confirm placement BEFORE General anaesthetic. (Carina + ETCO₂)
    → 7. Confirmer la position de la sonde AVANT l'anesthésie générale (carène + EtCO₂).
- [ ] **Anesthésie topique : lidocaïne** (Topicalisation):
  - Lignocaine (1-10%)
    → Lidocaïne (1–10 %)
  - Onset: 5 min
    → Délai d'action : 5 min
  - Peak plasma concentration in 20-30 mins
    → Concentration plasmatique maximale en 20–30 min
  - Duration of action: 30-60 min
    → Durée d'action : 30–60 min
  - Terminal elimination half-life: 1.5 - 2 h
    → Demi-vie d'élimination : 1,5–2 h
  - Total Dose MUST NOT exceed 9mg/kg
    → La dose totale NE DOIT PAS dépasser 9 mg/kg
  - E.g. 60KG = 540mg total:
    → Par ex. 60 kg = 540 mg au total :
  - Nebuliser: 10mL 2% lignocaine (200mg) (note some will be lost in vapour)
    → Nébuliseur : 10 ml de lidocaïne 2 % (200 mg) (une partie se perd dans la vapeur)
  - McKenzie technique to nose: 5mL 2% lignocaine (100mg)
    → Technique de McKenzie, nez : 5 ml de lidocaïne 2 % (100 mg)
  - McKenzie technique to mouth/throat: 5mL 2% lignocaine (100mg)
    → Technique de McKenzie, bouche/gorge : 5 ml de lidocaïne 2 % (100 mg)
  - McKenzie technique spray as you go: 5mL 2% lignocaine (100mg)
    → Technique de McKenzie, « spray as you go » : 5 ml de lidocaïne 2 % (100 mg)
  - Use Atomisers! “Increased tolerance and efficacy (surface area of local anaesthetic is increased).”
    → Utilisez des atomiseurs ! « Meilleure tolérance et meilleure efficacité (la surface couverte par l'anesthésique local est plus grande). »
- [ ] **Nébuliseur, McKenzie, « spray as you go »** (Nebuliser · McKenzie technique · Spray as you go):
  - Nebuliser: The patient is instructed to breathe in through the nose.
    → Nébuliseur : on demande au patient d'inspirer par le nez.
  - McKenzie technique: Oxygen hose 4 L/min. 3-way tap. Syringe. Catheter (20-gauge). Local 1-2 mL doses.
    → Technique de McKenzie : tuyau d'oxygène à 4 L/min, robinet à 3 voies, seringue, cathéter (20 G). Anesthésique local par doses de 1–2 ml.
  - Spray as you go: (Local tap off when not injecting + No suction when injecting)
    → « Spray as you go » : (robinet de l'anesthésique local fermé quand on n'injecte pas + pas d'aspiration pendant l'injection)
- [ ] **Calculated with the weight:** Dose totale maximale de lidocaïne 9 mg/kg × kg, and in ml of lidocaïne 2 % (20 mg/ml).
#### La meilleure position pour l'intubation (HVMM, « La meilleure position pour l'intubation » (adulte, enfant, bébé)): the sheet's own French

- [ ] **Fixes:** « reni ement » : lettres « ffl » perdues dans le PDF, rétablies (« reniflement »). / Les photos des fiches ne sont pas reprises.
- [ ] **Adulte:** Élévation de la tête + Extension du cou / La tête sur lit + Extension du cou
- [ ] **Enfant:** « Position de reniflement » / Légère élévation de la tête + extension du cou.
- [ ] **Bébé:** « Position de reniflement » / Serviette pliée sous les épaules + légère extension du cou.
#### Urgences et gestion des voies aériennes (HVMM, « Airway Emergencies » (JA, avril 2024 ; version longue, en français)): the sheet's own French

- [ ] **Fixes:** Chaque phrase apparaît deux fois dans les diapositives (texte et notes) : gardée une fois. / Les vidéos, photos et le graphique de désaturation ne sont pas repris. / « Quelqu'un doit pilote l'avion » → « doit piloter ».
- [ ] **Pourquoi ce sujet est important:** Environ 80% des accidents d’avion sont dus à des erreurs humaines. / Le même type d'erreurs humaines dans l'aviation est également présent dans les urgences des voies respiratoires. / Nous ne pouvons pas éviter entièrement les erreurs humaines, mais nous pouvons apprendre à mieux les gérer.
- [ ] **Conscience situationnelle : identifier:** Nous n’arriverons pas à identifier un problème si nous... / Sommes distraits (Par exemple; facebook, vidéos, jeux). / Sommes fixés sur une tâche. / Faisons une évaluation préopératoire inadéquate (signes vitaux de base, poids, voies respiratoires…). / Permettons la rupture de la communication. / Ignorer ou ne pas faire confiance aux faits (par exemple, faibles saturations d'O2). / N'arrivons pas à entretenir et à préparer l'équipement. / Fixons des limites d’alarme incorrectes ou ne les vérifions pas. / Avons une formation insuffisante. / Sommes paresseux. / Sommes fatigués ou à court de personnel. / Faisons des raccourcis : « c'est juste une procédure rapide... ».
- [ ] **Conscience situationnelle : comprendre:** Nous ne pourrons pas comprendre quelque chose si… / Nous n'avons pas assez d'expérience et de formation. / Nous sommes fiers, arrogants ou trop confiants. / Nous sommes surchargés d’informations. / Nous sommes biaisés (à cause de l’expérience passée). / Nous ne gérons pas la pression (de l’urgence ou d’autres personnes). / Nous obtenons une vision tunnel et ne sommes pas en mesure de voir le tableau complet. / Nous ne prenons pas le temps de comprendre. / Nous sommes fixés sur une tâche.
- [ ] **Conscience situationnelle : prédire et planifier:** Nous ne serons pas en mesure de prédire ce qui s’en vient ou de mettre en œuvre le meilleur plan si… / Nous paniquons. / Nous n'appelons pas à l'aide tôt. / Nous ne détectons et ne comprenons pas toutes les informations pertinentes. / Nous n'avons pas réussi à préparer et à communiquer notre plan B. / Nous manquons de suffisamment d'expérience. / Nous sommes fiers ou arrogants. / Nous n'écoutons pas et ne répondons pas aux autres. / Nous n'avons pas pratiqué de scénarios. / Nous avons une surcharge sensorielle. / Nous sommes submergés par la pression (de l'urgence ou d'autres personnes). / Nous avons une vision tunnel. / Nous sommes trop confiants.
- [ ] **Leadership:** « Établir et maintenir la sensibilisation, la responsabilité et le contrôle de la situation. » Quelqu'un doit piloter l'avion ! / Écoutez bien et continuez à communiquer calmement et clairement avec l’équipe en utilisant «communication en boucle fermée»… Par exemple; 1️⃣ Infirmière anesthésiste : «Manoa, donnez-moi le laryngoscope vidéo avec un tube de taille 7 s'il vous plaît.» 2️⃣ Manoa: «D’accord, je vais chercher le laryngoscope vidéo avec un tube de taille 7.» .... (30 secondes plus tard) «Le laryngoscope vidéo avec un tube de taille 7 est maintenant prêt.» (Ça va éviter tout malentendu concernant qui et quoi). / Établir des rôles avant les urgences. / Travaillez en équipe au lieu de le faire tout seul. / Prenez la situation dans son ensemble et maintenez une large sensibilisation au lieu de geler ou de se fixer sur une tâche. / Rappelez-vous que normalement le chef d’équipe est la personne la plus expérimentée dans la salle, mais nous ne devons jamais « supposer » qu'il est pleinement conscient de la situation et que c'est son rôle de sauver la situation par lui-même. / Soyez prêt à prendre ou à remettre le contrôle « clairement » en cas de besoin. / Donner à une seule personne les moyens de maintenir la responsabilité du contrôle de la situation d'urgence. Dirigez-leur vos préoccupations et vos idées. / Gardez le contrôle et ne tardez jamais à demander de l'aide. / Encouragez vos assistants à s'exprimer. Demandez-leur ce qu'ils pensent et écoutez-les. / Les bons chef d’équipe aident les autres à faire de leur mieux. Les chef d’équipe ont besoin que les autres soient prêts, tout comme les bons pilotes ont besoin que les copilotes soient prêts.
- [ ] **Communication:** Nous ne communiquerons pas … / Si nous arrêtons de parler. / Si nous ne reconnaissons pas que « tout le monde a une voix et tout le monde doit être entendu ». / Si nous n’écoutons pas bien : le contact visuel, le langage corporel. / Si nous ne sommes pas conscients des différences culturelles. / Si nous ne sommes pas honnêtes ou si nous cachons des informations. / Si nous ne sommes pas accessibles. / Si nous ne sommes pas assertifs en cas de besoin. / Si nous utilisons des mots complexes et des phrases longues. Surtout avec plusieurs langues. / Si nous ne sommes pas spécifiques. / Si nous n’utilisons pas de noms de personnel. / Si nous ne répondons pas aux gens, ils cesseront d’offrir des informations qui pourraient sauver une vie. / Si nous ne continuons pas à communiquer à haute voix. Les gens doivent savoir ce qui se passe et ce qui doit se passer ensuite. Ils ne peuvent pas lire dans vos pensées. Ne laissez pas la communication se tarir. Restez calme, respectueux et accessible.
- [ ] **Toujours prêt:** Faites régulièrement des contrôles de sécurité même s'il n'y a pas de patient. / Corrigez immédiatement tout ce qui ne fonctionne pas correctement. / Retirez l'équipement cassé et informez l'équipe. / Ne rentrez pas chez vous avant d'avoir garanti que tout est propre et prêt. Pas assez de temps ? Planifiez à l'avance et travaillez en équipe pour y arriver. / Assurez-vous d'avoir ce dont vous pourriez avoir besoin avant d'en avoir besoin : détails du patient, personnel supplémentaire, équipement supplémentaire, différentes tailles. / Rappelez-vous que la fin de l'opération est comme l'atterrissage de l'avion. L'atterrissage est tout aussi complexe et sérieux que le décollage. / Ne retirez jamais les choses essentielles pendant que le patient est encore sous vos soins. Par exemple : votre observation directe, l'équipement de surveillance, l'équipement de ventilation et l'équipement d'aspiration. / N'acceptez pas d'excuses telles que : "il n'y a pas assez de temps" ou "il y a trop de travail". / N'amenez pas de patients dans la salle avant que la salle ne soit propre et prête. / Ne fermez pas les yeux sur quelque chose parce que c'est le travail de quelqu'un d'autre. / Travaillez toujours ensemble et cherchez des moyens de vous améliorer.
- [ ] **Le concentrateur d'oxygène : filtre propre, 10 L/min au maximum:** « Si nous allons utiliser l'équipement de manière incorrecte ou l'utiliser lorsqu'il est sale, NOUS NE SOMMES PAS PRÊTS » / Une histoire sur un patient ayant des voies respiratoires difficiles : « Intubation difficile, oxygénation difficile, débitmètre O2 réglé sur le débit maximal, la saturation en oxygène du patient est restée faible... » / L'analyseur d'O2 s'est allumé et mesurait une concentration d'environ 50 % du concentrateur d'O2... / Réglage incorrect identifié ! Débitmètre d'oxygène réduit pour le régler correctement à 10LPM. / Filtre sale identifié ! Puis retiré. L'analyseur d'O2 a ensuite montré le concentrateur O2 % de saut de près de 40 % de plus. / Et heureusement, l'équipe a pu sécuriser les voies respiratoires et le patient a survécu. / Rappelez-vous : Le débit maximal sur le débitmètre d'O2 n'est pas égal à 100 % de concentration d'O2 ! (90 % est le maximum SI les filtres sont propres et que le débit est réglé à 10 LPM ou moins.) / Équipement sale et paramètres incorrects = infections évitables, blessures et décès ! / Fait : Les concentrateurs d'oxygène peuvent fournir des concentrations d'O2 de 90 %... Mais que se passe-t-il lorsque vous tournez le débitmètre au-delà du réglage maximal ? Par Exemple, Au-delà De 10 LPM... / En environ 30 secondes, la concentration d'O2 commence à baisser. Après 45 secondes supplémentaires, la concentration d'O2 est tombée à seulement 57,5 %. / N'allez pas au-delà du réglage maximum ! En cas d'urgence, vous avez besoin d'une concentration maximale d'O2 !
- [ ] **Les 4 P et le travail d'équipe:** Les 4 P (PPPP) : “Planning prevents poor performance”. (« La planification empêche les mauvaises performances ») / Évaluez votre patient afin de savoir quel outil utiliser. / Planifiez ce que vous faites et les outils dont vous avez besoin. / Communiquez le plan à l'équipe afin qu'elle puisse vous aider. / Préparez tous vos outils avant d’en avoir besoin. / «Travailler ensemble et le travail sera plus facile.» Demandez toujours de l'aide et offrez toujours de l'aide. / N'attendez pas qu'on vous dise d’aider. Anticipez ce qui va se passer et utilisez votre initiative. Exemples : / Observez et signalez les signes vitaux du patient. / Proposer d'aider à optimiser la position : BURP, Élévation de la tête, Ventilation afin que l'opérateur puisse tenir le masque avec 2 mains. / Gardez l’équipement à portée de main : bougie, guedels, tubes, aspiration... / Gardez une trace du temps et le nombre de tentatives effectuées pour sécuriser les voies respiratoires. / Obtenez plus d'aide.
- [ ] **Position, position, position:** Donnez à votre patient la meilleure chance d’être bien oxygéné : «Ouvrez la voie aérienne !» / Donnez à votre première tentative de sécuriser les voies respiratoires la meilleure chance de succès en positionnant correctement le patient pour intubation. / Au lieu de faire plusieurs tentatives d’intubation, envisagez de repositionner le patient. / Retirez tout l’équipement inutile de la zone. / Gardez l'équipement essentiel à portée de main.
- [ ] **Pré-oxygénation:** « La pré-oxygénation est l'administration d'oxygène à un patient avant l'intubation pour prolonger « le temps d'apnée en toute sécurité ». » / Aucune fuite. 10LPM de 100 % d'oxygène. Min 3 minutes 20 secondes de bonne ventilation. / Rappelez-vous que la saturation en oxygène à 100 % ne signifie pas que le patient est suffisamment pré-oxygéné. / L’objectif est d’augmenter les réserves d’oxygène dans les poumons en éliminant l’nitrogène gazeux. / Préoxygénez chaque patient à chaque fois. Au début, les voies respiratoires peuvent sembler faciles, mais elles sont en fait très difficiles. / Pré-oxygéner le patient pour la bonne période de temps avec le bon volume de respiration avant la sédation si possible. / Tout au long de la période de pré-oxygénation, assurez-vous que les voies respiratoires ne sont pas du tout obstruées et que vous avez un joint de masque efficace (c'est-à-dire pas de fuite !). / La pré-oxygénation optimale est obtenue lorsque ETO2 = 90 %, (Mais nous n'avons pas l'équipement pour mesurer cela ici... Nous devons imaginer que les réserves augmentent tout en suivant le temps et une bonne technique de ventilation.). / La pré-oxygénation optimale est généralement obtenue après un minimum de 3 minutes de ventilation de bonne qualité avec un débit d'au moins 10 LPM de 100 % d'O2. Mais, nous ne pouvons fournir qu'un maximum de 90 % d'O2 à nos patients avec nos concentrateurs d'O2... / Par conséquent, nous avons logiquement besoin d'au moins 10 % de temps en plus pour atteindre des niveaux de pré-oxygénation sûrs en raison de la concentration plus faible d'oxygène qui pénètre dans le patient. Ainsi, un minimum de 3 minutes se transforme en un minimum de 3 minutes 20 secondes. / Problèmes de pré-oxygénation... Fuite de masque... Sans joint parfait, les patients aspireront un mélange d'air ambiant et donc un o2 % inspiratoire inférieur. / Tous nos patients reçoivent moins de 100 % d'O2 avec nos concentrateurs d'oxygène (au mieux, ils ne produisent que 90 % d'O2). / Si le filtre est sale ou si l'opérateur tourne le débitmètre O2 au-delà de 10LPM, la concentration d'O2 diminuera considérablement ! / Les patients malades se désaturent plus rapidement. / Les patients obèses et pédiatriques se désaturent le plus rapidement.
- [ ] **Appel à l'aide tôt:** Le meilleur moment pour trouver quelqu'un pour vous aider est avant d'en avoir besoin. Demandez-vous « aurai-je besoin d'aide ? » Puis allez le chercher avant de commencer. / Ne commencez jamais sans quelqu'un d'autre dans la salle prêt à vous aider. / Il est beaucoup mieux d’avoir de l’aide et de ne pas en avoir besoin, que d’avoir besoin d’aide et de ne pas l’avoir! / L'alarme bruyante est de la musique aux oreilles de vos patients. N'attendez pas que votre patient soit en train de mourir ! Demandez à quelqu'un de l'activer si vous êtes inquiet, si votre patient se détériore ou si vous avez besoin de plus d'aide rapidement. / L'alarme est bien meilleure que de simplement crier à «Quelqu’un !» pour obtenir de l'aide. Quelqu'un qui n'arrivera peut-être jamais... / L'alarme est bien meilleure que de se promener en essayant de trouver quelqu'un en cas d'urgence. Vous êtes nécessaire, alors ne supprimez pas vos compétences en quittant la salle. / Ne vous sentez jamais honte ou gêné d'activer une alarme. C'est le meilleur moyen d'obtenir de l'aide tôt. / Testez-le régulièrement et entraînez-vous à l'activer.
- [ ] **Ne continuez pas à essayer la même chose !:** Si vous pouvez oxygéner mais que vous n'avez pas réussi à intuber : ARRÊTEZ ! Prenez le temps d'évaluer la situation, puis d'élaborer le meilleur plan, puis de bien préparer l'équipe avant de continuer. / Plus de tentatives = plus de traumatisme = Pire la vue ! Mauvais conseil: «Allez! Essayez un autre fois !» / Lorsque la laryngoscopie standard a échoué... Utilisez d'autres outils d'intubation tôt (par exemple, le laryngoscope vidéo). / Suivez cette règle : un maximum de 3 tentatives au total ! (+ une seule tentative de plus d'un expert si l'expert arrive plus tard.) / Demandez : Pouvons-nous reporter l'opération ? Est-ce que le risque est justifié? / Rappelez-vous : Même si vous avez pu ventiler le patient avec le masque après avoir tenté l’intubation, cela ne signifie pas que vous serez toujours en mesure de le faire… Finalement, la technique du masque ne sera pas possible parce que vous avez endommagé les voies respiratoires et le patient peut mourir.
- [ ] **« La pratique rend parfait »:** Le moment de commencer à utiliser un nouvel outil n'est pas en cas d'urgence. C'est en ce moment. / Il ne suffit pas de le lire ou de le voir. Vous devez le faire pour l'apprendre complètement. / Utilisez TOUS vos outils avant d'avoir besoin de tous vos outils : Différentes lames et poignées de laryngoscope, Laryngoscopes vidéo, Bougies, Unités d'aspiration, Masques laryngés, Moniteurs, Oreillers, Mécanique de lit. / Entraînez-vous à aider avec des outils en dehors de votre champ de pratique... Vous n’avez pas besoin de savoir comment utiliser tous nos outils, mais vous devez savoir comment aider quelqu’un qui est formé pour les utiliser. Par exemple : Intubation par fibre optique, trachéotomie avec bistouri et bougie, cathéters d’échange de tube endotrachéal.
#### Inotropes et vasopresseurs (HDU) (HVMM, « Tutorial HDU HVMM – Cardiaque » (et « Anaesthesia (II) PAACS », oct. 22, diapositive sur les doses fortes)): the sheet's own French

- [ ] **Fixes:** Les schémas et photos des diapositives ne sont pas repris ; seuls les mots des diapositives sont gardés. / La diapositive « Traitement d’urgence » (bolus d’éphédrine et d’adrénaline) n’est pas reprise : elle écrit « Ephedrine bolus 1mg dans 10ml », alors que le protocole de réanimation dit 30 mg dans 10 ml. À corriger avant de l’ajouter.
- [ ] **Le cœur et les vaisseaux:** Cœur = pompe ; vasculaire périphérique = tuyaux / conduit. / Précharge → le cœur → postcharge. / Choc cardiogénique · Choc septique / anaphylactique · Choc hémorragique. / Principes aux Soins Intensifs : Reconnaître · Alerter · Agir.
- [ ] **Précharge = liquide:** RL ou Salé. PAS dextrose. / Isotonique / hypotonique. Débit. Transfusion.
- [ ] **Le cœur et la postcharge:** Le cœur : rythme, contractilité → inotrope. / Postcharge → vasopresseur. / Récepteurs β1 (cœur), α1 (vaisseaux), β2.
- [ ] **Dopamine, adrénaline, noradrénaline:** DOPAMINE : β1 → → → α1 (dose faible → dose forte). / ADRÉNALINE : β1 → → → α1 + β2 (dose faible → dose forte). / NORADRÉNALINE : α1 + β1. / Adrénaline > 0.2 mcg/kg/min – plus de α. Dopamine > 10 mcg/kg/min – plus de α. / DOPAMINE / ADRÉNALINE (β1) – TACHYCARDIE. NORADRÉNALINE (α1) – BRADYCARDIE.
- [ ] **Résumé:** RÉSUMÉ (1) – théorie : SEPSIS → 1. NORAD, 2. DOPA/ADR. CARDIOGÉNIQUE → 1. DOPA/ADR, 2. NORAD. / RÉSUMÉ (2) – recherche et protocoles internationaux : SEPSIS → 1. NORAD, 2. DOPA/ADR. CARDIOGÉNIQUE → DOPA/ADR, NORAD / DOBUTAMINE. ANAPHYLAXIE → ADR. / RÉSUMÉ (3) – en pratique : pathologie mixte. L’action des inotropes/vasopresseurs est mixte. Les doses fortes DOPA et ADR ont tendance à agir sur les récepteurs α1. Nécessite mesure invasive. / RÉSUMÉ (final) – COMBINER : SEPSIS → NORAD (limiter les doses) + DOPA/ADR. CARDIOGÉNIQUE → DOPA/ADR (les doses faibles) + NORAD. EN RÉALITÉ → SERA TROP MALADE POUR SURVIVRE SANS SOINS INTENSIFS.
- [ ] **Doses et administration:** Noradrénaline / Adrénaline : 0,05 – 0,5 mcg/kg/min. Dopamine / Dobutamine : 5-20 mcg/kg/min. (Débits en ml/h : voir Calculs – médicaments.) / Système d’administration : PSE ou kit perfusion. / VOIE VEINEUSE UNIQUE. SURVEILLANCE RÉGULIÈRE DU SITE IV. SURVEILLANCE RÉGULIÈRE DE LA TENSION ARTÉRIELLE.
#### Salle de réveil : douleur, nausées, température (HVMM, « Anaesthesia (II) PAACS » (oct. 22), diapositives salle de réveil et HDU): French translation by Claude

- [ ] **Fixes:** Les graphiques des audits (nausées, douleurs, incidents) ne sont pas repris.
- [ ] **Nausées et vomissements (NVPO)** (PONV):
  - Dexamethasone – Prophylaxis (NNT = 3.7). Dose: 3-6mg IV, early during surgery. Safety – generally safe
    → Dexaméthasone – prévention (NNT = 3,7). Dose : 3–6 mg IV, tôt pendant l'opération. Tolérance : en général sans danger
  - Metoclopramide – Prophylaxis (NNT = 8-10) AND treatment. Dose: 0.1mg/kg or 10mg in adults. IM/IV. Max 0.5mg/kg/day. Watch low weight adults. Safety – Extrapyramidal effects, bowel obstruction
    → Métoclopramide – prévention (NNT = 8–10) ET traitement. Dose : 0,1 mg/kg, ou 10 mg chez l'adulte. IM/IV. Maximum 0,5 mg/kg/jour. Attention aux adultes de petit poids. Effets : effets extrapyramidaux, occlusion intestinale
  - If concerned about PONV and effects on postop recovery – give prophylaxis and prescribe PRN postop
    → Si l'on craint des NVPO et leur effet sur la récupération : donner la prévention et prescrire à la demande après l'opération
- [ ] **Antalgiques chez l'adulte** (Analgesia (adults)):
  - Paracetamol: PO 1g 4x/day. <40kg – reduce dose. 500mg 4x/day. Liver failure – reduce dose.
    → Paracétamol : PO 1 g 4x/jour. < 40 kg : réduire la dose, 500 mg 4x/jour. Insuffisance hépatique : réduire la dose.
  - Ibuprofen: PO 400mg 3x/day. Avoid – kidney injury, GI bleed, pregnant, massive haemorrhage, elderly
    → Ibuprofène : PO 400 mg 3x/jour. À éviter : atteinte rénale, saignement digestif, grossesse, hémorragie massive, personne âgée
  - Tramadol: PO 50-100mg 4x/day. seizures (very rare), constipation. Caution in breastfeeding. Caution in renal/liver impairment
    → Tramadol : PO 50–100 mg 4x/jour. Convulsions (très rares), constipation. Prudence pendant l'allaitement. Prudence en cas d'insuffisance rénale ou hépatique
  - Morphine: IM 10mg 4hrly. IM over IV. Reduce in renal failure. Caution in breastfeeding. Consider spinal morphine. Know where naloxone is kept
    → Morphine : IM 10 mg toutes les 4 h. IM plutôt qu'IV. Réduire en cas d'insuffisance rénale. Prudence pendant l'allaitement. Penser à la morphine en rachianesthésie. Savoir où se trouve la naloxone
  - Amitriptyline for neuropathic pain 12.5-25mg 1x/night
    → Amitriptyline pour la douleur neuropathique : 12,5–25 mg 1x/soir
  - Ketamine for acute pain uncontrolled with morphine - 0.3mg/kg
    → Kétamine pour une douleur aiguë non contrôlée par la morphine : 0,3 mg/kg
  - IM or IV morphine? Similar but IM slower. Possible lower risk of resp depression. Need to know where naloxone is stored
    → Morphine IM ou IV ? Effet semblable, mais plus lent en IM. Peut-être moins de dépression respiratoire. Il faut savoir où est rangée la naloxone
- [ ] **Adultes et adolescents de faible poids** (What to do with underweight adults/teenagers?):
  - Reduce paracetamol dose – 500mg 4x/day
    → Réduire la dose de paracétamol : 500 mg 4x/jour
  - Same ibuprofen dose
    → Même dose d'ibuprofène
  - Reduce tramadol dose – 1-1.5mg/kg – difficult to halve!
    → Réduire la dose de tramadol : 1–1,5 mg/kg (difficile à couper en deux !)
  - Reduce morphine dose – 0.1-0.2mg/kg
    → Réduire la dose de morphine : 0,1–0,2 mg/kg
- [ ] **Antalgiques chez l'enfant** (Paediatrics):
  - Paracetamol: PO/PR 15mg/kg 4x/day. Varying max daily dose according to age
    → Paracétamol : PO/IR 15 mg/kg 4x/jour. Dose maximale par jour selon l'âge
  - Ibuprofen: PO 5-10mg/kg 3x/day
    → Ibuprofène : PO 5–10 mg/kg 3x/jour
  - Tramadol: PO 1mg/kg 4x/day (>12yrs)
    → Tramadol : PO 1 mg/kg 4x/jour (> 12 ans)
  - Morphine: IM 0.1-0.2mg/kg 4hrly
    → Morphine : IM 0,1–0,2 mg/kg toutes les 4 h
- [ ] **Anesthésie locale** (Local anaesthetic):
  - Always give it at the start (esp paeds). Always consider using it
    → Toujours la donner au début (surtout chez l'enfant). Toujours penser à l'utiliser
  - Always consider blocking nerves -> penile blocks, ilioinguinal blocks, TAP blocks etc
    → Toujours penser aux blocs nerveux : bloc pénien, ilio-inguinal, TAP, etc.
  - Lidocaine – rapid onset, short duration (90min). Bupivacaine – slower onset, longer duration (8 hours)
    → Lidocaïne : action rapide et courte (90 min). Bupivacaïne : action plus lente et plus longue (8 heures)
  - 0.5% = 5mg. 2% = 20mg.
    → 0,5 % = 5 mg/ml. 2 % = 20 mg/ml.
  - Safe dose – lidocaine – 3-4.5mg/kg, but 7mg/kg with adrenaline; bupivacaine – 2-2.5mg/kg
    → Dose sans danger : lidocaïne 3–4,5 mg/kg, mais 7 mg/kg avec adrénaline ; bupivacaïne 2–2,5 mg/kg
- [ ] **Hypothermie** (Hypothermia):
  - Esp. exposed bowel
    → Surtout quand l'intestin est exposé
  - Air-conditioning regulation. Resuscitaire for neonates. Warmed sheets. Warmed bottles? Warmed air? + warmed IV fluids
    → Régler la climatisation. Table chauffante pour les nouveau-nés. Draps chauffés. Bouteilles chaudes ? Air chaud ? + perfusions réchauffées
  - Summary for recovery: Consider pain. Consider PONV. Consider thermoregulation
    → En résumé, en salle de réveil : penser à la douleur, aux nausées et vomissements, à la température
#### Liquides, rein et potassium (HDU) (HVMM, « Anaesthesia (II) PAACS » (oct. 22), diapositives salle de réveil et HDU): French translation by Claude

- [ ] **Fixes:** « < 0.5mg/kg/hr » (diurèse) lu comme « < 0.5ml/kg/hr » : à confirmer. / « Calcium glucose 10% » lu comme gluconate de calcium 10 % : à confirmer.
- [ ] **Liquides : les principes** (Fluids):
  - Too little is bad. Too much is also bad
    → Trop peu, c'est mauvais. Trop, c'est aussi mauvais
  - 1. Maintenance fluid that contains the right amount of electrolytes/glucose
    → 1. Un liquide d'entretien avec la bonne quantité d'électrolytes et de glucose
  - 2. Fluid boluses -> and assess response. If no improvement in HR/BP/UO -> STOP
    → 2. Des remplissages (bolus), puis évaluer la réponse. Si le pouls, la TA ou la diurèse ne s'améliorent pas → ARRÊTER
  - 3. Start inotrope/vasopressor early to avoid overloading
    → 3. Commencer tôt un inotrope/vasopresseur pour éviter la surcharge
  - 4. When not in acute phase, enteral fluid is always preferred
    → 4. En dehors de la phase aiguë, la voie entérale est toujours préférable
  - Always assess for response. Never give more fluids when there’s no evidence of response
    → Toujours évaluer la réponse. Ne jamais donner plus de liquide sans signe de réponse
  - Assess response: HR, BP, UO, CRT. Passive leg rising
    → Évaluer la réponse : pouls, TA, diurèse, TRC. Lever passif des jambes
  - Watch out when 2 litres given. Younger, very dehydrated can have more, but need care with monitoring
    → Attention après 2 litres. Un patient jeune, très déshydraté peut en recevoir plus, mais avec une surveillance attentive
  - Inotropes: Start noradrenaline 0.05mcg/kg/min. Aim MAP>65
    → Inotropes : commencer la noradrénaline à 0,05 mcg/kg/min. Objectif PAM > 65
- [ ] **Les solutés de l'hôpital** (Fluids (1 litre)):
  - Salé: Na 154, Cl 154, iso
    → Salé (pour 1 litre) : Na 154, Cl 154, isotonique
  - RL: Na 131, Cl 111, Calcium 2, Potassium 5, iso
    → RL : Na 131, Cl 111, calcium 2, potassium 5, isotonique
  - DNS (5%D, 0.9%S): Na 154, Cl 154, glucose 50g, iso
    → DNS (glucosé 5 % + salé 0,9 %) : Na 154, Cl 154, glucose 50 g, isotonique
  - Dextrose 5%: glucose 50g, hypo
    → Glucosé 5 % : glucose 50 g, hypotonique
  - Dextrose 10%: glucose 100g, hypo
    → Glucosé 10 % : glucose 100 g, hypotonique
  - Potassium ampoules – 20%. 2g in 10ml. 27mmol/10ml.
    → Ampoules de potassium : 20 %, 2 g dans 10 ml, 27 mmol/10 ml.
  - Daily requirements – 25-30ml/kg/d water, 1mmol/kg/d Na/K/Cl, 50-100g/d glucose
    → Besoins par jour : eau 25–30 ml/kg/j, Na/K/Cl 1 mmol/kg/j, glucose 50–100 g/j
  - 50kg person per day – 1.5 litres fluid, 50mmol Na, K, Cl, 50g glucose
    → Pour 50 kg par jour : 1,5 litre de liquide, 50 mmol de Na, K, Cl, 50 g de glucose
  - DNS solution in HVMM – 5% glucose + 0.9% saline. 1x500ml of DNS contains 25g of glucose. 1-2 litres of DNS per day is sufficient – for those at risk of starvation
    → Le DNS de l'HVMM : glucosé 5 % + salé 0,9 %. 500 ml de DNS contiennent 25 g de glucose. 1–2 litres de DNS par jour suffisent pour les patients à risque de dénutrition
- [ ] **Le rein** (Renal):
  - Renal periop: Sepsis. Hypovolaemia. Acute tubulaire necrosis. Undiagnosed schistosomiasis – hydronephrosis. Inadvertent nephrotoxics
    → Le rein autour de l'opération : sepsis, hypovolémie, nécrose tubulaire aiguë, bilharziose non diagnostiquée (hydronéphrose), médicaments néphrotoxiques donnés sans y penser
  - Early recognition
    → Reconnaître tôt
  - Ensure well-filled (not under, not over)
    → Veiller à un bon remplissage (ni trop peu, ni trop)
  - Ensure good perfusion pressure – MAP >65 – 180 (autoregulation)
    → Veiller à une bonne pression de perfusion : PAM > 65 (autorégulation jusqu'à 180)
  - Rule out postrenal obstruction
    → Éliminer un obstacle (cause post-rénale)
  - Be aware of potassium in RL if hyperkalaemic
    → Attention au potassium du RL en cas d'hyperkaliémie
  - Stop nephrotoxics – ibuprofen, captopril/lisinopril
    → Arrêter les néphrotoxiques : ibuprofène, captopril/lisinopril
  - Adjust drugs influenced by renal elimination: Gentamicin – but ok with low prophylactic doses. Morphine
    → Adapter les médicaments éliminés par le rein : gentamicine (mais les faibles doses de prophylaxie vont), morphine
  - Renal urine output monitoring: < 0.5mg/kg/hr > 6 hours
    → Surveiller la diurèse : < 0,5 ml/kg/h pendant > 6 heures
- [ ] **Hyperkaliémie** (Hyperkalemia):
  - Risk of fatal arrhythmia
    → Risque de trouble du rythme mortel
  - Diagnose – potassium, and 3 lead ECG on HDU – widening QRS
    → Diagnostic : kaliémie, et ECG 3 dérivations en HDU (QRS qui s'élargit)
  - Treatment – Treat the cause – postrenal – relieve obstruction, nephrostomy etc
    → Traitement : traiter la cause ; post-rénale → lever l'obstacle, néphrostomie, etc.
  - Calcium glucose 10% over 5 minutes to stabilise heart (duration 1h)
    → Gluconate de calcium 10 % en 5 minutes pour protéger le cœur (effet 1 h)
  - Insulin/glucose – 10 units of insulin in 500ml of 10% glucose over 30min (duration 6h)
    → Insuline/glucose : 10 unités d'insuline dans 500 ml de glucosé 10 % en 30 min (effet 6 h)
  - Nebulised salbutamol – 10mg
    → Salbutamol en nébulisation : 10 mg
  - Furosemide IV
    → Furosémide IV
  - Normal saline only. Not RL.
    → Sérum salé seulement. Pas de RL.
- [ ] **Résumé HDU** (Summary):
  - CVS – Monitor fluids closely, start inotropes early if no response
    → Cardio : surveiller de près les liquides, commencer tôt les inotropes s'il n'y a pas de réponse
  - RS – Basics of position, coughing and deep breathing prevent worsening. Escalate with the tools we have
    → Respiratoire : la position, la toux et la respiration profonde évitent l'aggravation. Passer aux moyens dont on dispose si besoin
  - GI – malnutrition is a problem. Check glucose in at risk group. Commence enteral feeding as soon as possible. Via NG if needed.
    → Digestif : la dénutrition est un problème. Contrôler la glycémie chez les patients à risque. Commencer l'alimentation entérale dès que possible, par sonde nasogastrique si besoin.
  - GU – monitor. Detect problems early. Furosemide doesn’t kill kidneys.
    → Urinaire : surveiller. Détecter tôt les problèmes. Le furosémide ne tue pas les reins.
  - Micro – low temp with sepsis – worry more.
    → Infection : une température basse avec un sepsis doit inquiéter davantage.
#### Transfusion sanguine - Évaluation de compétence (HVMM, « Évaluation de compétence en transfusion sanguine (Évaluation Numéro 001) » et ses réponses (mis à jour en janvier 2024))

- [ ] **Answers (the highlighted ones in the answer document):** 1 Oui, 2 C, 3 Oui, 4 Oui, 5 A, 6 C, 7 Vrai, 8 Oui, 9 B, 10 D, 11 Faux, 12 D, 13 Oui, 14 B, 15 D, 16 B, 17 C, 18 D, 19 Vrai, 20 Oui, 21 C; 22: Mr Tsara A Pos ← A Pos/A Neg/O Neg/O Pos, Mme Vary O Pos ← O Pos/O Neg, Mr Didy O Neg ← O Neg, Mme Kely A Neg ← A Neg/O Neg, Mr Hely AB Pos ← A Pos/A Neg/B Pos/B Neg/AB Pos/AB Neg/O Pos/O Neg, Mme Tongasoa B Neg ← B Neg/O Neg, Mr Vitsyvitsy AB Neg ← AB Neg/A Neg/B Neg/O Neg, Mme chief de service B Pos ← B Pos/B Neg/O Pos/O Neg
- [ ] **Fixes:** Doubles espaces retirés. Les fautes du texte d’origine sont gardées. / Question 22 : « O pos » écrit « O Pos » ; « Tous les groupes sanguins » détaillé en 8 groupes pour la correction.
- [ ] **Question 18:** the highlighted answer is "every 5 minutes for 15 minutes, then every hour for 4 more hours". Please confirm this is the intended answer.
#### Urgences des voies aériennes – quiz de révision (HVMM, « Airway Emergencies » (JA, avril 2024 ; version longue, en français), « Quiz de révision »)

- [ ] **Answers (the highlighted ones in the answer document):** 1 “Bouton d'urgence”, 2 “Identifier un problème !”, 3 “Expérience et formation”, 4 “« Prédire » ce qui est à venir et de mettre en œuvre « un plan » pour le gérer.”, 5 “Leadership”, 6 “Arrête de parler”, 7 “Contrôles de sécurité”, 8 “COMMUNIQUEZ ce plan à l'équipe qui peut m'aider.”, 9 “Facile”, 10 “Positionnez correctement le patient.”, 11 Faux, 12 “Avant de commencer la procédure.”, 13 Faux, 14 Faux, 15 “Un maximum de TROIS tentatives et seulement UNE de plus si l’aide d’expert arrive plus tard. 3 (+1) MAX !”, 16 “Erreur humaine”
- [ ] **Fixes:** « 3 (?+1) MAX » écrit « 3 (+1) MAX ». / Les réponses à compléter sont montrées à la demande ; la personne dit elle-même si elle avait la bonne réponse.
- [ ] **Not built:** D3 skills logbook (the "Dossier de compétences" is only a blank sign-off grid; a skills list per role would have to be written); the slides that are mostly pictures or lecture commentary (respiratory tutorial, PAACS I, Surgical Critical Care); the "Traitement d’urgence" slide of the HDU cardiac tutorial (ephedrine "1mg dans 10ml" vs 30 mg in 10 ml in the ICU protocol); the NYSORA article on regional anaesthesia for awake intubation (third-party publication).

### Consultation préanesthésique (B4): `content/sites/mandritsara/preop/preop.json` (HVMM, « preop anaes chart 17oct22 » (V3 10/22))

- [ ] **Headings:** Antécédents: Problème d’anesthésie, Chirurgicaux, Cardio-vasculaire, Pulmonaire, Allergique, Métabolique/Diabète, Neurologique, Tabagisme, Alcool, Autres · Pédiatrique: Aucun, Prématuré, IVRS, MUAC (pour les enfants de 6 mois à 5 ans) : rouge / jaune / vert, Autres · Obstétricaux: Aucune, Prééclampsie/éclampsie, Hémorragie, Autres · Traitement(s) · Examen Clinique: Temp (⁰C), Poids (kg), TA, Pouls (b/min), Sp02 (%), Cardiovasculaire : Normale / Souffle / Œdème, Pulmonaire : Libre / Crépitations / Sifflante, Neurologique : Conscient / Non-coopérant / Inconscient, Coloration : Coloré / Pâleur / Cyanosé · Labo: GB, Hb, Pl, K+, Cr, Gly, Temps de saignement · Evaluation des conditions d’intubation: Mallampati, Dents : Manquantes / Bougent / Prothèses · Circonstances: Programmée, Urgence · Technique d’Anesthésie: AG : Avec IOT / Sans IOT / sédation, Locorégional : RA / Bloc périphériques · Complication attendue: intubation difficile, cardiopathie, hémorragie, diabète, autres · Plan: Avis favorable pour anesthésie, Discuter avec Chirurgien(ne), Consentement du patient : oui / non
- [ ] **ASA:** I Patient normal / II Anomalie systémique modérée / III Anomalie systémique sévère / IV « Menace vitale constante ». **Fasting:** Dernier repas (solide) > 6h / Dernière boisson (liquide) > 2h / Si enfant – dernière tétée > 4h
- [ ] **Not included:** Les champs d'identité du patient (nom, prénom, commune, âge, lit, fiche nº). / La partie per-opératoire de la fiche (technique, ventilation, surveillance, position, accès veineux, rachi, état du nouveau-né, complications) et la feuille de surveillance « fiche2 – table obs preop ».

### Salle de réveil (C1): `content/sites/mandritsara/reveil/reveil.json`

- [ ] **Score VITAL pédiatrique (<12 ans)** (HVMM, « Score VITAL pédiatrique (<12 ans) », mise à jour janvier 2022 (fichiers « Score VITAL-HVMM_Maj-01.2022 » et « Score VITAL-Péd-HVMM_5Avril.2022 », identiques)): V Voies aériennes / Respiration: 2 = Respiration facile, ample et tousse à la demande, SAT ≥ 94%; 1 = Dyspnée ou respiration superficielle et toux faible, SAT ≥ 89% à 93 %; 0 = Respiration irrégulière ou apnée ou n'arrive pas à tousser, SAT ≤ 88 % · I Inconscience/ Conscience: 2 = Activité normale, Mouvements dans les 4 membres; 1 = Activité réduite, Mouvements dans les 2 membres (inférieurs); 0 = Hypotonie/Inconscient, Pas de mouvements dans les membres · T TA/Pouls: 2 = pouls entre 100-150 /min / entre 90-140 /min / entre 80-120 /min, TRC <2 sec; 1 = pouls entre 90-99 /min ou 151-160 /min / entre 80-89 /min ou 141-150 /min / entre 70-79 /min ou 121-130 /min, TRC 2-3 sec; 0 = pouls inférieur à 90/min ou supérieur à 160/min / inférieur à 80/min ou supérieur à 150/min / inférieur à 70/min ou supérieur à 130/min, TRC >3 sec · A Anémie/ Saignements: 2 = Saignements Plaies & Drains Minimes +, Coloration Normale; 1 = Saignements Plaies & Drains Modérés ++, Pâle; 0 = Saignements Plaies & Drains Sévères +++, Très pâle · L L'inconfort / Douleurs/ Nausées /vomissements: 2 = Nausées /Vomissements Minimes +, Temp > 36°C, Douleurs Minimes +; 1 = Nausées /Vomissements Modérés ++, Temp entre 35°C et 36°C, Douleurs Modérées ++; 0 = Nausées /Vomissements Sévères +++, Temp < 35 °C, Douleurs Sévères +++. Rules: Si score ≥ 9 le patient peut être transféré au service / Si score inférieur < 9 ou il faut demander un avis chirurgical / médical et l'autorisation de transférer le patient / Si le patient a moins de 1 an il faut demander un avis chirurgical / médical et l'autorisation de transférer le patient
- [ ] **What the app adds:** it adds up the five letters, shows the sheet's rule for the total, and the under-1-year rule when the age band is 0-11 mois. Nothing saved.
- [ ] **Fixes:** « Temps < 35 °C » → « Temp < 35 °C ». / La ligne « Pouls » est découpée par tranche d’âge ; « TRC » est mis devant chaque durée.
- [ ] **Missing:** Le fichier « Score VITAL-HVMM_Maj-01.2022 » (adulte) contient lui aussi le score pédiatrique : le score adulte manque.
- [ ] **Formulaire d'admission en soins intensifs** (HVMM, « FORMULAIRE D_admission soins intensifs 17oct22 »): headings and tick boxes only, no patient fields. DIAGNOSTIC / PROCEDURE:  · ANTECEDENTS MEDICAUX: Aucun, Diabète de type II, Hypertension, Insuffisance cardiaque, BPCO, Insuffisance rénale, Hypertension portale, Épilepsie / crises convulsives, AVC, Maladie du foie, Autres · INCIDENTS PERIOPERATOIRES: Aucun, Choc, Hypoxie sévère, Hémorragie grave (>1,5 litres), Traumatismes iatrogènes, Complications de l’anesthésie, Arrêt cardiaque, Crises convulsives, Autres · MOTIF D’ADMISSION: Détresse respiratoire, Éclampsie, Risque élevé de complications postopératoires, Hémorragie grave (>1,5 litres), Hypotension/choc, Risque hémorragique, Inconscient, Préparation préopératoire, Cas complexe, Sepsis grave, Intubation difficile, Arrêt cardiaque au bloc, Durée d’anesthésie (longue), Autres · TRAITEMENT PREVU: Surveillance rapprochée, Inotrope/vasopresseur, Ventilation non-invasive, Transfusion, Ventilation invasive, Autres · DUREE D’ADMISSION ATTENDUE: Une nuit, Quelques jours, > Une semaine

### Check-lists (B3): `content/sites/mandritsara/checklists/checklists.json`, transcribed from the HVMM sheets

- [ ] **Spelling and layout fixes:** « Maque laryngé » → « Masque laryngé » ; « at d’air » → « et d’air » ; « Vérifie » → « Vérifier » (version sept 22). / « Faire approacher » → « Faire approcher » ; « vidéolarygoscope » → « vidéolaryngoscope ». / « vérificaition » → « vérification ». / « syringues » / « Syringe » → « seringues » / « Seringue » ; « Nasopharygée » → « Nasopharyngée » ; « misprostol » → « misoprostol » ; « PÉRFUSION » → « PERFUSION ». / « Larnygoscope poingée » / « poingée » → « Laryngoscope poignée » ; « endotracéal » → « endotrachéal » ; « Dilatatéur » → « Dilatateur ». / Chariot d’urgence et maternelle : les lignes sans quantité sont laissées sans quantité. / Machine : « Avec le poumon de test » est répété devant chacun des trois tests qu’il précède. / Chariot d’intubation difficile : la ligne « (ou un seringue 50 mL luer-lock…) » est jointe à « Adaptateur pour aérosol-doseur ». / Pédiatrique : la liste « Revised » (Aug 2024) remplace l’ancienne feuille « chariot intubation difficile-Pé ».
- [ ] **Not included:** Les étiquettes des plans A–D des chariots (déjà dans l’algorithme Intubation difficile). / Le panneau « risque hémorragique / anesthésique / chirurgie complexe / cas actuel » (page 6 du fichier). / « Set up and test » Glostavent : manuel du fabricant.
- [ ] **Check-list d’anesthésie au quotidien** (HVMM – bloc opératoire, « Check list theatre » (mise à jour sept 22)): Machine: concentrateur d’oxygène; débitmètre d’oxygène et d’air; Avec le poumon de test : le ballon autogonflant; Avec le poumon de test : le ventilateur; Avec le poumon de test : l’alarme de déconnexion · Plateau d'intubation: Laryngoscope; Sonde ET 6.0 et 7.0; Guedel+sonde nasopharyngée; Masque facial; Guide et Bougie; Masque laryngé; Sonde d’aspiration · L'aspirateur: Vérifier que ça marche · Monitorage: Saturomètre; Tensiomètre; +/- capnographie; +/- ECG · Medicaments + Kits d'urgences: Atropine; Éphedrine; Adrénaline; AMBU adulte; AMBU pédiatrique; Chariot d’intubation difficile; Chariot pédiatriques
- [ ] **Check-list du briefing d’équipe au bloc opératoire** (HVMM – bloc opératoire, « Check list theatre » (mise à jour sept 22)): C CARNET & L’HISTOIRE (ont-ils été examinés?); R RISQUES (hémorragiques, chirurgicaux, anesthésiques, pédiatriques etc); E ÉQUIPEMENTS (anesthésiques et chirurgicaux); P POST-OPÉRATOIRE (plans et problèmes?)
- [ ] **Check-list de la sécurité du patient au bloc opératoire** (HVMM – bloc opératoire, « Check list theatre » (mise à jour sept 22)): P PATIENT (nom); P PROCÉDURE (type et site); P PROPHYLAXIE (antibiotique et acide tranexamique); P PRIER
- [ ] **Check-list de la passation post-opératoire** (HVMM – bloc opératoire, « Check list theatre » (mise à jour sept 22)): P PROCÉDURE; A ANESTHÉSIE; C COMPLICATIONS; S SOINS POST-OP
- [ ] **Check-list pour l’intubation difficile attendue** (HVMM – bloc opératoire, « Check list theatre » (mise à jour sept 22)): Assurez-vous que le chirurgien est présent avant de commencer; Faire approcher le chariot intubation difficile; Vérifier que la capnographie (EtCO2) fonctionne; Préparer le guedel, igel, mandrin/guide, l'aspirateur; Vérifier que le vidéolaryngoscope fonctionne; Vérifier que la canule de trachéotomie et bistouri sont disponibles; Préoxygéner pendant au moins 3 minutes
- [ ] **Liste de contrôle de la salle (Bloc Op 1 et 2)** (HVMM, « liste de controle table »): 1x jour: vérification machine; vérification medicaments; vérification matériels; vérification chariots; vérification kits surveillance · 1x semaine: Nettoyage de filtre oxygen concentrateur · Vérification medicament: Diazepam; Ketamine; Propofol; Pancuronium; Bupivacaine; Neostigmine; Atropine; Ephedrine; Adrenaline
- [ ] **Check-list du chariot d'urgence HVMM** (HVMM, « Chariots d’urgence (listes de contenu) », feuille « chariot durgence »): Au-dessus: ambu bag adulte x1 · A-Voie Aérienne: stéthoscope x1; Masque facial 0, 1, 2, 3, 4, 5 x1 chaque type; Guedel rose, bleu, gris, blanc, vert, orange x1; Canule Nasopharyngée 6, 7 x1 chaque type · B-Kits Ventilation: Ambu nouveau-né x1; Ambu bag pédiatrique x1; Canule d'aspiration x1; Masque laryngé/IGEL 3 / 4 / 5 x1 chaque type · C-Kits Voie Veineuse: IV: jaune, bleu, rose, vert x2 chaque type; seringues 2ml, 5ml,10ml x2 chaque type; Aiguilles: orange, bleu, vert, blanc x2 chaque type; Garrot; Coton; D'eau stérile 10ml x2; Sparadrap · C-Sérum/Médicaments: RL x1; Salé x1; Perfuseur x2; Adrénaline x2; Éphedrine x2; Atropine x2; Eau distillée 10ml x2 · D/E-Dextrose/Mg/Ca: 10% dextrose x1; Magnesium x1; Calcium x1
- [ ] **Check-list du chariot d'urgence néonatale** (HVMM, « Chariots d’urgence (listes de contenu) », feuille « chariot néonatale »): A-Voie Aérienne: Masque 0 (enfant) x1; Masque 1 (enfant) x1; Guedel 3.5 rose x1; Guedel 5 bleu x1; Sonde l'aspirateur x1 · B-Kits Ventilation: Stéthoscope x1; Ambu bag bébé x1; Canule d'aspiration x1; Masque laryngé/IGEL 1 x1 · C-Kits Perfusion: IV: jaune, bleu x2 chaque type; seringues 2ml, 5ml,10ml x2 chaque type; Aiguilles x2; Coton; D'eau stérile 10ml x2; Sparadrap; RL x1; Salé x1; Perfuseur x1; Adrénaline x1; Atropine x1; D'eau stérile 10ml x1; Gant non-stérile x1; Ciseaux x1 · D-Dextrose/Dispositifs: 10% dextrose x1; Sonde saturomètre x1 · E-Couverture: Drap x1; Chapeau x1
- [ ] **Check-list du chariot d'urgence maternelle** (HVMM, « Chariots d’urgence (listes de contenu) », feuille « chariot maternelle »): ÉCLAMPSIE - KITS REANIMATION: AMBU bag Adulte x1; Guedel adulte x1; Canule Nasopharyngée x1; Sonde Nasogastrique x1 · ÉCLAMPSIE - MÉDICAMENTS: Magnesium x2; Diazepam x2; Chlorpromazine x2; Nifedipine Rapide x2; D'eau stérile x2; Seringue 10ml, 20ml x2 chaque type; IV: bleu, rose, vert x2 chaque type; Aiguilles x4; Sparadrap; Coton x2 chaque type; RL x1; Salé x1; Perfuseur x1 · HPP - KITS PERFUSION: IV: rose, vert x2 chaque type; Perfuseur x2; Sparadrap; Coton; Salé x2; RL x2; Gant non-stérile · HPP - MÉDICAMENTS: oxytocin - vérifier le stock du frigo x5; misoprostol x4; acide tranexamique x2 · HPP - PACK VAGINALE + SONDE VESICALE: Pack x2; Sonde vesicale x1; Gant stérile x2
- [ ] **Liste de contenu du chariot d'intubation difficile - Adulte** (HVMM, « Chariots d’urgence (listes de contenu) », feuille « chariot intubation difficile-Ad » (mise à jour Aug 2024)): Le côté du chariot: Kit Cricothyroïdotomie= Manche avec bistouri #10→Bougie→Sonde #6,0 x1 fixé sur le côté du chariot; Cathéter Cook pour échange endotrachéal # 14 Fr (Pour sondes ≥5) x1 fixé sur le côté du chariot; Cathéter d'intubation Aintree (Pour sonde #7,0 + fibroscope ≤ 4.2mm) x1 fixé sur le côté du chariot; Bougie (Adulte) x1 fixé sur le côté du chariot · Plan A: Laryngoscope poignée avec lame MAC 3 x1; Laryngoscope poignée avec lame MAC 4 x1; Lames Airtraq (Tailles 6,0 - 7,5 et 7,0-8,5) x1 de chaque; Oculaire pour l'airtraq x1; Vidéolaryngoscope Airtraq (toujours en charge !) x1 (sur ce chariot); Deuxième videolaryngoscope (écran noir et blanc) x1; Lames de McCoy (Tailles 3 et 4) Compatible avec la poignée. x1 de chaque; Stylet guide (Adulte) x1; Bougie (Adulte) x1; Lubrifiant et petite compresse x1 de chaque; Pince Magill (Adulte) x1; Sondes ET (6,0 - 7,0 - 8,0) x1 de chaque; Seringue de 10 ml x1; Outil de déconnexion sonde x1; Canule d'aspiration de Yankauer x1; Sondes d’aspiration contrôlées. (Tailles : 8, 10 et 12.) x1 de chaque; Sparadrap et bande de gaze pour fixation x1 de chaque · Plan B: Masque laryngé/iGEL 3 x1; Masque laryngé/iGEL 4 x1; Masque laryngé/iGEL 5 x1; Lubrifiant et petite compresse x1 de chaque; Support de cathéter pivotant avec orifice pour fibroscope x1; Sonde ET longue 6,0 («MLT» est préférable) x1 · Plan C: Masques d’anesthésie pour adultes (Tailles: petit, moyen et grand) x1 de chaque; Sonde nasopharyngée (Tailles; 6,0 -7,0 et 8,0) x1 de chaque; Canules de guedel (Tailles ISO; 7, 8, 9 et 10) x1 de chaque; Lubrifiant et petite compresse x1 de chaque · Plan D: Kit Cricothyroïdotomie= «Bistouri→Bougie→Sonde» (x1 fixé sur le côté du chariot !); Canules de trachéostomie avec brassard (sans fenestration). Tailles : 6, 7 et 8. x1 de chaque; Bistouri avec lame #10 x1; Dilatateur trachéal ou une paire de rétracteurs x1; Petite compresse x1 · Monitorage / Salbutamol: Adaptateur pour aérosol-doseur (ou un seringue 50 mL luer-lock pour la cartouche salbutamol) x1; Aérosol-doseur de salbutamol x1; Support de cathéter pivotant avec orifice d'aspiration x1; Stéthoscope x1
- [ ] **Liste de contenu du chariot d'intubation difficile - Pédiatrique** (HVMM, « Chariots d’urgence (listes de contenu) », feuille « Revised chariot intubation diff » (mise à jour Aug 2024)): Le côté du chariot: Kits Cricothyroïdotomie= «Bistouri→Bougie→Sonde» (Tailles; sondes 3,0-4,0 et 5,0) x1 de chaque taille (fixé sur le côté du chariot !); Bougies pédiatriques (Tailles: petit [5ch] et moyen [10ch]) x1 de chaque fixé sur le côté du chariot; Guide de sonde tracheale pour échange endotrachéal # 10ch (Sonde ≥3.5) x1 fixé sur le côté du chariot; Ambu bag nouveau-né x1; Ambu bag pédiatrique x1; "T-piece" et Adaptateur pour concentrateur O2 x1; «Cook staged extubation set» (Fil de guidage pour intubation via bronchosope) x1 · Plan A «Intubation»: Laryngoscope poignée avec lames droites (Tailles; 00, 0, 1, 2) x1 de chaque; Laryngoscope poignée avec lames courbes (Tailles; 1, 2, 3) x1 de chaque; Vidéolaryngoscopes Airtraq (Tailles; 2,5 - 3,5 et 4,0 - 5,5) x1 de chaque; Oculaire pour l'airtraq x1; Sondes ET à ballonnet (Tailles; 3,0 - 3,5 - 4,0 - 4,5 - 5,0 - 5,5) x1 de chaque; Stylets/Guides pédiatriques (Tailles; 2,5 - 4,5mm et 5,0 - 7,5mm) x1 de chaque; Lubrifiant et petite compresse x1; Pince Magill (pédiatrique) x1; Outil de déconnexion sonde x1; Canule d'aspiration de Yankauer (pédiatrique) x1; Sondes d’aspiration contrôlées. (Tailles; 6ch, 8ch et 10ch.) x1 de chaque; Sparadrap et bande de gaze pour fixation x1 de chaque · Plan B «Masque laryngeal»: Masques laryngés [Standard] (Tailles; 1 - 1,5 - 2 et 2,5) x1 chaque type; Masques laryngés [iGEL] (Tailles; 1 - 1,5 - 2 et 2,5) x1 chaque type; Lubrifiant et petite compresse x1; Support de cathéter pivotant avec orifice pour fibroscope x1; Seringue de 10 ml x1; Sondes longues ET («MLT» est préférable) 4,0 - 4,5 - 5,0 et 5,5 x1 de chaque · Plan C «Masque facial ventilation»: Masques d’anesthésie facial [Rond en silicone] (Tailles; 0 (bébé prématuré), 1 (nouveau-né), 2 (enfant). x1 de chaque; Masques d’anesthésie facial [Standard] (Tailles; 0 (bébé prématuré), 1 (nouveau-né), 2 (enfant). 3 (petit adult) x1 de chaque; Canules de guedel (Tailles ISO; 3,5[Rose/vert clair], 5,0[Bleu], 5,5[Gris], 6,5[Blanc/Brun], 7,0 [Jaune/Blanc], 8,0[Vert]) x1 de chaque; Abaisse-langue x1 · Plan D «Cricothyroïdotomie»: Bistouri lame #10 x1; Manche bistouri # 3 x1; Canules de trachéostomie avec brassard (sans fenestration). Tailles pédiatriques: 3,0 - 4,0 et 5,0) x1 de chaque; Dilatateur trachéal ou une paire de rétracteurs x1; Kit Melker Cricothyroïdotomie (Taille: 3,5) x1 · Kits VV/Sérum: IV: jaune, bleu x2 chaque type; seringues 2ml, 5ml,10ml x2 chaque type; Aiguilles x2; Coton x5; D'eau stérile 10ml x2; Sparadrap x 5 bandes; Pansement transparent x 5; Salé x1; Perfuseur x1; Gant non-stérile x1 · Monitorage / Salbutamol / Dextrose: Stéthoscope x1; Capteurs de Spo2 (Tailles pédiatrique et Néonatal) x1 de chaque; Brassard (nouveau-né, pédiatrique) x1 chaque type; Adaptateur pour aérosol-doseur (ou un seringue 50 mL luer-lock pour la cartouche salbutamol) x1; Aérosol-doseur de salbutamol x1; 10% dextrose x1
- [ ] **Plan D : cricothyroïdotomie = Bistouri→Bougie→Sonde** (HVMM, « Cricothyroïdotomie= Bistouri→Bougie→Sonde »): Équipement: Scalpel (avec lame numéro 10); Bougie; Sonde de taille 6.0; Seringue

### Carte enfant (B2): `content/sites/mandritsara/enfant/carte.json`, transcribed from the sheet, nothing calculated

- [ ] **Transcription fixes:** La ligne « kPa » est la deuxième unité de « EtCO2 (ventilation contrôlée) ». / Espaces en trop retirés.
- [ ] **Cells that differ from dose per kg × weight (kept as on the sheet; some may be intended maximums):**
  - propofol at 35 kg: sheet 35-75 mg, 1-2mg/kg × 35 kg = 35-70
  - ceftriaxone at 25 kg: sheet 1000 mg, 50mg/kg × 25 kg = 1250
  - ceftriaxone at 30 kg: sheet 1000 mg, 50mg/kg × 30 kg = 1500
  - ceftriaxone at 35 kg: sheet 1000 mg, 50mg/kg × 35 kg = 1750
  - ceftriaxone at 40 kg: sheet 1000 mg, 50mg/kg × 40 kg = 2000
  - ampicilline at 2.5 kg: sheet 67,5 mg, 25mg/kg × 2.5 kg = 62.5
  - ampicilline at 30 kg: sheet 700 mg, 25mg/kg × 30 kg = 750
  - métronidazole at 35 kg: sheet 500 mg, 15mg/kg × 35 kg = 525
  - métronidazole at 40 kg: sheet 500 mg, 15mg/kg × 40 kg = 600
- [ ] **Empty row:** "ET tube - profondeur (âge/2 + 12)" has no values on the sheet; shown as —.
- [ ] **Dashes:** éphédrine "-" at 2,5 and 5 kg; kétamine (IM) "-" from 30 kg. Shown as on the sheet.

### Calculs – médicaments (B1): HVMM sheets transcribed (`content/sites/mandritsara/medicaments/`)

- [ ] **What the app adds (arithmetic only):** for a weight that is not a column of a dilution table (30–100 kg), the rate is calculated with the sheet's own formula (dose × kg × 60 ÷ mcg/ml), which gives every printed cell exactly, shown with the sheet's decimals; outside 30–100 kg nothing is calculated. Perfuser tables also show the volume per 24 h (ml/h × 24). Protocol doses are multiplied by the weight and turned into ml with the concentration the sheet gives. The weight is not saved.
- [ ] **Dilution tables** (`content/sites/mandritsara/medicaments/perfusions.json`): NORADRÉNALINE / ADRÉNALINE: 4mg Noradrénaline / Adrénaline dans 50ml Glucose 5% / Salé; 8mg Noradrénaline / Adrénaline dans 50ml Glucose 5% / Salé; 4mg Noradrénaline / Adrénaline dans 500ml Glucose 5% / Salé; 8mg Noradrénaline / Adrénaline dans 500ml Glucose 5% / Salé · DOPAMINE: 200mg Dopamine dans 50ml Glucose 5% / Salé; 400mg Dopamine dans 50ml Glucose 5% / Salé; 600mg Dopamine dans 50ml Glucose 5% / Salé; 200mg Dopamine dans 500ml Glucose 5% / Salé; 400mg Dopamine dans 500ml Glucose 5% / Salé; 600mg Dopamine dans 500ml Glucose 5% / Salé. Every cell checked against the formula by `npm run check`.
- [ ] **Transcription fixes:** « ½ ampoule » : le ½ est une équation dans le fichier Word, recopiée en texte. / « (1 ampoule Noradrénaline / 8 ampoules Adrénaline) » : le 1 est une équation vide dans le fichier, ajouté. / Couleurs des tableaux « serum » : les gris (AEAAAA, A5A5A5) sont lus comme le gris de la légende « >3 litres / 24 heures ».
- [ ] **Perfuser colours that don't match the 24-hour volume (19; the app shows the sheet's colours in "Le tableau complet" and the calculated volume in the main table):**
  - 4mg Noradrénaline / Adrénaline dans 500ml Glucose 5% / Salé, 0.15 mcg/kg/min at 60 kg: 68 ml/h = 1.63 L/24 h, coloured "2-3 litres / 24 heures"
  - 4mg Noradrénaline / Adrénaline dans 500ml Glucose 5% / Salé, 0.15 mcg/kg/min at 70 kg: 79 ml/h = 1.90 L/24 h, coloured "2-3 litres / 24 heures"
  - 4mg Noradrénaline / Adrénaline dans 500ml Glucose 5% / Salé, 0.2 mcg/kg/min at 90 kg: 135 ml/h = 3.24 L/24 h, coloured "2-3 litres / 24 heures"
  - 4mg Noradrénaline / Adrénaline dans 500ml Glucose 5% / Salé, 0.2 mcg/kg/min at 100 kg: 150 ml/h = 3.60 L/24 h, coloured "2-3 litres / 24 heures"
  - 8mg Noradrénaline / Adrénaline dans 500ml Glucose 5% / Salé, 0.2 mcg/kg/min at 100 kg: 75 ml/h = 1.80 L/24 h, coloured "2-3 litres / 24 heures"
  - 8mg Noradrénaline / Adrénaline dans 500ml Glucose 5% / Salé, 0.25 mcg/kg/min at 80 kg: 75 ml/h = 1.80 L/24 h, coloured "2-3 litres / 24 heures"
  - 8mg Noradrénaline / Adrénaline dans 500ml Glucose 5% / Salé, 0.35 mcg/kg/min at 60 kg: 79 ml/h = 1.90 L/24 h, coloured "2-3 litres / 24 heures"
  - 200mg Dopamine dans 500ml Glucose 5% / Salé, 20 mcg/kg/min at 30 kg: 90 ml/h = 2.16 L/24 h, coloured ">3 litres / 24 heures"
  - 200mg Dopamine dans 500ml Glucose 5% / Salé, 20 mcg/kg/min at 40 kg: 120 ml/h = 2.88 L/24 h, coloured ">3 litres / 24 heures"
  - 400mg Dopamine dans 500ml Glucose 5% / Salé, 15 mcg/kg/min at 30 kg: 34 ml/h = 0.82 L/24 h, coloured "<1-2 litres / 24 heures"
  - 600mg Dopamine dans 500ml Glucose 5% / Salé, 15 mcg/kg/min at 30 kg: 23 ml/h = 0.55 L/24 h, coloured "<1-2 litres / 24 heures"
  - 600mg Dopamine dans 500ml Glucose 5% / Salé, 15 mcg/kg/min at 40 kg: 30 ml/h = 0.72 L/24 h, coloured "<1-2 litres / 24 heures"
  - 600mg Dopamine dans 500ml Glucose 5% / Salé, 15 mcg/kg/min at 50 kg: 38 ml/h = 0.91 L/24 h, coloured "<1-2 litres / 24 heures"
  - 600mg Dopamine dans 500ml Glucose 5% / Salé, 15 mcg/kg/min at 90 kg: 68 ml/h = 1.63 L/24 h, coloured "2-3 litres / 24 heures"
  - 600mg Dopamine dans 500ml Glucose 5% / Salé, 15 mcg/kg/min at 100 kg: 75 ml/h = 1.80 L/24 h, coloured "2-3 litres / 24 heures"
  - 600mg Dopamine dans 500ml Glucose 5% / Salé, 20 mcg/kg/min at 30 kg: 30 ml/h = 0.72 L/24 h, coloured "<1-2 litres / 24 heures"
  - 600mg Dopamine dans 500ml Glucose 5% / Salé, 20 mcg/kg/min at 40 kg: 40 ml/h = 0.96 L/24 h, coloured "<1-2 litres / 24 heures"
  - 600mg Dopamine dans 500ml Glucose 5% / Salé, 20 mcg/kg/min at 70 kg: 70 ml/h = 1.68 L/24 h, coloured "2-3 litres / 24 heures"
  - 600mg Dopamine dans 500ml Glucose 5% / Salé, 20 mcg/kg/min at 80 kg: 80 ml/h = 1.92 L/24 h, coloured "2-3 litres / 24 heures"
- [ ] **"veinotoxique" (black) cells:** only in the noradrenaline/adrenaline perfuser tables, at the highest rates. Kept as on the sheet.

#### Réanimation : intubation et sédation (`content/sites/mandritsara/medicaments/reanimation.json`): original transcribed, French translation by Claude

- [ ] **Médicaments de l'intubation** (p.3, Intubation):
  - Drugs (if patient is unconscious or in cardiac arrest, drugs may not be required):
    → Médicaments (si le patient est inconscient ou en arrêt cardiaque, ils peuvent ne pas être nécessaires) :
  - 1) Ketamine 100mg (2cc) and wait one minute
    → 1) Kétamine 100 mg (2 ml), puis attendre une minute
  - 2) Pancuronium 4mg (2cc) and wait 90 seconds before intubation
    → 2) Pancuronium 4 mg (2 ml), puis attendre 90 secondes avant d'intuber
  - 3) Have ephedrine (30mg in 10cc) or adrenaline (1mg in 10cc) ready. Give 3cc(9mg) boluses of diluted ephedrine or 1cc(100mcg) of diluted adrenaline if blood pressure drops significantly.
    → 3) Avoir prêts de l'éphédrine (30 mg dans 10 ml) ou de l'adrénaline (1 mg dans 10 ml). Donner des bolus de 3 ml (9 mg) d'éphédrine diluée ou de 1 ml (100 mcg) d'adrénaline diluée si la tension artérielle baisse nettement.
- [ ] **Sédation pour la ventilation : objectifs** (p.11, Goals of sedation for ventilation):
  - 1. Pain control
    → 1. Contrôler la douleur
  - 2. Tube tolerance
    → 2. Faire tolérer la sonde
  - 3. In the case of neurological indications for intubation, to optimise cerebral blood flow and pressure dynamics.
    → 3. Si l'intubation est pour une raison neurologique : optimiser le débit sanguin et les pressions cérébrales.
  - 4. In the case of respiratory failure, to minimise work of breathing and respiratory drive
    → 4. En insuffisance respiratoire : réduire le travail respiratoire et la commande ventilatoire
  - 5. Synchrony with mechanical ventilation
    → 5. Synchronie avec le ventilateur
  - The least amount of sedation is used to achieved the safest conditions for tolerance of mechanical ventilation and patient comfort. If this is not possible, sedation needs to be increased or additional agents added, and as a last resort, pancuronium needs to be administered to achieve adequate mechanical ventilation.
    → On utilise la sédation la plus légère qui donne les conditions les plus sûres de tolérance de la ventilation et le confort du patient. Si ce n'est pas possible, il faut augmenter la sédation ou ajouter d'autres produits et, en dernier recours, donner du pancuronium pour obtenir une ventilation correcte.
  - An important principle of sedation given by infusion: It takes 4.5 half-lives to get up to a steady drug level (when no bolus is given) and 4.5 half-lives to fully wash sedation out of the system on weaning.
    → Principe important de la sédation en perfusion : il faut 4,5 demi-vies pour atteindre un taux stable (sans bolus) et 4,5 demi-vies pour éliminer complètement la sédation au sevrage.
- [ ] **Sédation : les options à l'HVMM** (p.11, Sedation options at HVMM):
  - Intermittent intravenous Diazepam: Intermittent dosing with Diazepam may be all that is needed. A dose of 0.5-5mg of Diazepam IV every 6-8 hours or on a PRN basis.
    → Diazépam IV intermittent : des doses intermittentes de diazépam peuvent suffire. 0,5 à 5 mg de diazépam IV toutes les 6 à 8 heures ou à la demande.
  - Morphine infusion: Will treat pain and may improve tube tolerance. Can be used in addition to intermittent diazepam or ketamine/midazolam infusions. 50mg in 50ml 0.9% saline/5% dextrose (1mg/ml). Infusion 1-10mg/hour
    → Morphine en perfusion : traite la douleur et peut améliorer la tolérance de la sonde. Peut s'ajouter au diazépam intermittent ou aux perfusions de kétamine/midazolam. 50 mg dans 50 ml de sérum salé 0,9 % / glucosé 5 % (1 mg/ml). Perfusion 1 à 10 mg/heure
  - Ketamine infusion: 2500mg in 50ml (50mg/ml). 0.5-3mg/kg/hr
    → Kétamine en perfusion : 2500 mg dans 50 ml (50 mg/ml). 0,5 à 3 mg/kg/heure
  - Morphine and Ketamine infusion (in a single syringe): 50mg of morphine and 100mg of ketamine in 50ml 0.9% saline/5% dextrose (1mg/ml of morphine and 2mg/ml of ketamine). 1-10ml/hr. Avoid in alcoholics
    → Morphine et kétamine en perfusion (dans une seule seringue) : 50 mg de morphine et 100 mg de kétamine dans 50 ml de sérum salé 0,9 % / glucosé 5 % (1 mg/ml de morphine et 2 mg/ml de kétamine). 1 à 10 ml/heure. À éviter chez les patients alcooliques
  - Midazolam: 1-5mg/hr
    → Midazolam : 1 à 5 mg/heure
  - Fentanyl: 50-200mcg/hr
    → Fentanyl : 50 à 200 mcg/heure
- [ ] **Doses the app calculates from this sheet:** Diazépam IV intermittent 0.5–5 mg; Morphine (50 mg dans 50 ml) 1–10 mg/h (morphine 1 mg/ml); Kétamine (2500 mg dans 50 ml) 0.5–3 mg/kg/h (kétamine 50 mg/ml); Morphine + kétamine (une seringue de 50 ml) 1–10 ml/h (morphine 1 mg/ml + kétamine 2 mg/ml); Midazolam 1–5 mg/h; Fentanyl 50–200 mcg/h; Kétamine (intubation) 100 mg = 2 ml; Pancuronium (intubation) 4 mg = 2 ml; Éphédrine diluée (30 mg dans 10 ml) 9 mg = 3 ml; Adrénaline diluée (1 mg dans 10 ml) 100 mcg = 1 ml

#### Fentanyl au bloc (adultes) (`content/sites/mandritsara/medicaments/fentanyl.json`): the sheet's own English and French, transcribed

- [ ] **Transcription fixes:** Les titres « Induction » / « induction de l'anesthésie » et « Maintenance » / « L’entretien » sont placés en tête de leur paragraphe.
- [ ] **Doses the app calculates from this sheet:** Induction 2 mcg/kg (fentanyl 50 mcg/ml); Entretien (si mouvements ou réponse sympathique) 1 mcg/kg (fentanyl 50 mcg/ml); Limite indicative (total par heure, jamais en perfusion) 2 mcg/kg/h
- [ ] **Is the fentanyl protocol still in force as written?** It was a 2-month trial from December 2023 (adults, GA with intubation only, not < 16 years, not spinal). The ICU protocol also lists a fentanyl infusion 50–200 mcg/h for ventilated patients (outside theatre).

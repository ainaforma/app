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
  - PSV: P insp 14 cmH2O, PEEP 5 cmH2O, Montée 3, Trigger insp 3, Trigger exp 5, Ti min 0.5 s, Ti max 1.5 s, Fréq. secours 12 /min, Ti secours 1.2 s
  - PCV(A): P insp 18 cmH2O, PEEP 5 cmH2O, Fréquence 14 /min, Ti 1 s, Montée 2, Trigger insp 3
  - VCV(A): Vt 450 ml, PEEP 5 cmH2O, Fréquence 14 /min, Ti 1 s, Montée off %, Débit square, Trigger insp 3
- [x] **Direction of the 1–9 steps** (manual p.66–70): trigger 1 most sensitive, rise 1 fastest, expiratory trigger = step × 10 % fall from peak flow.
- [ ] **Values per step (not in the manual):** rise time 100, 200, 300, 400, 500, 600, 700, 800, 900 ms; inspiratory trigger 1, 2, 3, 4, 5, 6, 8, 10, 12 L/min.
- [ ] **Alarms** (text, default limit, priority):
  - "Pression haute": default 30 cmH2O, high, after 3 breaths (manual p.112)
  - "Pression basse": default 3 cmH2O, high, after 15 s (manual p.114)
  - "PEEP haute": default On, medium, after 15 s (manual p.116)
  - "PEEP basse": default On, medium, after 60 s (manual p.117)
  - "Vt haut": default 1000 ml, medium, after 15 s, can be Off (manual p.118–119)
  - "Vt bas": default 200 ml, high, after 15 s, can be Off (manual p.120–121)
  - "Volume minute haut": default 15 L/min, medium, after 15 s, can be Off (manual p.122–123)
  - **Not in the manual pages read:** "Volume minute bas": default 3 L/min, medium, after 15 s, can be Off
  - **Not in the manual pages read:** "Fréquence haute": default 35 /min, medium, after 15 s, can be Off
  - **Not in the manual pages read:** "Apnée": default 15 s, high, can be Off, only in PSV, CPAP
  - **Not in the manual pages read:** "Fuite importante": default 60 L/min, info, after 15 s, can be Off
- [ ] **Menu (French names, sub-pages by pressing a section button again):** Mode (Mode) · Réglages (Réglages 1, Réglages 2) · Alarmes (Alarmes 1, Alarmes 2, Historique alarmes / événements) · Moniteur (Moniteur, Courbes, Tendances) · Autres (Autres); hold Start/Stop 1.5 s; hold − and + 3 s to leave Home mode; audio pause 60 s; side switch must confirm the stop within 10 s.
- [ ] **Model constants** (teaching approximations): intentionalLeakK 9.5, leakEstTau 3, minExpTime 0.3, spontTiFrac 0.4, spontTiMax 1, paco2Tau 20, vaTau 15, spo2Tau 8, recruitTau 20, svO2 0.7, etco2Gap 0.5, disconnectedPaw 0.5, secretionRGain 3, blockRGain 15, secretionShunt 0.1, sitUpCGain 1.15, sitUpShuntGain 0.8, maskResidualK 0, vaPerKg 0.07.
- [ ] **Patient presets:**
  - Adulte, poumons normaux: 60 kg, C 60 ml/cmH2O, R 8 cmH2O/L/s, breathes 14/min (effort set by the model so that breathing alone gives the PaCO2), dead space 120 ml, PaCO2 40 mmHg, shunt 0.05 (0.03 with a mean pressure of 5 cmH2O), masque
  - Adulte obèse après chirurgie abdominale: 110 kg, C 35 ml/cmH2O, R 12 cmH2O/L/s, breathes 24/min (effort set by the model so that breathing alone gives the PaCO2), dead space 150 ml, PaCO2 45 mmHg, shunt 0.3 (0.07 with a mean pressure of 10 cmH2O), masque
  - BPCO, somnolent (hypercapnie): 55 kg, C 55 ml/cmH2O, R 22 cmH2O/L/s, breathes 22/min (effort set by the model so that breathing alone gives the PaCO2), dead space 150 ml, PaCO2 70 mmHg, shunt 0.12 (0.06 with a mean pressure of 6 cmH2O), masque
  - Maladie neuromusculaire (muscles faibles): 50 kg, C 40 ml/cmH2O, R 10 cmH2O/L/s, breathes 26/min (effort set by the model so that breathing alone gives the PaCO2), dead space 100 ml, PaCO2 55 mmHg, shunt 0.1 (0.04 with a mean pressure of 6 cmH2O), trachéotomie
  - Enfant de 20 kg: 20 kg, C 20 ml/cmH2O, R 25 cmH2O/L/s, breathes 24/min (effort set by the model so that breathing alone gives the PaCO2), dead space 40 ml, PaCO2 42 mmHg, shunt 0.08 (0.03 with a mean pressure of 6 cmH2O), masque

#### Ventilator scenarios (`content/core/ventilateur/scenarios/`)

Each one is played through by a scripted nurse in `src/vent/scenario.test.js`, so the targets are reachable on the model.

**1. CPAP au réveil** (Salle de réveil): Patiente obèse après laparotomie, qui désature. Mettre en route une CPAP au masque.

- [ ] Patient: Mme R., 110 kg, laparotomie, 30 min en salle de réveil (preset obese, changed: shunt 0.38); circuit leak
- [ ] Start: off, PSV, patient o2Lmin 0
- [ ] Story: Mme R. respire vite (24/min) et sa SpO2 est à 87 % à l'air. Elle est réveillée et répond aux questions.
- [ ] Story: Vous avez prévenu le médecin responsable du patient, qui prescrit : CPAP 8 cmH2O au masque, à monter jusqu'à 10 si la SpO2 reste sous 94 %. Oxygène dans le circuit si besoin. Patiente demi-assise.
- [ ] Story: Le circuit à fuite et le masque sont déjà montés sur l'appareil.
- [ ] Task: Allumer le ventilateur — power = on
- [ ] Task: Choisir le mode CPAP — mode = CPAP
- [ ] Task: Régler la CPAP entre 8 et 10 cmH2O — mode = CPAP and cpap 8–10
- [ ] Task: Démarrer la ventilation — running = true
- [ ] Task: Asseoir la patiente — patient sitUp = true
- [ ] Task: SpO2 ≥ 94 % pendant 20 s sous CPAP — running = true and spo2 ≥ 94 for 20 s
- [ ] Task: Repositionner le masque qui fuit — maskLeakK ≤ 1, after event fuite
- [ ] Task: SpO2 ≥ 94 % pendant 20 s, masque en place — running = true and spo2 ≥ 94 and leak ≤ 10 for 20 s, after mask
- [ ] Event: at 40 s of ventilation: maskLeakK 25 — "Mme R. tourne la tête : le masque a glissé, l'air fuit vers les yeux."

**2. VNI pour hypercapnie** (Salle de réveil): Patient BPCO somnolent après morphine. Démarrer la VNI et corriger les réglages qui laissent passer ses efforts.

- [ ] Patient: M. B., 55 kg, BPCO, somnolent après morphine (preset bpco); circuit leak
- [ ] Start: on, PSV (PSV: pinsp 18, peep 5, trigIn 8, trigEx 8, backupRate 12)
- [ ] Story: M. B. est somnolent, respire vite et superficiellement. Les gaz du sang montrent une hypercapnie (PaCO2 70 mmHg). SpO2 89 % à l'air.
- [ ] Story: Le médecin responsable du patient prescrit : VNI en aide inspiratoire (PSV), P insp 20 cmH2O, PEEP 5, fréquence de secours 16/min.
- [ ] Story: Un collègue a allumé l'appareil et l'a laissé en veille avec ses propres réglages. Vérifiez-les avant et pendant la ventilation.
- [ ] Task: Démarrer la ventilation — running = true
- [ ] Task: P insp à 20 cmH2O et fréquence de secours à 16/min, comme prescrit — mode = PSV and pinsp = 20 and backupRate = 16
- [ ] Task: PEEP à 5 cmH2O — peep = 5
- [ ] Task: Trigger expiratoire plus précoce (3 à 5) : le patient BPCO a besoin de temps pour expirer — trigEx 3–5
- [ ] Task: Trigger inspiratoire sensible (1 à 4) — trigIn 1–4
- [ ] Task: Chaque effort du patient déclenche un cycle, pendant 30 s — running = true and missedPct ≤ 10 and rate ≥ 18 for 30 s, after trigex
- [ ] Task: Régler l'alarme Vt bas (entre 200 et 250 ml) — lowVt 200–250
- [ ] Event: at 30 s of ventilation if missedPct ≥ 30: no change — "Vous voyez le thorax de M. B. se soulever sans que l'appareil n'envoie de cycle. Comparez sa fréquence à la FR totale de l'écran."

**3. Fuite au masque et alarmes** (Salle de réveil): Patient sous VNI : le masque fuit, puis le circuit se débranche. Reconnaître, regarder le patient, corriger.

- [ ] Patient: M. A., 55 kg, BPCO, sous VNI depuis 1 heure (preset bpco); circuit leak
- [ ] Start: on, running, PSV (PSV: pinsp 16, peep 5, trigIn 3, trigEx 4, backupRate 12)
- [ ] Story: M. A. est sous VNI (PSV 16/5) depuis une heure, bien adapté. Vous êtes à côté pour la surveillance.
- [ ] Story: Règle pour chaque alarme : regarder d'abord le patient, puis le masque et le circuit, puis l'appareil.
- [ ] Task: Repositionner le masque — maskLeakK ≤ 1, after event fuite
- [ ] Task (optional): Mettre l'alarme en pause audio pendant que vous agissez — paused, after event debranche
- [ ] Task: Rebrancher le circuit — patient disconnected = false, after event debranche
- [ ] Task: Plus d'alarme Pression basse, patient ventilé pendant 20 s — running = true and alarm lowP = false and vtPerKg ≥ 4 for 20 s, after reconnect
- [ ] Event: at 20 s of ventilation: maskLeakK 30 — "M. A. s'agite et tire sur son masque. Vous entendez de l'air siffler."
- [ ] Event: 25 s after task mask: disconnected true — "Pendant la toilette, le circuit s'est détaché du masque."

**4. Trachéotomie en PCV(A)** (Réanimation): Patient trachéotomisé : monter la ventilation invasive en PCV(A), puis gérer un Vt bas dû aux sécrétions.

- [ ] Patient: M. T., 50 kg, maladie neuromusculaire, trachéotomisé (preset neuro); circuit leak
- [ ] Start: off, PSV
- [ ] Story: M. T. arrive en réanimation avec sa trachéotomie. Il est ventilé la nuit à domicile.
- [ ] Story: Le médecin responsable du patient prescrit : PCV(A), P insp 14 cmH2O, PEEP 5, fréquence 14/min, Ti 1,0 s. Alarme Vt bas à 250 ml.
- [ ] Story: Le dernier patient était sous masque : l'appareil est encore réglé pour un circuit à fuite. M. T. a un circuit à valve expiratoire.
- [ ] Task: Allumer le ventilateur — power = on
- [ ] Task: Choisir le circuit à valve expiratoire (Autres, en veille) — circuit = valve
- [ ] Task: Choisir le mode PCV(A) — mode = PCV(A)
- [ ] Task: Régler P insp 14, PEEP 5, fréquence 14, Ti 1,0 s — mode = PCV(A) and pinsp = 14 and peep = 5 and rate = 14 and ti 0.95–1.05
- [ ] Task: Régler l'alarme Vt bas à 250 ml — lowVt = 250
- [ ] Task: Démarrer la ventilation — running = true, after circuit
- [ ] Task: Vt entre 5 et 8 ml/kg pendant 20 s — running = true and vtPerKg 5–8 for 20 s, after start
- [ ] Task: Aspirer la canule — secretions ≤ 0.05, after event secretions
- [ ] Task: Vt revenu au-dessus de 5 ml/kg, plus d'alarme Vt bas, pendant 20 s — running = true and vtPerKg ≥ 5 and alarm lowVt = false for 20 s, after suction
- [ ] Event: 20 s after task vt: secretions 0.7 — "M. T. tousse. Vous entendez des gargouillements dans la canule."

**5. Trachéotomie en VCV(A) : pression haute** (Réanimation): Alarme Pression haute chez un patient trachéotomisé en VCV(A). Démarche : patient, canule, circuit, appareil.

- [ ] Patient: M. T., 50 kg, maladie neuromusculaire, trachéotomisé (preset neuro); circuit valve
- [ ] Start: on, running, VCV(A) (VCV(A): vt 350, peep 5, rate 14, ti 1)
- [ ] Story: M. T. est ventilé en VCV(A) : Vt 350 ml, PEEP 5, fréquence 14/min. Alarme Pression haute à 30 cmH2O.
- [ ] Story: En VCV, l'appareil envoie le volume réglé : si le passage se rétrécit, c'est la pression qui monte. Ne montez pas la limite de pression haute pour faire taire l'alarme.
- [ ] Task (optional): Mettre l'alarme en pause audio pendant que vous regardez le patient — paused, after event bouchon
- [ ] Task: Aspirer la canule (bouchon de sécrétions) — tubeBlock ≤ 0.05, after event bouchon
- [ ] Task: Ppic sous 25 cmH2O et plus d'alarme Pression haute, pendant 20 s — running = true and ppeak ≤ 25 and alarm highP = false for 20 s, after suction
- [ ] Task: Limite de pression haute laissée à 30 cmH2O ou moins — highP ≤ 30, after ok
- [ ] Event: at 25 s of ventilation: tubeBlock 0.3 — "M. T. s'agite et devient rouge. Vous entendez un bruit dans la canule."

**6. Démarrage et arrêt** (Salle de réveil): Allumer, régler selon la prescription, démarrer, passer en mode domicile pour le retour en service, arrêter correctement.

- [ ] Patient: Mme V., 55 kg, sous VNI la nuit à domicile (preset bpco); circuit leak
- [ ] Start: off, PSV
- [ ] Story: Mme V. utilise ce ventilateur chez elle la nuit. Elle se repose en salle de réveil avant de remonter dans le service.
- [ ] Story: Réglages de son ordonnance : PSV, P insp 14 cmH2O, PEEP 5, fréquence de secours 12/min.
- [ ] Story: Sur un vrai appareil, faites aussi le test avant utilisation et choisissez le profil du patient : ils ne sont pas simulés ici.
- [ ] Task: Allumer (bouton latéral) — power = on
- [ ] Task: Régler PSV, P insp 14, PEEP 5, fréquence de secours 12 — mode = PSV and pinsp = 14 and peep = 5 and backupRate = 12
- [ ] Task: Démarrer (maintenir Start/Stop) — running = true
- [ ] Task: Passer en mode domicile pour le retour dans le service — home = true, after start
- [ ] Task: Arrêter la ventilation (Start/Stop puis bouton latéral) — running = false, after home
- [ ] Task: Éteindre l'appareil — power = off, after stop

#### Fiches (`content/core/ventilateur/fiches.json`): all text written by Claude

- [ ] **Regarder le patient d'abord** (geste): Devant toute alarme ou tout changement, le patient passe avant l'appareil. Étapes : Regarder d'abord le patient : conscience, couleur, mouvements du thorax, SpO2 sur le moniteur patient. / Puis l'interface : masque bien posé, canule en place et perméable. / Puis le circuit : branché, pas plié, pas d'eau dedans. / Enfin l'appareil : mode, réglages, limites d'alarme. / Patient demi-assis s'il le tolère : il respire mieux. / Si le patient va mal : ventiler au ballon avec de l'oxygène et appeler le médecin responsable du patient.
- [ ] **Allumer et démarrer** (geste): Le ventilateur s'allume par le bouton latéral, puis démarre la ventilation quand on maintient Start/Stop. Étapes : Appuyer sur le bouton latéral : l'appareil s'allume en veille. / Sur un vrai appareil : faire le test avant utilisation (non simulé ici). / Vérifier le circuit (Autres), le mode (Mode) et les réglages (Réglages) selon la prescription. / Régler les alarmes (Alarmes). / Brancher le patient, puis maintenir Start/Stop jusqu'à ce que la barre soit pleine. Erreurs : Démarrer avant d'avoir vérifié les réglages laissés par le patient précédent. / Oublier de changer de circuit entre un patient au masque et un patient trachéotomisé.
- [ ] **Arrêter et éteindre** (geste): L'arrêt demande deux gestes, pour éviter un arrêt par erreur. Étapes : Maintenir Start/Stop jusqu'à ce que la barre soit pleine. / Dans les 10 secondes, appuyer sur le bouton latéral pour confirmer l'arrêt. / L'appareil repasse en veille. Appuyer encore sur le bouton latéral pour l'éteindre. Erreurs : Débrancher le patient avant d'avoir arrêté : l'alarme de pression basse se déclenche.
- [ ] **Mode domicile** (geste): En mode domicile, les réglages sont verrouillés : le patient ou la famille ne peut pas les changer par erreur. Étapes : Mode → Mode appareil → Domicile, puis confirmer avec « Oui ». / Pour revenir en mode clinique : maintenir − et + ensemble jusqu'à ce que la barre soit pleine. Erreurs : Laisser l'appareil en mode clinique quand le patient retourne dans le service ou chez lui.
- [ ] **Type de circuit** (geste): Circuit à fuite : masque, VNI et CPAP, avec un orifice de fuite. Circuit à valve expiratoire : trachéotomie, ventilation invasive. Étapes : Autres → Circuit. Le changement n'est possible qu'en veille. / Le circuit choisi doit être celui monté sur l'appareil. Erreurs : Garder le réglage « circuit à fuite » pour un patient trachéotomisé : les volumes affichés et les alarmes sont faux.
- [ ] **Pause audio des alarmes** (geste): Le bouton de pause coupe le son des alarmes pendant 60 secondes. L'alarme reste affichée. Étapes : Appuyer sur la pause pour travailler au calme. / Regarder le patient, corriger la cause. / Si l'alarme revient, chercher encore la cause. Erreurs : Mettre en pause et partir. / Changer la limite d'alarme pour faire taire une alarme.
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

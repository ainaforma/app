# F1 – Site profile intake: plan

**Where:** `#/profil` in every edition. The general edition links it from its home screen, and the chooser links to
`/general/#/profil` ("Votre hôpital n'est pas dans la liste ?"), so a new hospital fills it in there. A hospital's own
edition links it from "À propos" and prefills it with its current `site.json`, so the lead can correct it. Works
offline (it is part of the installed app).

**Files**
- `src/views/profile.js`: the form (fields declared in one list), draft kept on the phone (`aina:<id>:profil`),
  live result: what is still missing, the `site.json`, and WhatsApp (`wa.me/?text=`), copy and download buttons.
- `content/schema/site.schema.json`: new optional fields (see CONTENT_GUIDE.md). Existing files stay valid; `schema` stays 1.
- `content/core/catalogue.json`: the drug names, ventilators and machines the form offers. Names only, no doses.
- `scripts/check-content.mjs`: drug, ventilator and machine ids must be in the catalogue.
- `src/i18n/fr.json`: every label (`profil.*`).

**Decisions taken (change them if you disagree)**
1. Drug strengths are free text typed by the hospital ("flacon 50 mg/ml, 10 ml"), not structured numbers. B1 will
   need numbers; the calculator plan will propose how to turn these into reviewed `site.json.drugs` data.
2. No phone number field (the profile goes into a public repository). The lead gives a name and a role.
3. WhatsApp opens with no recipient: the lead chooses you. Putting your number in the app would publish it.
4. Required: hospital, town, short name, address, anaesthetist on site, SpO2, PNI, ECG, EtCO2. The rest is optional.

**Open questions for Joel**
- The drug list (REVIEW.md 2d).
- Should a hospital's edition show anything from the profile yet (e.g. "Hôpital de référence" in À propos)?
  Nothing in the app reads the new fields until A2, B1 and the escalation wording (roadmap rule 6).
- Mandritsara's profile is filled in from the department's documents (`docs/sources-hvmm.md`, REVIEW.md 2c), not through the form. Open questions there: ventilator model, defibrillator, referral hospital and transfer time, recovery and HDU beds.

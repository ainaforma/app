# Content guide

All clinical content lives in `content/`. To change it, edit or add a file, then push to `main`.
GitHub rebuilds the site in about 2 minutes, and phones show "Nouvelle version disponible" the next time they are online.

Before pushing, run `npm run check`: it checks every edition against the schemas in `content/schema/` and catches
broken references (an unknown step id, a scenario with no correct answer…). Each error starts with the edition,
e.g. `[mandritsara]`. Then run `npm run review` to refresh the list of invented text in REVIEW.md
(`SITE=<id> npm run review` for another edition).

## Folder layout: core and sites

```
content/
  core/                    shared by every edition
    algorithms/  scenarios/
    monitor.json
  sites/
    <id>/                  one folder per edition (mandritsara, general…)
      site.json            the hospital's profile (below)
      algorithms/  scenarios/
      sections.json        home screen sections
      monitor.json         optional: replaces core/monitor.json for this hospital
  schema/                  JSON Schemas used by npm run check
```

An edition's content is `core/` plus its own `sites/<id>/` folder, merged when the site is built:

- In `algorithms/` and `scenarios/`, files are matched by their `"id"`. A site file with the same id as a core
  file **replaces** it for that edition only.
- `monitor.json` and `sections.json`: the site's own copy, if it has one, replaces the core one.
- The phone receives plain merged JSON, exactly as before. Nothing is fetched later.

Today all six algorithms and scenarios are Mandritsara's own (`content/sites/mandritsara/`) and `core/` holds
only `monitor.json`. Content moves to `core/` only once it is agreed for every hospital.

## site.json (the hospital's profile)

```json
{
  "schema": 1,
  "id": "mandritsara",                 // = the folder name; also the address: ainaforma.org/mandritsara/
  "name": "Aina HVMM",                 // app name on the phone and in the browser tab
  "shortName": "Aina HVMM",            // under the home-screen icon
  "title": "Aina",                     // big title on the home screen
  "bandLabel": "HVMM · Mandritsara",   // small green line above the title
  "hospital": "Hôpitaly Vaovao Mahafaly, Mandritsara",   // PDF header, À propos, chooser
  "place": "Mandritsara",              // chooser button
  "theme": "#0b5d7a",                  // browser bar colour
  "languages": ["fr"],
  "staffing": { "anaesthetistOnSite": false, "referral": "", "transferHours": null },
  "equipment": { "spo2": true, "nibp": true, "ecg": true, "etco2": true, "ventilators": [] },
  "drugs": {},
  "signoff": { "by": "", "date": "", "note": "Algorithmes du service, mise à jour oct 2022" }
}
```

Leave a field empty rather than guess. `staffing`, `drugs` and `signoff` are not used by the app yet.

Optional fields, filled in by the profile form: `staffing.nurseAnaesthetists`, `recoveryNurses`, `transferMeans`;
`facilities` (`theatres`, `recoveryBeds`, `icuBeds`); `oxygen` (`concentrator`, `cylinders`, `piped`, `note`);
`power` (`generator`, `note`); `equipment.defibrillator`, `suction`, `anaesthesiaMachines`, `ventilators`, `note`;
`drugs` (`{ "ketamine": { "presentations": ["flacon 50 mg/ml, 10 ml"] } }`); `blood` (`available`, `note`);
`lead` (`name`, `role`, `date`); `notes`. Drug, ventilator and machine ids must be in `content/core/catalogue.json`
(`npm run check` says so if not).

### The profile form (`#/profil`)

A hospital lead fills in the profile on their phone, offline: in the general edition from the home screen (and from
the chooser: "Votre hôpital n'est pas dans la liste ?"), in a hospital's own edition from "À propos", prefilled with
its current profile. The form produces a `site.json` that passes the schema, to send by WhatsApp, copy or download.
To add it: create `content/sites/<id>/`, save the file as `site.json`, copy `sections.json` from `general/`, run
`npm run check`, open a pull request. The lists the form offers (drugs, ventilators, machines) are in
`content/core/catalogue.json`.
`equipment` decides what `requires` keeps (below). Every value must be confirmed by the hospital (REVIEW.md, 2c).

## Content for some hospitals only: `requires`

Any block, step, sub-step, option, scenario question or algorithm can carry `"requires": ["etco2"]`
(any of `spo2`, `nibp`, `ecg`, `etco2`). When an edition's `equipment` has `false` for one of them, the build
leaves that item out of that edition. On a monitor, write the value as an object to make it conditional:

```json
"show": ["hr", "bp", "spo2", { "id": "etco2", "requires": ["etco2"] }]
```

`npm run check` runs after this filtering, so it reports a scenario that no longer works for a hospital (for
example a question whose correct option was removed), with "(after removing what this site's equipment cannot
do)". Adding `requires` to existing content is a clinical decision: none is tagged yet.

## Algorithm (`content/sites/<id>/algorithms/<id>.json` or `content/core/algorithms/`)

One file per algorithm. It is used by both the reference card and the simulations, so a correction here appears everywhere.

```json
{
  "id": "hypoxie",                 // short, lowercase, no spaces: used in links and by scenarios
  "order": 1,                      // position in the lists
  "title": "Hypoxie",
  "source": "Algorithmes HVMM, mise à jour oct 2022, page 1",
  "blocks": [
    { "id": "o2", "label": "O2", "colour": "red",        // colour: red, amber or green (as on the poster)
      "steps": [
        { "id": "o2-1", "text": "100% oxygène" },
        { "id": "e-1", "text": "Exclure les causes :",   // a step can have sub-steps
          "sub": [ { "id": "e-1a", "text": "A - intubation bronchique sélective…" } ] },
        { "id": "d-1", "text": "Propofol 1-2mg/kg",       // optional per-kg dose, calculated for children
          "dose": { "drug": "Propofol", "perKg": [1, 2], "unit": "mg" } }
      ],
      "callout": "Optional red box shown under this block"
    }
  ]
}
```

- Step ids must be unique within the algorithm. Scenarios refer to them, so **do not rename an id** once a scenario uses it; change only the text.
- `dose.perKg` is `[lowest, highest]` per kg (use the same number twice for a single dose). The app shows weight × dose with no rounding, minimum or maximum. Doses are shown only in a scenario whose patient has `"child": true`, or on a card opened with `#/algo/<id>?kg=<weight>`.
- `"childOnly": true` on a dose is a reminder that the adult dose is different (written in the text).

**After changing an algorithm, run `SITE=<edition> npm run pdf`** (needs Google Chrome on the computer; `SITE` defaults to mandritsara). It rebuilds `public/algorithmes-<edition>.pdf`, the printable version offered under "Algorithmes", so the PDF always matches the app. It stops without saving if a page no longer fits on A4. An edition without that file simply has no download button.

## Scenario (`content/sites/<id>/scenarios/<id>.json` or `content/core/scenarios/`)

```json
{
  "id": "hypoxie-01",
  "algorithm": "hypoxie",                       // id of the algorithm it follows
  "order": 1,
  "title": "Désaturation pendant une laparotomie",
  "patient": { "label": "Homme, 36 ans", "weightKg": 60, "child": false },
  "setting": "Bloc opératoire…",
  "story": "What is happening…",
  "monitor": {
    "show": ["hr", "bp", "spo2", "etco2"],       // any of these, in this order (see "requires" for conditional ones)
    "start": { "hr": 96, "sys": 118, "dia": 72, "spo2": 89, "etco2": 38 }
  },
  "wrong": { "change": { "spo2": -3, "hr": 5 }, "seconds": 30 },   // each wrong choice
  "steps": [
    {
      "block": "o2",                             // the algorithm block this question tests
      "prompt": "SpO2 89 % et en baisse. Que faites-vous en premier ?",
      "options": [
        { "steps": ["o2-1", "o2-2", "o2-3"], "correct": true },   // quotes the algorithm
        { "steps": ["d-1"] },                                       // a later step, chosen too early
        { "text": "Attendre une minute", "feedback": "Optional extra feedback" }  // invented wrong option
      ],
      "result": "What happens after the right choice.",
      "after": { "spo2": 90, "hr": 98 }          // monitor values after the right choice
    }
  ]
}
```

Rules:
- One question per block, in the algorithm's order. A block can be left out if the case doesn't need it; the debrief will still list it.
- Exactly one correct option, and it must quote the algorithm (`steps` from that block), never free text.
- 2 to 4 options. Prefer real steps from **later** blocks as wrong options: they test the order without inventing clinical actions.
- Wrong-choice feedback is automatic: it quotes the block that should come now. `feedback` adds to it.
- Everything you write in a scenario (story, values, invented options, results) appears in REVIEW.md after `npm run review`.

## Monitor thresholds (`content/core/monitor.json`)

`low` and `high` are `[amber, red]`: at or beyond the first number the tile turns amber, the second red.

## Home screen sections (`content/sites/<id>/sections.json`)

Ids: `simulations` and `algorithmes` (visible), and the hidden placeholders `reveil`, `materiel`, `calculs`,
`apprendre`, `quiz`, `protocoles`. `"visible": false` hides one. Each placeholder needs its own view in
`src/views/` before it is switched on; its name is `section.<id>` in `src/i18n/fr.json`.

On first opening an edition the app asks "Je suis : Infirmier(ère) anesthésiste / Infirmier(ère) de salle de
réveil / Autre" (changeable in "À propos"). The answer only changes the order of the visible sections
(`src/role.js`); it never hides anything.

## "Quoi de neuf" and the version number

Add an entry at the top of `CHANGELOG.md`:

```
## 0.2.0 – 2026-12-20
### Quoi de neuf
- Nouvelle simulation : Hypotension.
### Notes
- Anything for us only.
```

The home screen shows the newest version, its date and its "Quoi de neuf" bullets.

## Words on screen (not clinical)

Buttons, titles and messages are in `src/i18n/fr.json`. For Malagasy: copy it to `mg.json`, translate the values, and register it in `src/i18n.js`. Clinical content would then need Malagasy versions of the content files too (planned for later).

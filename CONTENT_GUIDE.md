# Content guide

All clinical content lives in `content/`. To change it, edit or add a file, then push to `main`.
GitHub rebuilds the site in about 2 minutes, and phones show "Nouvelle version disponible" the next time they are online.

Before pushing, run `npm run check`: it catches broken references (an unknown step id, a scenario with no correct answer…).
Then run `npm run review` to refresh the list of invented text in REVIEW.md.

## Algorithm (`content/algorithms/<id>.json`)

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

**After changing an algorithm, run `npm run pdf`** (needs Google Chrome on the computer). It rebuilds `public/algorithmes-hvmm.pdf`, the printable version offered under "Algorithmes", so the PDF always matches the app. It stops without saving if a page no longer fits on A4.

## Scenario (`content/scenarios/<id>.json`)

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
    "show": ["hr", "bp", "spo2", "etco2"],       // any of these, in this order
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

## Monitor thresholds (`content/monitor.json`)

`low` and `high` are `[amber, red]`: at or beyond the first number the tile turns amber, the second red.

## Home screen sections (`content/sections.json`)

`"visible": false` hides a tile. Protocoles, Calculs and Quiz exist as hidden placeholders. Each needs its own view in `src/views/` before it is switched on.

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

# Aina

**ainaforma.org** – Formation en anesthésie et salle de réveil.

Offline-first teaching app (PWA) for nurse anaesthetists and recovery nurses in Madagascar, who often work
without an anaesthetist on site: emergency simulations and reference cards built from each hospital's algorithms.

**Outil pédagogique – ne remplace pas le jugement clinique ni les protocoles du service.**

- Content: `content/`. How to add or change it: [CONTENT_GUIDE.md](CONTENT_GUIDE.md)
- Clinical review checklist: [REVIEW.md](REVIEW.md)
- Releases: [CHANGELOG.md](CHANGELOG.md)

No backend, no logins, no analytics. Progress is stored only on the phone.

## Editions

One codebase, one **edition** per hospital, each its own installable app:

| Edition | Address | Content |
|---|---|---|
| Mandritsara (Hôpitaly Vaovao Mahafaly) | https://ainaforma.org/mandritsara/ | the department's 6 algorithms and 6 simulations |
| General | https://ainaforma.org/general/ | for any hospital not yet set up (no content yet) |

https://ainaforma.org/ is a small chooser page ("Choisissez votre hôpital"). It is not an app and has no
offline cache, so it always shows the current list.

An edition is `content/core/` (shared by everyone) plus `content/sites/<id>/` (that hospital's own files and its
profile, `site.json`), merged when the site is built. Each edition stores its data on the phone under
`aina:<id>:`, so two editions on one phone never mix.

### Add a hospital

1. Copy `content/sites/general/` to `content/sites/<id>/` (short, lowercase, e.g. `mahajanga`).
2. Fill in `site.json`: `id` (= the folder name), names, `bandLabel`, `hospital`, `place`, and the `equipment`
   the hospital really has. See [CONTENT_GUIDE.md](CONTENT_GUIDE.md#sitejson-the-hospitals-profile).
3. Add its own layer: `algorithms/`, `scenarios/` and `sections.json` in that folder (a file with the same `id`
   as one in `content/core/` replaces it for this hospital only).
4. Run `npm run check`. It checks every edition and names the edition in each error.
5. Push to `main`. The new edition appears at `https://ainaforma.org/<id>/` and on the chooser.

## Run locally

```bash
npm install
npm run dev                      # Mandritsara edition: http://localhost:5173/mandritsara/
SITE=general npm run dev         # another edition: http://localhost:5173/general/
npm run build && npm run preview # the whole site as published, with the chooser: http://localhost:4173/
```

`npm run build` checks every edition, then builds each into `dist/<id>/`, the chooser into `dist/index.html`
and writes `dist/CNAME`. `SITE=<id> npm run build:site` builds one edition only.

Offline mode and "Ajouter à l'écran d'accueil" need HTTPS, so on a phone they work on the published site,
not over the LAN.

## Publishing

Every push to `main` runs `.github/workflows/deploy.yml`: it installs, checks every edition, builds and publishes
https://ainaforma.org (about 2 minutes). Phones pick up the new version the next time they are online.

One-time settings in the repository (**ainaforma/app**): **Settings → Pages → Build and deployment → Source:
GitHub Actions**, and **Custom domain: ainaforma.org** with **Enforce HTTPS** ticked.

The source PDF in `sources/` is not in the repository (see `.gitignore`).

## The old address

The app used to live at `mandritsara.github.io/anesthesie/`. `moved/` holds a page that says it has moved and a
service worker that clears old installs. It is not published (see the pull request that added it).

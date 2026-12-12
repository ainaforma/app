# Anesthésie HVMM

Offline-first teaching app (PWA) for the nurse anaesthetists of Hôpitaly Vaovao Mahafaly, Mandritsara.
Emergency simulations and reference cards built from the department's algorithms (Oct 2022).

**Outil pédagogique – ne remplace pas le jugement clinique ni les protocoles du service.**

- Content: `content/`. How to add or change it: [CONTENT_GUIDE.md](CONTENT_GUIDE.md)
- Clinical review checklist: [REVIEW.md](REVIEW.md)
- Releases: [CHANGELOG.md](CHANGELOG.md)

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173/anesthesie/ (and your LAN address, for a phone on the same wifi)
npm run build && npm run preview   # the real offline build, http://localhost:4173/anesthesie/
```

Offline mode and "Ajouter à l'écran d'accueil" need HTTPS, so on a phone they work on the GitHub Pages site, not over the LAN.

No backend, no logins, no analytics. Progress is stored only on the phone.

## Publishing

Every push to `main` runs `.github/workflows/deploy.yml`: it installs, checks the content, builds and publishes to
https://mandritsara.github.io/anesthesie/ (about 2 minutes). Phones pick up the new version the next time they are online.

One-time setting: repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The source PDF in `sources/` is not in the repository (see `.gitignore`).

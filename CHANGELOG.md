# Changelog

The newest entry appears in the app: version, date, and the "Quoi de neuf" bullets (in French, for the nurses).
Add a new entry at the top for every release. "Notes" is for us only.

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

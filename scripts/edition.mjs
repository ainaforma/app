// Builds one edition's content: content/core plus content/sites/<id>, merged at build time.
// Used by the Vite plugin (the app) and by the scripts (check, review, pdf), so they all see the same thing.
//
// - Folders (algorithms, scenarios): files are matched by their "id". A site file with the same id as a
//   core file replaces it.
// - Single files (monitor.json, sections.json, catalogue.json): the site's copy, if it has one, replaces the core one.
// - "requires": ["etco2", ...] on any object (block, step, option, ...) or on a monitor field
//   ({ "id": "etco2", "requires": ["etco2"] } in monitor.show) drops it when the site's
//   equipment lacks one of the items. Nothing in the content uses it yet.
import { readFileSync, readdirSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('../', import.meta.url));
const CONTENT = new URL('../content/', import.meta.url);
const rel = (u) => fileURLToPath(u).slice(ROOT.length);
const json = (u) => JSON.parse(readFileSync(u, 'utf8'));

export const DEFAULT_SITE = 'mandritsara';

export function siteIds() {
  return readdirSync(new URL('sites/', CONTENT), { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(new URL(`sites/${d.name}/site.json`, CONTENT)))
    .map((d) => d.name).sort();
}

function folder(sub) {
  const u = new URL(sub, CONTENT);
  if (!existsSync(u)) return [];
  return readdirSync(u).filter((f) => f.endsWith('.json')).sort()
    .map((f) => ({ file: rel(new URL(f, u)), data: json(new URL(f, u)) }));
}

function single(siteId, name) {
  for (const u of [new URL(`sites/${siteId}/${name}`, CONTENT), new URL(`core/${name}`, CONTENT)]) {
    if (existsSync(u)) return { file: rel(u), data: json(u) };
  }
  return null;
}

// Drop everything whose "requires" lists equipment the site doesn't have. Returns a new value.
export function filterRequires(value, equipment) {
  const ok = (x) => !(x && typeof x === 'object' && Array.isArray(x.requires)) || x.requires.every((r) => equipment[r] === true);
  const walk = (v) => {
    if (Array.isArray(v)) return v.filter(ok).map(walk);
    if (v && typeof v === 'object') {
      const out = {};
      for (const [k, x] of Object.entries(v)) if (k !== 'requires' && ok(x)) out[k] = walk(x);
      return out;
    }
    return v;
  };
  return walk(value);
}

// monitor.show entries may be "etco2" or { "id": "etco2", "requires": [...] }; the app wants plain names.
function plainMonitor(scenario) {
  if (!scenario.monitor || !Array.isArray(scenario.monitor.show)) return scenario;
  return { ...scenario, monitor: { ...scenario.monitor, show: scenario.monitor.show.map((x) => (typeof x === 'string' ? x : x.id)) } };
}

export const TAGLINE = 'Formation en anesthésie et salle de réveil';
// The printable algorithms PDF of an edition, if it has one: public/algorithmes-<id>.pdf
export const pdfName = (siteId) => `algorithmes-${siteId}.pdf`;
export const hasPdf = (siteId) => existsSync(new URL(`../public/${pdfName(siteId)}`, import.meta.url));
export const description = (site) => TAGLINE + (site.hospital ? ` – ${site.hospital}` : '');

export function loadEdition(siteId = DEFAULT_SITE) {
  const siteUrl = new URL(`sites/${siteId}/site.json`, CONTENT);
  if (!existsSync(siteUrl)) throw new Error(`Unknown edition "${siteId}": no content/sites/${siteId}/site.json`);
  const site = json(siteUrl);
  const equipment = site.equipment || {};

  const merged = (kind) => {
    const byId = new Map();
    for (const f of [...folder(`core/${kind}/`), ...folder(`sites/${siteId}/${kind}/`)]) byId.set(f.data.id, f);
    // A whole algorithm or scenario with "requires" the site can't meet is left out too.
    const meets = (d) => !Array.isArray(d.requires) || d.requires.every((r) => equipment[r] === true);
    return [...byId.values()].filter((f) => meets(f.data)).map((f) => ({ file: f.file, data: filterRequires(f.data, equipment) }));
  };
  const algorithms = merged('algorithms');
  const scenarios = merged('scenarios').map((f) => ({ file: f.file, data: plainMonitor(f.data) }));
  const sections = single(siteId, 'sections.json');
  const monitor = single(siteId, 'monitor.json');
  const catalogue = single(siteId, 'catalogue.json');
  // B1 drug calculator: the hospital's own sheets (dilution tables, protocols). Only editions that have them show it.
  const meds = { perfusions: single(siteId, 'medicaments/perfusions.json'), reanimation: single(siteId, 'medicaments/reanimation.json'),
    fentanyl: single(siteId, 'medicaments/fentanyl.json') };
  const enfant = single(siteId, 'enfant/carte.json');
  const checklists = single(siteId, 'checklists/checklists.json');
  const reveil = single(siteId, 'reveil/reveil.json');
  const preop = single(siteId, 'preop/preop.json');
  const lecons = single(siteId, 'apprendre/lecons.json'), quiz = single(siteId, 'apprendre/quiz.json');   // D1, D2                   // B4: pre-anaesthetic consultation chart               // C1: discharge score, HDU admission form   // B3: the site's checklists and trolley lists      // B2 children's card: the site's paediatric sheet
  const hasMeds = Object.values(meds).some(Boolean);
  const vent = { device: single(siteId, 'ventilateur/device.json'), patients: single(siteId, 'ventilateur/patients.json'),
    fiches: single(siteId, 'ventilateur/fiches.json'), protocole: single(siteId, 'ventilateur/protocole.json') };
  // The ventilator simulator is offered only in editions whose profile lists a Vivo 50 type ventilator.
  const hasVent = (site.equipment && site.equipment.ventilators || []).includes('vivo50') && vent.device && vent.patients;
  return {
    id: siteId,
    site,
    algorithms,                       // [{ file, data }]
    scenarios,
    sections: sections ? sections.data : { sections: [] },
    monitor: monitor ? monitor.data : {},
    ventilateur: hasVent ? { device: vent.device.data, patients: vent.patients.data.patients,
      fiches: vent.fiches ? vent.fiches.data.fiches : [],
      protocole: vent.protocole ? vent.protocole.data : null,   // the hospital's own ventilation protocol, if it has one
      // Which units the simulator offers: the site's ventilators that device.json describes (vivo50, vivo65).
      models: site.equipment.ventilators.filter((v) => vent.device.data.models && vent.device.data.models[v]) } : null,
    enfant: enfant ? enfant.data : null,
    checklists: checklists ? checklists.data : null,
    reveil: reveil ? reveil.data : null,
    preop: preop ? preop.data : null,
    apprendre: lecons || quiz ? { lessons: lecons ? lecons.data.lessons : [], quizzes: quiz ? quiz.data.quizzes : [] } : null,
    medicaments: hasMeds ? Object.fromEntries(Object.entries(meds).map(([k, f]) => [k, f ? f.data : null])) : null,
    catalogue: catalogue ? catalogue.data : { drugGroups: [], ventilators: [], anaesthesiaMachines: [] },
    files: { sections: sections && sections.file, monitor: monitor && monitor.file, catalogue: catalogue && catalogue.file,
      ventDevice: vent.device && vent.device.file, ventPatients: vent.patients && vent.patients.file,
      ventFiches: vent.fiches && vent.fiches.file, ventProtocole: vent.protocole && vent.protocole.file,
      enfant: enfant && enfant.file, checklists: checklists && checklists.file, reveil: reveil && reveil.file, preop: preop && preop.file, lecons: lecons && lecons.file, quiz: quiz && quiz.file,
      meds: Object.fromEntries(Object.entries(meds).map(([k, f]) => [k, f && f.file])) }
  };
}

// The Vite plugin: `import edition from 'virtual:edition'` gives the merged content as plain JSON.
export function editionPlugin(siteId) {
  const ID = 'virtual:edition', RID = '\0' + ID;
  let outDir;
  return {
    name: 'aina-edition',
    configResolved(c) { outDir = c.build.outDir; },
    // index.html placeholders: page title, description and theme colour of this edition.
    transformIndexHtml(html) {
      const s = loadEdition(siteId).site;
      const attr = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
      return html.replace(/%AINA_NAME%/g, attr(s.name)).replace(/%AINA_THEME%/g, attr(s.theme))
        .replace(/%AINA_DESCRIPTION%/g, attr(description(s)));
    },
    // public/ holds every edition's PDF; keep only this edition's one in its output.
    closeBundle() {
      if (!outDir || !existsSync(outDir)) return;
      for (const f of readdirSync(outDir)) {
        if (/^algorithmes-.+\.pdf$/.test(f) && f !== pdfName(siteId)) rmSync(join(outDir, f));
      }
    },
    resolveId: (id) => (id === ID ? RID : null),
    load(id) {
      if (id !== RID) return null;
      const e = loadEdition(siteId);
      // Watch every content file so `npm run dev` reloads when one changes.
      for (const f of [...e.algorithms, ...e.scenarios]) this.addWatchFile(ROOT + f.file);
      for (const f of Object.values(e.files).flatMap((v) => (v && typeof v === 'object' ? Object.values(v) : [v]))) if (f) this.addWatchFile(ROOT + f);
      this.addWatchFile(ROOT + `content/sites/${siteId}/site.json`);
      return 'export default ' + JSON.stringify({
        site: e.site,
        algorithms: e.algorithms.map((f) => f.data),
        scenarios: e.scenarios.map((f) => f.data),
        sections: e.sections.sections || [],
        monitor: e.monitor,
        catalogue: e.catalogue,
        ventilateur: e.ventilateur,
        medicaments: e.medicaments,
        enfant: e.enfant,
        checklists: e.checklists,
        reveil: e.reveil,
        preop: e.preop,
        apprendre: e.apprendre,
        pdf: hasPdf(siteId) ? pdfName(siteId) : null
      });
    }
  };
}

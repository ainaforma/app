// npm run build: checks and builds every edition (content/sites/<id>) into dist/<id>/, then writes the
// chooser page (dist/index.html, not a PWA) and dist/CNAME. The result is the whole site for GitHub Pages.
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
import { siteIds, loadEdition, TAGLINE } from './edition.mjs';

const DOMAIN = 'ainaforma.org';
const ids = siteIds();
const run = (cmd, args, env = {}) => {
  const r = spawnSync(cmd, args, { stdio: 'inherit', env: { ...process.env, ...env } });
  if (r.status !== 0) process.exit(r.status || 1);
};

run('node', ['scripts/check-content.mjs']);           // every edition, after merging and filtering
rmSync('dist', { recursive: true, force: true });
for (const id of ids) {
  console.log(`\n== Edition ${id} → dist/${id}/`);
  run('npx', ['vite', 'build', '--logLevel', 'warn'], { SITE: id });
}

// The chooser: hospitals first (alphabetical by place), the general edition last as "Version générale".
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sites = ids.map((id) => loadEdition(id).site);
const hospitals = sites.filter((s) => s.id !== 'general').sort((a, b) => (a.place || a.id).localeCompare(b.place || b.id, 'fr'));
const general = sites.find((s) => s.id === 'general');
const buttons = hospitals.map((s) => `<a class="site" href="/${esc(s.id)}/"><b>${esc(s.place || s.name)}</b><span>${esc(s.hospital)}</span></a>`)
  .concat(general ? [`<a class="site general" href="/general/"><b>Version générale</b><span>Pour tout hôpital</span></a>`] : []).join('\n      ');
const html = readFileSync('chooser/index.html', 'utf8')
  .replaceAll('%TAGLINE%', esc(TAGLINE))
  .replace('%BUTTONS%', buttons);
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', html);
writeFileSync('dist/CNAME', DOMAIN + '\n');
console.log(`\nBuilt ${ids.length} editions (${ids.join(', ')}), chooser and CNAME (${DOMAIN}) in dist/.`);

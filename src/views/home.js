import { t } from '../i18n.js';
import { esc } from '../util.js';
import { sections } from '../content.js';
import { release } from '../release.js';

const ICONS = {
  simulations: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
  algorithmes: '<path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  protocoles: '<path d="M7 3h10l2 3v15H5V3z"/>',
  calculs: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M8 16h2M12 16h2"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>'
};

export function home() {
  const tiles = sections.filter((s) => s.visible).map((s) => `
    <a class="tile" href="#/${s.id}">
      <svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[s.id] || ''}</svg>
      <span><b>${esc(t('section.' + s.id))}</b><small>${esc(t('section.' + s.id + '.desc'))}</small></span>
    </a>`).join('');
  const notes = release.notes.map((n) => `<li>${esc(n)}</li>`).join('');
  return `
    <header class="hero">
      <h1>${esc(t('app.name'))}</h1>
      <p>${esc(t('app.hospital'))}</p>
    </header>
    <nav class="tiles">${tiles}</nav>
    <section class="release">
      <p class="ver">${esc(t('home.version', { version: release.version, date: release.date }))}</p>
      ${notes ? `<details><summary>${esc(t('home.whatsNew'))}</summary><ul>${notes}</ul></details>` : ''}
      <p class="offline" id="offline" hidden>${esc(t('home.offlineReady'))}</p>
    </section>
    <p class="disclaimer">${esc(t('app.disclaimer'))}</p>`;
}

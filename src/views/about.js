import { t } from '../i18n.js';
import { esc } from '../util.js';
import { site } from '../content.js';
import { release } from '../release.js';
import { ROLES, getRole } from '../role.js';

// The role buttons, used on first launch and in "À propos". Each is a link #/role/<id>.
export function roleButtons(current) {
  return `<div class="roles">${ROLES.map((r) => `<a class="btn role${r === current ? ' primary' : ''}" href="#/role/${r}"${r === current ? ' aria-current="true"' : ''}>${esc(t('role.' + r))}</a>`).join('')}</div>`;
}

// First launch: asked once, before the home screen.
export function rolePage() {
  return `<header class="band band-small"><div class="band-t">
      <p class="band-k">${esc(site.bandLabel || '')}</p><h1>${esc(site.title || 'Aina')}</h1>
      <p class="band-tag">${esc(t('home.tagline'))}</p></div></header>
    <section class="role-ask"><h2>${esc(t('role.question'))}</h2>${roleButtons(null)}
      <p class="note">${esc(t('role.note'))}</p></section>`;
}

export function aboutPage() {
  return `<h1 class="page">${esc(t('about.title'))}</h1>
    <dl class="about">
      <dt>${esc(t('about.edition'))}</dt><dd>${esc(site.name)}${site.hospital ? `<br><small>${esc(site.hospital)}</small>` : ''}</dd>
      <dt>${esc(t('about.version'))}</dt><dd>v${esc(release.version)} · ${esc(release.date)}</dd>
    </dl>
    <h2 class="about-h">${esc(t('role.question'))}</h2>${roleButtons(getRole())}
    <p class="note">${esc(t('role.note'))}</p>
    <p class="change-site"><a href="#/profil">${esc(t('profil.link'))}</a><br><a href="/">${esc(t('home.changeSite'))}</a></p>
    <p class="disclaimer">${esc(t('app.disclaimer'))}</p>`;
}

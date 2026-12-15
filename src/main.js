import './styles.css';
import { t } from './i18n.js';
import { esc } from './util.js';
import { home } from './views/home.js';
import { simulationsList } from './views/simulations.js';
import { algorithmsList, algorithmPage, printPage, fitSheets } from './views/algorithms.js';
import { mountSimulation } from './views/sim-player.js';
import { setupUpdates } from './update.js';
import { load } from './store.js';
import { getRole, setRole } from './role.js';
import { rolePage, aboutPage } from './views/about.js';
import { site } from './content.js';
import { profilePage, mountProfile } from './views/profile.js';
import { medsIndex, mountMeds } from './views/meds.js';
import { enfantPage } from './views/enfant.js';
import { checklistsIndex, checklistPage, mountChecklist } from './views/checklists.js';
import { reveilIndex, vitalPage, mountVital, admissionPage } from './views/reveil.js';
import { preopPage } from './views/preop.js';
import { apprendreIndex, lessonPage, mountLesson, quizPage, mountQuiz } from './views/apprendre.js';
import { ventIndex, ventPatients, mountVent, ventFiches, ventFiche, ventProtocole } from './views/vent.js';

const app = document.getElementById('app');
let cleanup = () => {};

// Routes: #/ · #/profil · #/ventilateur[/libre[/<patient>] | /fiches[/<id>]] · #/simulations · #/sim/<id> · #/algorithmes · #/algo/<id>?kg=18 · #/calculs · #/enfant?p=<kg> · #/checklists[/<id>] · #/reveil[/vital|/admission] · #/preop · #/apprendre[/<lesson>] · #/quiz/<id> · #/apropos · #/role/<id>
function route() {
  cleanup(); cleanup = () => {};
  const [path, query] = (location.hash.slice(1) || '/').split('?');
  const parts = path.split('/').filter(Boolean);
  const params = new URLSearchParams(query || '');
  const back = (href) => `<a class="back" href="${href}">← ${esc(t('nav.back'))}</a>`;
  let html = null;

  if (parts[0] === 'role' && parts[1]) {                  // a role button: save it, then go home
    const fromAbout = !!getRole();
    setRole(parts[1]);
    location.replace(fromAbout ? '#/apropos' : '#/');
    return;
  }
  if (parts.length === 0) html = getRole() ? home() : rolePage();   // first launch: ask the role once
  else if (parts[0] === 'apropos') html = back('#/') + aboutPage();
  else if (parts[0] === 'ventilateur' && parts[1] === 'libre' && parts[2]) {
    app.innerHTML = back('#/ventilateur/libre') + '<div id="vent"></div>';
    cleanup = mountVent(app.querySelector('#vent'), parts[2]);
    window.scrollTo(0, 0);
    return;
  }
  else if (parts[0] === 'ventilateur' && parts[1] === 'fiches' && parts[2]) html = back('#/ventilateur/fiches') + ventFiche(parts[2]);
  else if (parts[0] === 'ventilateur' && parts[1] === 'protocole') html = back('#/ventilateur') + ventProtocole();
  else if (parts[0] === 'ventilateur' && parts[1] === 'fiches') html = back('#/ventilateur') + ventFiches();
  else if (parts[0] === 'ventilateur' && parts[1] === 'libre') html = back('#/ventilateur') + ventPatients();
  else if (parts[0] === 'ventilateur') html = back('#/') + ventIndex();
  else if (parts[0] === 'profil') {
    app.innerHTML = back(site.id === 'general' ? '#/' : '#/apropos') + profilePage();
    cleanup = mountProfile(app);
    window.scrollTo(0, 0);
    return;
  }
  else if (parts[0] === 'calculs') {
    app.innerHTML = back('#/') + medsIndex();
    cleanup = mountMeds(app);
    window.scrollTo(0, 0);
    return;
  }
  else if ((parts[0] === 'apprendre' || parts[0] === 'quiz') && parts[1]) {
    const isQuiz = parts[0] === 'quiz';
    app.innerHTML = back('#/apprendre') + (isQuiz ? quizPage(parts[1]) : lessonPage(parts[1]));
    cleanup = isQuiz ? mountQuiz(app, parts[1]) : mountLesson(app, parts[1]);
    window.scrollTo(0, 0);
    return;
  }
  else if (parts[0] === 'apprendre' || parts[0] === 'quiz') html = back('#/') + apprendreIndex();
  else if (parts[0] === 'preop') html = back('#/') + preopPage();
  else if (parts[0] === 'reveil' && parts[1] === 'vital') {
    app.innerHTML = back('#/reveil') + vitalPage();
    cleanup = mountVital(app);
    window.scrollTo(0, 0);
    return;
  }
  else if (parts[0] === 'reveil' && parts[1] === 'admission') html = back('#/reveil') + admissionPage();
  else if (parts[0] === 'reveil') html = back('#/') + reveilIndex();
  else if (parts[0] === 'checklists' && parts[1]) {
    app.innerHTML = back('#/checklists') + checklistPage(parts[1]);
    cleanup = mountChecklist(app);
    window.scrollTo(0, 0);
    return;
  }
  else if (parts[0] === 'checklists') html = back('#/') + checklistsIndex();
  else if (parts[0] === 'enfant') html = back('#/') + enfantPage(params);
  else if (parts[0] === 'simulations') html = back('#/') + simulationsList();
  else if (parts[0] === 'algorithmes') html = back('#/') + algorithmsList();
  else if (parts[0] === 'imprimer') html = back('#/algorithmes') + printPage();
  else if (parts[0] === 'algo' && parts[1]) html = back('#/algorithmes') + algorithmPage(parts[1], params);
  else if (parts[0] === 'sim' && parts[1]) {
    app.innerHTML = '<div id="sim"></div>';
    cleanup = mountSimulation(app.querySelector('#sim'), parts[1]);
    window.scrollTo(0, 0);
    return;
  } else html = back('#/') + `<p>${esc(t('notFound'))}</p>`;

  app.innerHTML = html;
  if (parts[0] === 'imprimer') fitSheets(app);
  const target = params.get('s') && document.getElementById('p-' + params.get('s'));   // ?s=<id>: open at that part
  if (target) { target.scrollIntoView(); return; }
  if (parts.length === 0 && getRole()) {
    const ready = load('offline', false) === true;
    const el = document.getElementById('offline'); if (el && ready) el.hidden = false;
  }
  window.scrollTo(0, 0);
}

document.title = site.name;
window.addEventListener('hashchange', route);
route();
setupUpdates();

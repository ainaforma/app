// Every UI string lives in src/i18n/<lang>.json. To add Malagasy: copy fr.json to mg.json,
// translate the values, and add it to LANGS below.
import fr from './i18n/fr.json';

const LANGS = { fr };
let lang = 'fr';

export function setLang(code) { if (LANGS[code]) lang = code; }
export function t(key, vars = {}) {
  const s = (LANGS[lang] && LANGS[lang][key]) ?? LANGS.fr[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? `{${k}}`));
}

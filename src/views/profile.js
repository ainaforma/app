// #/profil – the hospital profile form (roadmap F1). A hospital lead fills it in, offline; it produces a
// site.json that passes the same schema as `npm run check`, to copy, download or send by WhatsApp to Joel,
// who adds it as content/sites/<id>/site.json in a pull request.
// The draft is kept on this phone only (key "profil"). Nothing is sent anywhere unless the lead taps a button.
import { t } from '../i18n.js';
import { esc } from '../util.js';
import { site, catalogue } from '../content.js';
import { load, save } from '../store.js';
import { validate } from '../../scripts/validate.mjs';
import schema from '../../content/schema/site.schema.json';

const DEFAULT_THEME = '#0b5d7a';
const isGeneral = site.id === 'general';
// In a hospital's own edition the form starts from its current profile (to update it); in the general
// edition it starts empty (a new hospital).
const base = isGeneral ? null : site;

// ---- draft (flat form values) <-> site.json ----

const slug = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

function fromSite(s) {
  if (!s) return { idEdited: false, drugs: {}, machines: [], ventilators: [] };
  const st = s.staffing || {}, f = s.facilities || {}, o = s.oxygen || {}, p = s.power || {}, e = s.equipment || {};
  const b = s.blood || {}, l = s.lead || {};
  return {
    hospital: s.hospital, place: s.place, code: (s.shortName || s.name || '').replace(/^Aina\s*/, ''),
    id: s.id, idEdited: true, mg: (s.languages || []).includes('mg'),
    anaesthetistOnSite: st.anaesthetistOnSite, nurseAnaesthetists: st.nurseAnaesthetists, recoveryNurses: st.recoveryNurses,
    referral: st.referral, transferHours: st.transferHours, transferMeans: st.transferMeans,
    theatres: f.theatres, recoveryBeds: f.recoveryBeds, icuBeds: f.icuBeds,
    o2Concentrator: o.concentrator, o2Cylinders: o.cylinders, o2Piped: o.piped, o2Note: o.note,
    generator: p.generator, powerNote: p.note,
    spo2: e.spo2, nibp: e.nibp, ecg: e.ecg, etco2: e.etco2, defibrillator: e.defibrillator, suction: e.suction,
    machines: e.anaesthesiaMachines || [], ventilators: e.ventilators || [], equipmentNote: e.note,
    drugs: Object.fromEntries(Object.entries(s.drugs || {}).map(([k, v]) => [k, (v.presentations || []).join(' ; ')])),
    bloodAvailable: b.available, bloodNote: b.note, leadName: l.name, leadRole: l.role, notes: s.notes
  };
}

// Leave out what was not answered: empty strings, null, undefined (but keep false and 0).
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== ''));
const str = (v) => (v == null ? '' : String(v).trim());

export function toSite(d, today = new Date().toISOString().slice(0, 10)) {
  const code = str(d.code), place = str(d.place);
  const name = 'Aina' + (code || place ? ' ' + (code || place) : '');
  const s = {
    schema: 1,
    id: str(d.id),
    name,
    shortName: name,
    title: (base && base.title) || 'Aina',
    bandLabel: [code, place].filter(Boolean).join(' · '),
    hospital: str(d.hospital),
    place,
    theme: (base && base.theme) || DEFAULT_THEME,
    languages: d.mg ? ['fr', 'mg'] : ['fr'],
    staffing: clean({
      anaesthetistOnSite: d.anaesthetistOnSite, nurseAnaesthetists: d.nurseAnaesthetists, recoveryNurses: d.recoveryNurses,
      referral: str(d.referral), transferHours: d.transferHours, transferMeans: str(d.transferMeans)
    }),
    facilities: clean({ theatres: d.theatres, recoveryBeds: d.recoveryBeds, icuBeds: d.icuBeds }),
    oxygen: clean({ concentrator: d.o2Concentrator, cylinders: d.o2Cylinders, piped: d.o2Piped, note: str(d.o2Note) }),
    power: clean({ generator: d.generator, note: str(d.powerNote) }),
    equipment: clean({
      spo2: d.spo2, nibp: d.nibp, ecg: d.ecg, etco2: d.etco2, defibrillator: d.defibrillator, suction: d.suction,
      anaesthesiaMachines: d.machines || [], ventilators: d.ventilators || [], note: str(d.equipmentNote)
    }),
    drugs: Object.fromEntries(Object.entries(d.drugs || {}).map(([k, v]) => {
      const presentations = String(v || '').split(/[;\n]/).map((x) => x.trim()).filter(Boolean);
      return [k, presentations.length ? { presentations } : {}];
    })),
    blood: clean({ available: d.bloodAvailable, note: str(d.bloodNote) }),
    lead: clean({ name: str(d.leadName), role: str(d.leadRole), date: today }),
    notes: str(d.notes) || undefined,
    signoff: (base && base.signoff) || { by: '', date: '', note: '' }
  };
  // "referral" and "transferHours" have always been in staffing; keep the fields the app already reads.
  if (!('referral' in s.staffing)) s.staffing.referral = '';
  if (!('transferHours' in s.staffing)) s.staffing.transferHours = null;
  return clean(s);
}

// ---- the form ----
// Field types: text, int, num, bool (Oui / Non, tap again to clear), multi (catalogue list), area (textarea).
// "need": must be answered before sending. Every label is in i18n (profil.<key>).
const SECTIONS = [
  { id: 'ident', fields: [
    { k: 'hospital', type: 'text', need: true }, { k: 'place', type: 'text', need: true },
    { k: 'code', type: 'text', need: true }, { k: 'id', type: 'text', need: true }, { k: 'mg', type: 'check' }
  ] },
  { id: 'staffing', fields: [
    { k: 'anaesthetistOnSite', type: 'bool', need: true }, { k: 'nurseAnaesthetists', type: 'int' },
    { k: 'recoveryNurses', type: 'int' }, { k: 'referral', type: 'text' }, { k: 'transferHours', type: 'num' },
    { k: 'transferMeans', type: 'text' }
  ] },
  { id: 'facilities', fields: [{ k: 'theatres', type: 'int' }, { k: 'recoveryBeds', type: 'int' }, { k: 'icuBeds', type: 'int' }] },
  { id: 'oxygen', fields: [
    { k: 'o2Concentrator', type: 'bool' }, { k: 'o2Cylinders', type: 'bool' }, { k: 'o2Piped', type: 'bool' },
    { k: 'o2Note', type: 'text' }, { k: 'generator', type: 'bool' }, { k: 'powerNote', type: 'text' }
  ] },
  { id: 'equipment', fields: [
    { k: 'spo2', type: 'bool', need: true }, { k: 'nibp', type: 'bool', need: true }, { k: 'ecg', type: 'bool', need: true },
    { k: 'etco2', type: 'bool', need: true }, { k: 'defibrillator', type: 'bool' }, { k: 'suction', type: 'bool' },
    { k: 'machines', type: 'multi', list: () => catalogue.anaesthesiaMachines },
    { k: 'ventilators', type: 'multi', list: () => catalogue.ventilators },
    { k: 'equipmentNote', type: 'area' }
  ] },
  { id: 'drugs', drugs: true },
  { id: 'blood', fields: [{ k: 'bloodAvailable', type: 'bool' }, { k: 'bloodNote', type: 'text' }] },
  { id: 'lead', fields: [{ k: 'leadName', type: 'text' }, { k: 'leadRole', type: 'text' }, { k: 'notes', type: 'area' }] }
];
const ALL = SECTIONS.flatMap((s) => s.fields || []);
const answered = (v) => v !== undefined && v !== null && v !== '';

function field(f, d) {
  const id = 'pf-' + f.k, v = d[f.k];
  const label = `<label class="pf-l" for="${id}">${esc(t('profil.' + f.k))}${f.need ? ' <i>*</i>' : ''}</label>`;
  const help = t('profil.' + f.k + '.help') !== 'profil.' + f.k + '.help' ? `<small class="pf-h">${esc(t('profil.' + f.k + '.help'))}</small>` : '';
  if (f.type === 'bool') {
    const b = (val, txt) => `<button type="button" class="pf-yn" data-k="${f.k}" data-v="${val}" aria-pressed="${v === val}">${esc(t(txt))}</button>`;
    return `<div class="pf-f pf-bool"><span class="pf-l" id="${id}">${esc(t('profil.' + f.k))}${f.need ? ' <i>*</i>' : ''}</span>
      <span class="pf-ynw" role="group" aria-labelledby="${id}">${b(true, 'profil.yes')}${b(false, 'profil.no')}</span>${help}</div>`;
  }
  if (f.type === 'check') {
    return `<label class="pf-f pf-check"><input type="checkbox" data-k="${f.k}"${v ? ' checked' : ''}> ${esc(t('profil.' + f.k))}</label>`;
  }
  if (f.type === 'multi') {
    const items = f.list().map((x) => `<label class="pf-check"><input type="checkbox" data-k="${f.k}" data-item="${esc(x.id)}"${(v || []).includes(x.id) ? ' checked' : ''}> ${esc(x.name)}</label>`).join('');
    return `<div class="pf-f"><span class="pf-l">${esc(t('profil.' + f.k))}</span>${items || `<small class="pf-h">—</small>`}${help}</div>`;
  }
  if (f.type === 'area') return `<div class="pf-f">${label}<textarea id="${id}" data-k="${f.k}" rows="3">${esc(v || '')}</textarea>${help}</div>`;
  const num = f.type === 'int' || f.type === 'num';
  const attrs = num ? ` inputmode="${f.type === 'int' ? 'numeric' : 'decimal'}" class="pf-num"` : '';
  const pre = f.k === 'id' ? `<span class="pf-pre">ainaforma.org/</span>` : '';
  return `<div class="pf-f">${label}<span class="pf-in">${pre}<input id="${id}" data-k="${f.k}" data-type="${f.type}" value="${esc(v ?? '')}" autocomplete="off"${attrs}></span>${help}</div>`;
}

function drugsSection(d) {
  return catalogue.drugGroups.map((g) => `<h3 class="pf-g">${esc(g.label)}</h3>` + g.drugs.map((x) => {
    const on = x.id in (d.drugs || {});
    return `<div class="pf-drug"><label class="pf-check"><input type="checkbox" data-drug="${esc(x.id)}"${on ? ' checked' : ''}> ${esc(x.name)}</label>
      <input class="pf-pres" data-pres="${esc(x.id)}" value="${esc((d.drugs || {})[x.id] || '')}" placeholder="${esc(t('profil.presentations'))}"${on ? '' : ' hidden'} autocomplete="off"></div>`;
  }).join('')).join('');
}

function missing(d) {
  return ALL.filter((f) => f.need && !answered(d[f.k])).map((f) => t('profil.' + f.k));
}

export function profilePage() {
  const d = load('profil', null) || fromSite(base);
  const secs = SECTIONS.map((s) => `<fieldset class="pf-sec"><legend>${esc(t('profil.sec.' + s.id))}</legend>
      ${t('profil.sec.' + s.id + '.help') !== 'profil.sec.' + s.id + '.help' ? `<p class="pf-h">${esc(t('profil.sec.' + s.id + '.help'))}</p>` : ''}
      ${s.drugs ? drugsSection(d) : s.fields.map((f) => field(f, d)).join('')}</fieldset>`).join('');
  return `<h1 class="page">${esc(t('profil.title'))}</h1>
    <p class="pf-intro">${esc(t(isGeneral ? 'profil.introNew' : 'profil.introUpdate', { hospital: site.hospital || site.name }))}</p>
    <p class="pf-warn">${esc(t('profil.public'))}</p>
    <form id="pf" class="pf" autocomplete="off" onsubmit="return false">${secs}</form>
    <section class="pf-out" id="pf-out"></section>`;
}

// Wires the form once the page is in the DOM. Returns a cleanup function.
export function mountProfile(root) {
  let d = load('profil', null) || fromSite(base);
  const form = root.querySelector('#pf'), out = root.querySelector('#pf-out');

  const render = () => {
    const s = toSite(d);
    const json = JSON.stringify(s, null, 2);
    const need = missing(d);
    const errs = need.length ? [] : validate(schema, s);   // technical errors only once the questions are answered
    const ready = !need.length && !errs.length;
    const file = `site-${s.id || 'hopital'}.json`;
    const wa = 'https://wa.me/?text=' + encodeURIComponent(t('profil.waIntro', { hospital: s.hospital || '?' }) + '\n\n' + json);
    out.innerHTML = `<h2>${esc(t('profil.result'))}</h2>
      ${ready ? `<p class="pf-ok">✓ ${esc(t('profil.ready'))}</p>`
        : `<div class="pf-todo"><b>${esc(t('profil.todo'))}</b><ul>${need.map((m) => `<li>${esc(m)}</li>`).join('')}${errs.map((m) => `<li><code>${esc(m)}</code></li>`).join('')}</ul></div>`}
      <div class="btns">
        <a class="btn primary" href="${esc(wa)}" target="_blank" rel="noopener">${esc(t('profil.whatsapp'))}</a>
        <button type="button" class="btn" data-act="copy">${esc(t('profil.copy'))}</button>
        <button type="button" class="btn" data-act="download" data-file="${esc(file)}">${esc(t('profil.download'))}</button>
      </div>
      <p class="pf-h" id="pf-msg" role="status"></p>
      <details class="pf-json"><summary>${esc(t('profil.showJson'))}</summary><textarea readonly rows="14" id="pf-text">${esc(json)}</textarea></details>
      <p class="pf-h">${esc(t('profil.sendTo'))}</p>
      <button type="button" class="btn pf-reset" data-act="reset">${esc(t('profil.reset'))}</button>`;
    out.dataset.json = json;
  };

  const set = (k, v) => {
    d[k] = v;
    if (k === 'place' && !d.idEdited) {
      d.id = slug(v);
      const idInput = form.querySelector('[data-k="id"]'); if (idInput) idInput.value = d.id;
    }
    if (k === 'id') d.idEdited = true;
    save('profil', d);
    render();
  };

  const onInput = (ev) => {
    const el = ev.target;
    if (el.dataset.drug) {
      const pres = form.querySelector(`[data-pres="${el.dataset.drug}"]`);
      const drugs = { ...d.drugs };
      if (el.checked) { drugs[el.dataset.drug] = pres.value; pres.hidden = false; } else { delete drugs[el.dataset.drug]; pres.hidden = true; }
      return set('drugs', drugs);
    }
    if (el.dataset.pres) return set('drugs', { ...d.drugs, [el.dataset.pres]: el.value });
    const k = el.dataset.k; if (!k) return;
    if (el.dataset.item) {
      const list = new Set(d[k] || []); el.checked ? list.add(el.dataset.item) : list.delete(el.dataset.item);
      return set(k, [...list]);
    }
    if (el.type === 'checkbox') return set(k, el.checked);
    if (k === 'id') { const v = slug(el.value); if (ev.type === 'change') el.value = v; return set(k, v); }
    if (el.dataset.type === 'int' || el.dataset.type === 'num') {
      const raw = el.value.replace(',', '.').trim();
      const n = raw === '' ? null : Number(raw);
      const ok = n === null || (Number.isFinite(n) && n >= 0 && (el.dataset.type === 'num' || Number.isInteger(n)));
      el.classList.toggle('pf-bad', !ok);
      return set(k, ok ? n : d[k]);
    }
    set(k, el.value);
  };

  const onClick = (ev) => {
    const yn = ev.target.closest('.pf-yn');
    if (yn) {
      const k = yn.dataset.k, v = yn.dataset.v === 'true';
      const nv = d[k] === v ? null : v;           // tap the chosen answer again to clear it
      for (const b of form.querySelectorAll(`.pf-yn[data-k="${k}"]`)) b.setAttribute('aria-pressed', String(nv === (b.dataset.v === 'true')));
      return set(k, nv);
    }
  };

  const msg = (m) => { const el = out.querySelector('#pf-msg'); if (el) el.textContent = m; };
  const onOut = async (ev) => {
    const b = ev.target.closest('[data-act]'); if (!b) return;
    const json = out.dataset.json;
    if (b.dataset.act === 'copy') {
      try { await navigator.clipboard.writeText(json); msg(t('profil.copied')); }
      catch {
        const ta = out.querySelector('#pf-text'); out.querySelector('.pf-json').open = true;
        ta.select(); try { document.execCommand('copy'); msg(t('profil.copied')); } catch { msg(t('profil.copyManual')); }
      }
    } else if (b.dataset.act === 'download') {
      const url = URL.createObjectURL(new Blob([json + '\n'], { type: 'application/json' }));
      const a = Object.assign(document.createElement('a'), { href: url, download: b.dataset.file });
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    } else if (b.dataset.act === 'reset') {
      if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = t('profil.resetConfirm'); return; }
      save('profil', null);
      location.reload();
    }
  };

  form.addEventListener('input', onInput);
  form.addEventListener('change', onInput);
  form.addEventListener('click', onClick);
  out.addEventListener('click', onOut);
  render();
  return () => {
    form.removeEventListener('input', onInput); form.removeEventListener('change', onInput);
    form.removeEventListener('click', onClick); out.removeEventListener('click', onOut);
  };
}

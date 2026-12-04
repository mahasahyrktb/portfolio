import { PortfolioService } from './services/portfolio-service.js?v=17';
import { JsonProvider } from './providers/json-provider.js?v=17';
import { icon } from './components/icons.js?v=17';

const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'fr';
const T = {
  fr: { title: 'CV', born: 'Naissance', bornIn: 'à ', family: 'Situation familiale', address: 'Adresse', cin: 'CIN', years: 'ans', locale: 'fr-FR' },
  en: { title: 'Resume', born: 'Born', bornIn: 'in ', family: 'Marital status', address: 'Address', cin: 'National ID (CIN)', years: 'years old', locale: 'en-GB',
        headings: { info: 'Personal details', langs: 'Languages', edu: 'Education', interests: 'Interests', profile: 'Profile', xp: 'Work experience', skills: 'Skills' },
        attest: 'I hereby certify that the information provided above is true, accurate and a faithful reflection of reality.' }
}[lang];
document.documentElement.lang = lang;
if (T.headings) { document.querySelectorAll('[data-h]').forEach(h => { h.textContent = T.headings[h.dataset.h]; }); document.querySelector('.attest').textContent = T.attest; }

const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (cls) n.className = cls; return n; };
const row = (ic, label, ...values) => {
  const li = el('li'), body = el('div');
  if (label) body.append(el('span', label, 'lbl'));
  values.filter(Boolean).forEach(v => body.append(el('span', v, 'val')));
  li.append(icon(ic), body);
  return li;
};

const data = await new PortfolioService(new JsonProvider(lang === 'en' ? 'en' : '')).load();
document.title = `${T.title} — ${data.profile.name}`;
const p = data.profile, info = p.personal || {};

$('first-name').textContent = p.firstName;
$('last-name').textContent = p.lastName;
$('role').textContent = p.role;
$('bio').textContent = p.bio;
$('head-contact').append(row('phone', null, p.phone), row('mail', null, p.email, p.email2), row('pin', null, p.location));

const rows = [];
if (info.birthDate) {
  const d = new Date(info.birthDate + 'T00:00:00'), now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  if (now < new Date(now.getFullYear(), d.getMonth(), d.getDate())) age--;
  rows.push(row('calendar', T.born, d.toLocaleDateString(T.locale, { day: 'numeric', month: 'long', year: 'numeric' }) + ` (${age} ${T.years})`, info.birthPlace ? T.bornIn + info.birthPlace : null));
}
if (info.family) rows.push(row('family', T.family, info.family));
if (info.address) rows.push(row('home', T.address, info.address));
if (info.cin) rows.push(row('id', T.cin, info.cin.replace(/(\d{3})(?=\d)/g, '$1 ')));
$('info').append(...rows);

$('langs').append(...data.certifications.map(l => {
  const li = el('li'), b = el('div');
  b.append(el('span', l.title, 'val'), el('span', l.description, 'lbl2'));
  li.append(el('span', l.code, 'code'), b);
  return li;
}));
$('edu').append(...data.education.map(e => {
  const li = el('li');
  li.append(el('span', e.period, 'yr'), el('strong', e.title), el('span', e.company, 'lbl2'));
  return li;
}));
$('interests').append(...p.interests.map(i => row(i.icon, null, i.title)));
const jobs = data.experiences.map(x => {
  const a = el('article', undefined, 'job'), h = el('div', undefined, 'job-head');
  h.append(el('h3', x.title), el('span', x.period, 'yr'));
  a.append(h, el('p', x.company, 'company'));
  if (x.description) a.append(el('p', x.description, 'desc'));
  if (x.highlights?.length) { const ul = el('ul'); x.highlights.forEach(t => ul.append(el('li', t))); a.append(ul); }
  return a;
});
$('xp').append(jobs[0]);
$('xp-more').append(...jobs.slice(1));
$('skills').append(...data.skills.groups.map(g => {
  const d = el('div', undefined, 'sg');
  d.append(el('h3', g.title), el('p', g.items.map(i => i.name || i).join(' · ')));
  return d;
}));
document.documentElement.dataset.ready = '1';

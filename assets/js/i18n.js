const STRINGS = {
  fr: {
    skip: 'Aller au contenu', navLabel: 'Navigation principale',
    'nav.about': 'À propos', 'nav.skills': 'Compétences', 'nav.experience': 'Expériences', 'nav.education': 'Diplômes', 'nav.contact': 'Contact',
    heroLabel: 'Présentation', portraitAlt: 'Illustration d’un personnage travaillant sur un ordinateur',
    eyebrow: 'Bonjour, moi c’est', more: 'Plus d’infos',
    'about.h': 'À propos de moi', download: 'Télécharger mon CV',
    'skills.h': 'Compétences', 'xp.h': 'Expériences professionnelles', 'edu.h': 'Diplômes',
    'langs.h': 'Langues', 'interests.h': 'Centres d’intérêt', personalLabel: 'Langues et centres d’intérêt',
    'contact.h': 'Contact', 'contact.p': 'Un projet, une opportunité ou simplement envie d’échanger ?',
    attest: 'J’atteste sur l’honneur de la sincérité et de l’exactitude des informations déclarées ci-dessus, lesquelles reflètent fidèlement la réalité.',
    top: 'Retour en haut ↑',
    themeTitle: 'Changer le thème', toDark: 'Activer le mode sombre', toLight: 'Activer le mode clair',
    langLabel: 'Langue du site',
    bornOn: 'Né le', birthPlace: 'Lieu de naissance', family: 'Situation familiale', address: 'Adresse', cin: 'CIN', years: 'ans',
    email: 'E-mail', phone: 'Téléphone',
    error: 'Les informations détaillées ne sont pas disponibles. Lancez le site avec un serveur HTTP local.',
    description: 'Portfolio de Tsilavo Mahasahy RAKOTOBE — administrateur réseau et système à Antananarivo.',
    locale: 'fr-FR'
  },
  en: {
    skip: 'Skip to content', navLabel: 'Main navigation',
    'nav.about': 'About', 'nav.skills': 'Skills', 'nav.experience': 'Experience', 'nav.education': 'Education', 'nav.contact': 'Contact',
    heroLabel: 'Introduction', portraitAlt: 'Illustration of a character working on a computer',
    eyebrow: 'Hi, I’m', more: 'More info',
    'about.h': 'About me', download: 'Download my resume',
    'skills.h': 'Skills', 'xp.h': 'Work experience', 'edu.h': 'Education',
    'langs.h': 'Languages', 'interests.h': 'Interests', personalLabel: 'Languages and interests',
    'contact.h': 'Contact', 'contact.p': 'A project, an opportunity, or just want to talk?',
    attest: 'I hereby certify that the information provided above is true, accurate and a faithful reflection of reality.',
    top: 'Back to top ↑',
    themeTitle: 'Toggle theme', toDark: 'Switch to dark mode', toLight: 'Switch to light mode',
    langLabel: 'Site language',
    bornOn: 'Born on', birthPlace: 'Place of birth', family: 'Marital status', address: 'Address', cin: 'National ID (CIN)', years: 'years old',
    email: 'Email', phone: 'Phone',
    error: 'Detailed information is not available. Serve the site over a local HTTP server.',
    description: 'Portfolio of Tsilavo Mahasahy RAKOTOBE — network and systems administrator in Antananarivo.',
    locale: 'en-GB'
  }
};

const KEY = 'portfolio-lang';
let current = 'fr';
try { const saved = localStorage.getItem(KEY); if (saved === 'en' || saved === 'fr') current = saved; } catch {}

export const getLang = () => current;
export const t = key => STRINGS[current][key] ?? STRINGS.fr[key] ?? key;

// data-i18n="key" sets textContent; data-i18n-attr="attr:key;attr2:key2" sets attributes
export function applyStatic() {
  document.documentElement.lang = current;
  document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll('[data-i18n-attr]').forEach(n => n.dataset.i18nAttr.split(';').forEach(pair => { const [attr, key] = pair.split(':'); n.setAttribute(attr, t(key)); }));
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('description'));
  document.querySelectorAll('.lang-switch [data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === current)));
}

export function setLang(lang) {
  if (lang === current || !STRINGS[lang]) return;
  current = lang;
  try { localStorage.setItem(KEY, lang); } catch {}
  applyStatic();
  document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
}

export function initLangSwitch() {
  document.querySelectorAll('.lang-switch [data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  applyStatic();
}

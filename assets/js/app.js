import { PortfolioService } from './services/portfolio-service.js?v=17';
import { JsonProvider } from './providers/json-provider.js?v=17';
import { renderProfile, renderSkills, renderEntries, renderExperiences, renderIconList, renderContact } from './components/render.js?v=17';
import { initTheme } from './theme.js?v=17';
import { initNav } from './nav.js?v=17';
import { initLangSwitch, getLang, t } from './i18n.js?v=17';

initLangSwitch(); initTheme(); initNav();

async function render() {
  const lang = getLang();
  try {
    const data = await new PortfolioService(new JsonProvider(lang === 'en' ? 'en' : '')).load();
    if (lang !== getLang()) return; // a newer switch is in progress
    renderProfile(data.profile); renderSkills(data.skills); renderExperiences(data.experiences);
    renderEntries('education-list', data.education); renderIconList('certification-list', data.certifications);
    renderIconList('interest-list', data.profile.interests || []); renderContact(data.profile);
    document.getElementById('status').hidden = true;
  } catch (error) {
    const status = document.getElementById('status'); status.hidden = false; status.textContent = t('error'); console.error(error);
  }
}
document.addEventListener('langchange', render);
await render();

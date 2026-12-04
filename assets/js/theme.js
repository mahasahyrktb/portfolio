import { t } from './i18n.js?v=17';
export function initTheme() {
  const button=document.getElementById('theme');
  const media=matchMedia('(prefers-color-scheme: dark)');
  let saved=null; try { saved=localStorage.getItem('portfolio-theme'); } catch {}
  const set=theme=>{ document.documentElement.dataset.theme=theme; button.setAttribute('aria-label',theme==='dark'?t('toLight'):t('toDark')); button.setAttribute('aria-pressed',String(theme==='dark')); const path=button.querySelector('path'); path.setAttribute('d',theme==='dark'?'M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z':'M20.8 14.3A9 9 0 0 1 9.7 3.2 9 9 0 1 0 20.8 14.3Z'); };
  set(saved==='dark'||saved==='light'?saved:media.matches?'dark':'light');
  button.addEventListener('click',()=>{saved=document.documentElement.dataset.theme==='dark'?'light':'dark';set(saved);try{localStorage.setItem('portfolio-theme',saved)}catch{}});
  document.addEventListener('langchange',()=>set(document.documentElement.dataset.theme));
  media.addEventListener('change',e=>{if(!saved)set(e.matches?'dark':'light')});
}

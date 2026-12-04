import { icon } from './icons.js?v=17';
import { t } from '../i18n.js?v=17';
const el = (tag, text, cls) => { const node = document.createElement(tag); if (text !== undefined) node.textContent = text; if (cls) node.className = cls; return node; };
const byId = id => document.getElementById(id);
export function tags(values) { const wrap=el('div',undefined,'tags'); for(const value of values || []) wrap.append(el('span',value,'tag')); return wrap; }
export function renderProfile(profile) {
  byId('first-name').textContent=profile.firstName; byId('last-name').textContent=profile.lastName;
  byId('role').textContent=profile.role; byId('location').textContent=profile.location; byId('bio').textContent=profile.bio;
  document.querySelector('.brand').textContent=profile.name.toUpperCase(); document.title=profile.name+' — '+profile.role;
  document.querySelector('footer span').replaceChildren(document.createTextNode(`© ${new Date().getFullYear()} ${profile.name}`));
  const info=profile.personal||{}, rows=[];
  if(info.birthDate){ const d=new Date(info.birthDate+'T00:00:00'), now=new Date(); let age=now.getFullYear()-d.getFullYear(); if(now<new Date(now.getFullYear(),d.getMonth(),d.getDate())) age--;
    rows.push([t('bornOn'),d.toLocaleDateString(t('locale'),{day:'numeric',month:'long',year:'numeric'})+` (${age} ${t('years')})`]); }
  if(info.birthPlace) rows.push([t('birthPlace'),info.birthPlace]);
  if(info.family) rows.push([t('family'),info.family]);
  if(info.address) rows.push([t('address'),info.address]);
  if(info.cin) rows.push([t('cin'),info.cin.replace(/(\d{3})(?=\d)/g,'$1 ')]);
  const dl=byId('personal'); dl.replaceChildren(...rows.flatMap(([k,v])=>[el('dt',k),el('dd',v)])); dl.closest('details').hidden=!rows.length;
}
export function renderSkills(data) { byId('skill-groups').replaceChildren(...data.groups.map(g=>{ const box=el('div',undefined,'skill-group'); const list=el('div',undefined,'tags'); for(const it of g.items){ const t=el('span',it.name,'tag'); if(it.detail){ t.dataset.tip=it.detail; t.tabIndex=0; t.setAttribute('aria-label',it.name+' : '+it.detail); } list.append(t); } box.append(el('h3',g.title),list); return box; })); }
export function renderEntries(id, data) { const items=data.map(item=>{ const article=el('article',undefined,'entry'); const body=el('div'); body.append(el('h3',item.title)); if(item.company) body.append(el('div',item.company,'company')); if(item.description) body.append(el('p',item.description)); if(item.tags) body.append(tags(item.tags)); article.append(el('div',item.period,'period'),body); return article; }); byId(id).replaceChildren(...items); }
export function renderExperiences(data) { byId('experiences').replaceChildren(...data.map(item=>{ const article=el('article',undefined,'xp'); const body=el('div','','xp-body'); body.append(el('h3',[item.title,item.company].filter(Boolean).join(' · '))); if(item.description) body.append(el('p',item.description,'xp-summary')); if(item.highlights?.length){ const list=el('ul',undefined,'xp-highlights'); for(const point of item.highlights) list.append(el('li',point)); body.append(list); } if(item.tags?.length){ const stack=el('div',undefined,'xp-stack'); for(const tag of item.tags) stack.append(el('span',tag)); body.append(stack); } article.append(el('div',item.period,'xp-period'),body); return article; })); }
export function renderProjects(data) { byId('project-list').replaceChildren(...data.map((item,i)=>{const article=el('article',undefined,'project');article.append(el('span',String(i+1).padStart(2,'0')+' / PROJET','number'),el('h3',item.title),el('p',item.description),tags(item.tags));return article;})); }
export function renderIconList(id, items) { byId(id).replaceChildren(...items.map(item=>{ const li=el('li'); const body=el('div'); for(const link of item.links||[{title:item.title,href:item.href}]){ const label=link.href?el('a',link.title):el('strong',link.title); if(link.href) label.href=link.href; body.append(label); } if(item.description) body.append(el('span',item.description,'icon-desc')); li.append(item.code?el('span',item.code,'icon code'):icon(item.icon),body); return li; })); }
export function renderContact(p) { renderIconList('contact-list',[
  p.email&&{icon:'mail',description:t('email'),links:[p.email,p.email2].filter(Boolean).map(m=>({title:m,href:'mailto:'+m}))},
  p.phone&&{icon:'phone',title:p.phone,href:'tel:'+p.phone.replace(/\s/g,''),description:t('phone')},].filter(Boolean)); }

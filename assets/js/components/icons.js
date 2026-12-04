const PATHS={
  mail:'M4 6h16v12H4z M4 7l8 6 8-6',
  phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  pin:'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  family:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M3 20a6 6 0 0 1 12 0 M17 11a2.5 2.5 0 1 0 0-5 M16.5 14.2A5 5 0 0 1 21 19.5',
  book:'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z M4 20.5A2.5 2.5 0 0 0 6.5 21H20v-3',
  chess:'M7 21h11 M8.5 21l1-4c-2-1-3-2.6-2-4.5L12 8l-1-4 3.5 2.2C17.5 8 19 11 19 15v6 M12.5 10.5h.01',
  basketball:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M3 12h18 M12 3v18 M5.6 5.6c3.2 3.2 3.2 9.6 0 12.8 M18.4 5.6c-3.2 3.2-3.2 9.6 0 12.8',
  calendar:'M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5',
  id:'M3 5h18v14H3z M8.5 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z M5.5 16a3 3 0 0 1 6 0 M14 9h4 M14 12.5h4 M14 16h2.5',
  home:'M4 10.5 12 4l8 6.5V20H4Z M10 20v-5h4v5',
  run:'M15 6a1.75 1.75 0 1 0 0-3.5A1.75 1.75 0 0 0 15 6Z M5 21l4-5.5 3 2.5v-5l-3-3.5 4-2 3 4h3 M9 9l-3 3'
};
export function icon(name){
  const ns='http://www.w3.org/2000/svg', svg=document.createElementNS(ns,'svg');
  for(const [k,v] of Object.entries({viewBox:'0 0 24 24',width:'18',height:'18',fill:'none',stroke:'currentColor','stroke-width':'1.6','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',class:'icon'})) svg.setAttribute(k,v);
  const path=document.createElementNS(ns,'path'); path.setAttribute('d',PATHS[name]||''); svg.append(path); return svg;
}

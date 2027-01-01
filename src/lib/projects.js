import {CURATED,EXTRA} from '../data/projects.js';
const url=r=>r?'https://github.com/'+r:'';
const role=p=>p.by?`Repository by ${p.by}`:'';
export let P=[...CURATED,...EXTRA].map(p=>({...p,u:url(p.repo),h:p.demo||''}));
export async function load(){try{const r=await fetch('https://api.github.com/users/jigyasarathi/repos?per_page=100');if(!r.ok)return;const all_=await r.json();
P=P.map(o=>{const p={...o};const g=all_.find(x=>x.full_name===p.repo);if(!g)return p;p.u=g.html_url;if(/^https?:\/\//.test(g.homepage))p.h=g.homepage;
if(!p.t.length){p.t=g.language?[g.language]:[];p.d=g.description||'No description on GitHub yet.'}return p})}catch(e){}}

import {P} from './projects.js';
import {esc} from './html.js';
import {KB} from '../data/knowledge.js';
import {SKILLS} from '../data/skills.js';
import {wittyReply} from './banter.js';
const SK=Object.fromEntries(SKILLS.map(c=>[c.title,c.items.map(i=>i.name)]));
const role=p=>p.by?`Repository by ${p.by}`:'';
const title=n=>esc(n.replace(/[-_]+/g,' ').replace(/([a-z])(?=[A-Z][a-z])/g,'$1 '));
const tags=p=>'<div class="tags">'+p.t.map(t=>`<span>${esc(t)}</span>`).join('')+'</div>';
const links=p=>`<a href="${esc(p.u)}" target="_blank" rel="noopener">${p.by?'Original repository':'GitHub repository'}</a>`+(p.h?`<a href="${esc(p.h)}" target="_blank" rel="noopener">${p.dl||'Live demo'}</a>`:'');
const card=(p,i,cls)=>`<article class="c ${cls}" data-lang="${esc(p.t[0])}" style="animation-delay:${i*60}ms"><h3>${title(p.n)}</h3><p class="who_">${esc(role(p))}</p><p>${esc(p.d)||'No description on GitHub yet.'}</p>${tags(p)}<p class="cl">${links(p)}</p></article>`;
const grid=l=>'<div class="pg">'+l.map((p,i)=>card(p,i,l.length<2?'one':'v'+i%7)).join('')+'</div>';
const stop='about tell your what show project projects using open student the and app'.split(' ');
const find=q=>{const w=q.toLowerCase().split(/\W+/).filter(x=>x.length>3&&!stop.includes(x));return P.filter(p=>(p.n+' '+(p.k||'')).replace(/([a-z])([A-Z])/g,'$1 $2').toLowerCase().split(/[\W_]+/).some(x=>!stop.includes(x)&&w.some(y=>x.startsWith(y))))};
const cards=()=>grid(P);
const chipsOf=l=>'<div class="tags">'+l.map(t=>`<span>${esc(t)}</span>`).join('')+'</div>';
const skills=()=>'<div class="sg">'+Object.entries(SK).map(([c,l])=>'<div><h3>'+c+'</h3>'+chipsOf(l)+'</div>').join('')+'</div>';
let ctx={list:[],topic:''};
const say=t=>`<div class="bot">${t}</div>`,sug=l=>'<div class="sug">'+l.map(q=>`<button type="button" data-q="${q}">${q}</button>`).join('')+'</div>';
const name=p=>title(p.n);
function projectReply(list,lead){ctx={list,topic:'projects'};
return say(lead)+grid(list)+sug(list.length===1?['What does it use?','Does it have a live demo?','Show all projects']:['Tell me about the first one','Which of those use Python?'])}
function followUp(q){
const l=ctx.list,t=q.toLowerCase();
if(/contact|e-?mail|linkedin|hire|resume/.test(t))return;
const ord=['first','second','third','fourth','fifth','sixth','seventh'].findIndex(w=>t.includes(w));
const last=/last one/.test(t),refers=/\b(it|its|that|this|them|those|these|one|ones)\b|tell me more|more details|the (code|repo|demo|link)|^and\b|what about/.test(t);
if(!l.length)return refers&&ctx.topic?say('That is everything I have on '+ctx.topic+'. Ask me about projects or skills next.'):undefined;
if(ord>=0&&l[ord])return projectReply([l[ord]],'Here is '+name(l[ord])+'.');
if(last)return projectReply([l[l.length-1]],'Here is '+name(l[l.length-1])+'.');
if(!refers||find(q).length)return;
const tag=[...new Set(P.flatMap(p=>p.t))].find(x=>t.split(/[^a-z0-9+#]+/).includes(x.toLowerCase()));
if(tag){const m=l.filter(p=>p.t.includes(tag));return m.length?projectReply(m,'These use '+esc(tag)+'.'):say('None of those list '+esc(tag)+' on GitHub.')}
const wantsTech=/use|tech|stack|language|built/.test(t),wantsDemo=/demo|live|deploy/.test(t),wantsLink=/link|github|repo|code/.test(t);
if(l.length>1){if(wantsDemo){const m=l.filter(p=>p.h);return m.length?projectReply(m,'These have a live demo.'):say('None of those list a live demo.')}
return say('Which one do you mean?')+sug(l.slice(0,4).map(p=>'Tell me about '+name(p)))}
const p=l[0],more=sug(['Where is the code?','Does it have a live demo?','Show all projects']);
if(wantsDemo)return say(p.h?`Yes: <a href="${esc(p.h)}" target="_blank" rel="noopener">open the ${name(p)} demo</a>.`:`${name(p)} has no live demo listed on GitHub.`)+more;
if(wantsTech)return say(p.t.length?`${name(p)} uses ${p.t.map(esc).join(', ')}.`:`The technology stack for ${name(p)} is not public yet.`)+more;
if(wantsLink)return say(!p.u?'There is no public repository yet.':`<a href="${esc(p.u)}" target="_blank" rel="noopener">${name(p)} on GitHub</a>`)+more;
return say(esc(p.d))+grid([p])+more}
let last=null;
const KB_KEY={intro:'introduce',internship:'internship',csi:'csi',education:'education',resume:'resume',contact:'contact'};
const PROJ_KEY={oracle:/oracle/i,sentinel:/sentinel/i,civic:/civic/i,churn:/churn/i,yolo:/vehicle|yolo/i};
function setRedirectContext(target){
  last=null;ctx={list:[],topic:''};
  if(KB_KEY[target]){last=KB.find(x=>x[0].test(KB_KEY[target]))||null;return}
  if(PROJ_KEY[target]){const m=P.filter(p=>PROJ_KEY[target].test(p.n));if(m.length)ctx={list:m,topic:'projects'}}
}
export function reply(q){
const t=q.toLowerCase().replace(/’/g,"'").trim();
const more=/^(and |ok(ay)? |so )?(tell me more|more( details?)?|elaborate|explain( more| further)?|go on|continue|how so|what else)\b|more about (it|that|this)/.test(t);
if(more&&last){ctx={list:[],topic:''};return say(last[2]||'')+(last[2]?'':skills())}
const named=P.some(p=>t.includes(p.n.toLowerCase())&&p.n!=='Oracle')||/open civic|mini c\b/.test(t);
const pointing=ctx.list.length&&/\b(it|its|that|those|these|them|one|ones|first|second|third|last)\b|demo|repo|\blink|the code/.test(t);
if(!named&&!pointing){const k=KB.find(x=>x[0].test(t));
if(k){last=k;ctx={list:[],topic:''};return say(k[1])+(k[2]?sug(['Tell me more']):skills())}
if(/project|built|portfolio/.test(t)){last=null;ctx={list:P,topic:'projects'};return say('Here are Jigyasa’s projects.')+cards()+sug(['Tell me about the first one','Which of those use Python?'])}}
if(/^(hi|hello|hey)\b/.test(t))return say('Hi! Ask me about Jigyasa’s projects, skills or experience—or throw me an unexpected question.');
const f=followUp(q);if(f){last=null;return f}
const m=find(q);if(m.length){last=null;return projectReply(m,m.length>1?'Here are the matching projects.':'Here is '+name(m[0])+'.')}
const w=wittyReply(q);setRedirectContext(w.target);return say(w.text)+sug(w.chips)}

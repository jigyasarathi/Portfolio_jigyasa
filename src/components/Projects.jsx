import {useEffect,useState} from 'react';
import PixelCard from './reactbits/PixelCard.jsx';
import Section from './Section.jsx';
import {P,load} from '../lib/projects.js';
import {CURATED} from '../data/projects.js';
import {store} from '../lib/html.js';
const HEART='M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 12 5a5.5 5.5 0 0 0-10 3.5c0 2.3 1.5 4 3 5.5l7 7Z';
export const ready=load();
const text=p=>[p.n,p.by&&'Repository by '+p.by,p.d,...p.t,...p.flow,...p.notes].join(' ').toLowerCase();

function Like({p,i}){
  const [on,setOn]=useState(()=>store(p.n)==='1');
  return <button className="like" aria-label={'Favourite '+p.n} aria-pressed={on} onClick={()=>{setOn(!on);store(p.n,on?'0':'1')}}>
    <svg viewBox="0 0 24 24"><clipPath id={'h'+i}><path d={HEART}/></clipPath><g clipPath={`url(#h${i})`}><rect width="24" height="24"/></g><path d={HEART}/></svg></button>;
}
function Card({p,i}){
  return <PixelCard className="pcard" colors={["#f8fafc","#f1f5f9","#cbd5e1"]} glowColor="#cbd5e1" shape="square" origin="center" gap={5} pixelSize={2} speed={35} revealDuration={600} spotlight={0.5} glow={0.5} opacity={0.35} fade={0.7} trigger="hover" radius={24} clickPulse intro theme="dark" noFocus>
    <article className="pbody">
      <h3>{p.n}</h3>
      {p.by&&<p className="who_">Repository by {p.by}</p>}
      <p>{p.d}</p>
      <div className="tags">{p.t.map(t=><span key={t}>{t}</span>)}</div>
      {p.flow.length>0&&<details><summary>Architecture{p.notes.length>0&&' and technical notes'}</summary>
        <ol>{p.flow.map(x=><li key={x}>{x}</li>)}</ol>
        {p.notes.length>0&&<ul>{p.notes.map(x=><li key={x}>{x}</li>)}</ul>}</details>}
      <p className="plinks"><a href={p.u} target="_blank" rel="noopener">{p.by?'Original repository':'GitHub repository'}</a>{p.h&&<a href={p.h} target="_blank" rel="noopener">{p.dl||'Live demo'}</a>}<Like p={p} i={i}/></p>
    </article></PixelCard>;
}
export default function Projects(){
  const [list,setList]=useState(P),[q,setQ]=useState(''),[more,setMore]=useState(false);
  useEffect(()=>{ready.then(()=>setList(P))},[]);
  const k=CURATED.length,v=q.toLowerCase(),match=p=>text(p).includes(v);
  const cards=(a,from)=>a.map((p,j)=>match(p)&&<Card key={p.n} p={p} i={from+j}/>);
  const showAll=more||!!v;
  const flip=e=>{const b=e.currentTarget;setMore(!more);if(more){setQ('');setTimeout(()=>b.scrollIntoView({block:'center'}),480)}};
  return <Section id="work"><h2>Projects</h2>
    <p><a href="https://github.com/jigyasarathi" target="_blank" rel="noopener">All repositories on GitHub</a></p>
    <div className="tools"><input id="find" type="search" placeholder="Search projects" aria-label="Search projects" value={q} onChange={e=>setQ(e.target.value)}/></div>
    <div id="list"><div className="pgrid">{cards(list.slice(0,k),0)}</div>
      <div id="extra" className={showAll?'show':''}><div><div className="pgrid more">{cards(list.slice(k),k)}</div></div></div>
      <p id="none" hidden={list.some(match)}>No project matches that search.</p>
      <button type="button" id="more" aria-expanded={showAll} aria-controls="extra" onClick={flip}><span>{showAll?'Show Less':'More Projects'}</span><i aria-hidden="true"/></button>
    </div></Section>;
}

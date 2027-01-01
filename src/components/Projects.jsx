import {useEffect,useState} from 'react';
import SpotlightCard from './reactbits/SpotlightCard.jsx';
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
function Row({p,i,open,hidden,onToggle}){
  return <div className={'item acc'+(open?' open':'')} hidden={hidden}><SpotlightCard className="spot" spotlightColor="var(--hi)" intensity={.06} spotlightSize={320} borderGlow={.38} proximity={0} flare={false}
    style={{'--spotlight-card-surface':'transparent','--spotlight-card-border':'transparent','--spotlight-card-shadow':'none'}}>
    <h3><button type="button" className="acc-h" id={'ah'+i} aria-expanded={open} aria-controls={'ap'+i} onClick={onToggle}
      onPointerMove={e=>e.currentTarget.style.setProperty('--mx',e.clientX-e.currentTarget.getBoundingClientRect().left+'px')}>
      <span className="num">{String(i+1).padStart(2,'0')}</span><span className="nm">{p.n}</span><small/><span className="pm" aria-hidden="true"/></button></h3>
    <div className="acc-p" id={'ap'+i} role="region" aria-labelledby={'ah'+i}><div><div className={'cols'+(p.flow.length?'':' solo')}>
      <div><h4>{p.n}</h4><p className="who_">{p.by&&'Repository by '+p.by}</p><p>{p.d}</p>
        <div className="tags">{p.t.map(t=><span key={t}>{t}</span>)}</div>
        <p className="cl"><a href={p.u} target="_blank" rel="noopener">{p.by?'Original repository':'GitHub repository'}</a>{p.h&&<a href={p.h} target="_blank" rel="noopener">{p.dl||'Live demo'}</a>}</p>
        <Like p={p} i={i}/></div>
      {p.flow.length>0&&<div><h5>Architecture</h5><ol>{p.flow.map(x=><li key={x}>{x}</li>)}</ol>
        {p.notes.length>0&&<><h5>Technical notes</h5><ul>{p.notes.map(x=><li key={x}>{x}</li>)}</ul></>}</div>}
    </div></div></div></SpotlightCard></div>;
}
export default function Projects(){
  const [list,setList]=useState(P),[q,setQ]=useState(''),[open,setOpen]=useState(0),[more,setMore]=useState(false);
  useEffect(()=>{ready.then(()=>setList(P))},[]);
  const k=CURATED.length,v=q.toLowerCase(),hide=list.map(p=>!text(p).includes(v));
  const toggle=(i,el)=>{setOpen(open===i?-1:i);setTimeout(()=>{if(el.getBoundingClientRect().top<65)el.scrollIntoView({block:'start'})},450)};
  const rows=(a,from)=>a.map((p,j)=><Row key={p.n} p={p} i={from+j} open={open===from+j} hidden={hide[from+j]} onToggle={e=>toggle(from+j,e.currentTarget)}/>);
  const showAll=more||!!v;
  const flip=e=>{const b=e.currentTarget;setMore(!more);if(more){setQ('');if(open>=k)setOpen(-1);setTimeout(()=>b.scrollIntoView({block:'center'}),480)}};
  return <Section id="work"><h2>Projects</h2>
    <p><a href="https://github.com/jigyasarathi" target="_blank" rel="noopener">All repositories on GitHub</a></p>
    <div className="tools"><input id="find" type="search" placeholder="Search projects" aria-label="Search projects" value={q} onChange={e=>setQ(e.target.value)}/></div>
    <div id="list">{rows(list.slice(0,k),0)}
      <div id="extra" className={showAll?'show':''}><div>{rows(list.slice(k),k)}</div></div>
      <p id="none" hidden={hide.some(x=>!x)}>No project matches that search.</p>
      <button type="button" id="more" aria-expanded={showAll} aria-controls="extra" onClick={flip}><span>{showAll?'Show Less':'More Projects'}</span><i aria-hidden="true"/></button>
    </div></Section>;
}

import {useEffect,useRef,useState} from 'react';
import {reply} from '../lib/assistant.js';
import {askAI} from '../lib/ai.js';
import {ready} from './Projects.jsx';
import {Minus,Close} from './Icons.jsx';
const CHIPS=[['Introduce Jigyasa','Introduce Jigyasa'],['Explore Projects','Explore Projects'],['Technical Skills','Technical Skills'],['Internship Experience','Internship Experience']];
const wait=ms=>new Promise(r=>setTimeout(r,matchMedia('(prefers-reduced-motion: reduce)').matches?0:ms));
export default function Chat({open,setOpen}){
  const [ex,setEx]=useState({id:0}),[out,setOut]=useState(false),[q,setQ]=useState(''),[sent,setSent]=useState(0);
  const seq=useRef(0),input=useRef(),log=useRef(),history=useRef([]);
  useEffect(()=>{if(open){const t=setTimeout(()=>input.current.focus(),280);return()=>clearTimeout(t)}},[open]);
  async function ask(text){
    const id=++seq.current;setSent(id);setOut(true);await wait(200);if(id!==seq.current)return;
    setOut(false);setEx({id,q:text});log.current.scrollTop=0;
    const past=history.current.slice(-4).flatMap(h=>[{role:'user',text:h.q},{role:'model',text:h.a}]);
    const [ai]=await Promise.all([askAI([...past,{role:'user',text}]),wait(620),ready]);if(id!==seq.current)return;
    const html=ai?ai.html:reply(text);
    const a=ai?ai.text:html.replace(/<[^>]+>/g,' ').slice(0,500);
    history.current.push({q:text,a});setEx({id,q:text,html});
  }
  const wide=/class="(pg|sg)"/.test(ex.html||'');
  const hasText=!!q.trim();
  return <>
    <div id="chat" className={(open?'':'shut')+(wide?' wide':'')} role="dialog" aria-label="Jigyasa’s Assistant">
      <div className="top">
        <img src="/images/avatar.jpg" alt="Jigyasa Rathi"/>
        <b>Jigyasa’s Assistant<small>Online</small></b>
        <div className="top-acts">
          <button type="button" className="icon win-btn" id="min" aria-label="Minimize" onClick={()=>setOpen(false)}><Minus/></button>
          <button type="button" className="icon win-btn" id="x" aria-label="Close" onClick={()=>setOpen(false)}><Close/></button>
        </div>
      </div>
      <div id="log" ref={log} aria-live="polite" onClick={e=>{const b=e.target.closest('[data-q]');if(b)ask(b.dataset.q)}}>
        <div className={'ex'+(out?' out':'')} key={ex.id}>
          {!ex.id?<div className="bot">Hi! I’m Jigyasa’s digital representative. Ask about her projects, skills or experience, then say “tell me more”.</div>:<>
            <div className="me">{ex.q}</div>
            {ex.html?<div className="ans in" dangerouslySetInnerHTML={{__html:ex.html}}/>:<div className="ans"><div className="bot dots" role="status" aria-label="Assistant is typing"><i/><i/><i/></div></div>}</>}
        </div></div>
      <div className="chips" role="group" aria-label="Suggested questions">{CHIPS.map(([v,t])=><button type="button" key={t} onClick={()=>ask(v)}>{t}</button>)}</div>
      <form id="f" onSubmit={e=>{e.preventDefault();if(hasText){ask(q.trim());setQ('')}}}>
        <div className="f-wrap">
          <input id="q" ref={input} aria-label="Your question" placeholder="Ask about Jigyasa’s work..." value={q} onChange={e=>setQ(e.target.value)}/>
          <button type="submit" className={'send-btn'+(hasText?' ready':'')+(sent?' sent':'')} key={sent} aria-label="Send message"><svg viewBox="0 0 24 24"><path d="m6 12 6-6 6 6M12 18V6"/></svg></button>
        </div>
      </form>
    </div>
    <button id="av" aria-label="Open Jigyasa’s assistant" aria-expanded={open} onClick={()=>setOpen(!open)}><img src="/images/avatar.jpg" alt="Jigyasa Rathi"/></button>
  </>;
}

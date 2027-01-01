import {useEffect,useRef,useState} from 'react';
import {Sun,Menu} from './Icons.jsx';
const LINKS=[['home','Home'],['work','Projects'],['skills','Skills'],['experience','Experience'],['resume','Resume']];
export default function Header({view,onTheme,closeChat}){
  const mobile=()=>matchMedia('(max-width:900px)').matches;
  const [shut,setShut]=useState(mobile),[ind,setInd]=useState({width:0}),[scrolled,setScrolled]=useState(false);
  const nav=useRef(null);
  const moveTo=el=>setInd(el?{width:el.offsetWidth,transform:`translateX(${el.offsetLeft}px)`}:{width:0});
  const reset=()=>moveTo(nav.current?.querySelector('a.on'));
  useEffect(()=>{
    const mq=matchMedia('(max-width:900px)'),fit=()=>setShut(mq.matches);
    const spy=()=>{setScrolled(scrollY>24)};spy();
    const key=e=>{if(e.key==='Escape'){closeChat();fit()}};
    mq.addEventListener('change',fit);addEventListener('scroll',spy,{passive:true});addEventListener('keydown',key);
    return()=>{mq.removeEventListener('change',fit);removeEventListener('scroll',spy);removeEventListener('keydown',key)};
  },[]);
  useEffect(()=>{
    reset();document.fonts?.ready.then(reset);addEventListener('resize',reset);return()=>removeEventListener('resize',reset);
  },[view]);
  return <header className={scrolled?'scrolled':''}><div className="w"><b><a href="#home">Jigyasa Rathi</a></b>
    <nav ref={nav} className={shut?'shut':''} onPointerLeave={reset} onBlur={e=>{if(!nav.current?.contains(e.relatedTarget))reset()}}>{LINKS.map(([id,t])=><a key={id} href={'#'+id} className={view===id?'on':''} aria-current={view===id?'page':undefined} onPointerEnter={e=>moveTo(e.currentTarget)} onFocus={e=>moveTo(e.currentTarget)} onClick={()=>setShut(mobile())}>{t}</a>)}<i id="ind" style={ind}/></nav>
    <button className="icon" id="theme" aria-label="Toggle dark mode" onClick={onTheme}><Sun/></button>
    <button className="icon" id="menu" aria-label="Menu" aria-expanded={!shut} onClick={()=>setShut(!shut)}><Menu/></button></div></header>;
}

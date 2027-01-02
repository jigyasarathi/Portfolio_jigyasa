import {useEffect,useState} from 'react';
import {Sun} from './Icons.jsx';
import PillNav from './reactbits/PillNav.jsx';
const ITEMS=[['home','Home'],['work','Projects'],['skills','Skills'],['experience','Experience'],['resume','Resume']].map(([id,label])=>({label,href:'#'+id}));
export default function Header({view,theme,onTheme,closeChat}){
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{
    const spy=()=>setScrolled(scrollY>24);spy();
    const key=e=>{if(e.key==='Escape')closeChat()};
    addEventListener('scroll',spy,{passive:true});addEventListener('keydown',key);
    return()=>{removeEventListener('scroll',spy);removeEventListener('keydown',key)};
  },[]);
  useEffect(()=>{
    reset();document.fonts?.ready.then(reset);addEventListener('resize',reset);return()=>removeEventListener('resize',reset);
  },[view]);
  return <header className={scrolled?'scrolled':''}><div className="w"><b><a href="#home">Ginny Rathi</a></b>
    <nav ref={nav} className={shut?'shut':''} onPointerLeave={reset} onBlur={e=>{if(!nav.current?.contains(e.relatedTarget))reset()}}>{LINKS.map(([id,t])=><a key={id} href={'#'+id} className={view===id?'on':''} aria-current={view===id?'page':undefined} onPointerEnter={e=>moveTo(e.currentTarget)} onFocus={e=>moveTo(e.currentTarget)} onClick={()=>setShut(mobile())}>{t}</a>)}<i id="ind" style={ind}/></nav>
    <button className="icon" id="theme" aria-label="Toggle dark mode" onClick={onTheme}><Sun/></button>
    <button className="icon" id="menu" aria-label="Menu" aria-expanded={!shut} onClick={()=>setShut(!shut)}><Menu/></button></div></header>;
}

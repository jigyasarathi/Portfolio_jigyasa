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
  return <header className={scrolled?'scrolled':''}><div className="w"><b><a href="#home">Jigyasa Rathi</a></b>
    <div className="pn"><PillNav items={ITEMS} activeHref={'#'+view} theme={theme} size="sm" highlightColor={theme==='dark'?'#A99BCB':'#6E618B'}/></div>
    <button className="icon" id="theme" aria-label="Toggle dark mode" onClick={onTheme}><Sun/></button></div></header>;
}

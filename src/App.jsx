import {useCallback,useEffect,useState} from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Introduce from './components/Introduce.jsx';
import FindMe from './components/FindMe.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Resume from './components/Resume.jsx';
import Contact from './components/Contact.jsx';
import Splash from './components/Splash.jsx';
import Chat from './components/Chat.jsx';
import {useView} from './lib/useView.js';
import {useEffects} from './lib/useEffects.js';

export default function App(){
  const [chat,setChat]=useState(false);
  const [theme,setTheme]=useState(()=>{let s;try{s=localStorage.theme}catch{}return s||'dark'});
  useEffect(()=>{document.documentElement.dataset.theme=theme},[theme]);
  const toggle=()=>{const t=theme==='dark'?'light':'dark';setTheme(t);try{localStorage.theme=t}catch{}};
  // Only when the site opens on the homepage, and never for reduced motion.
  const [intro,setIntro]=useState(()=>(!location.hash||location.hash==='#home')&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
  const endIntro=useCallback(()=>setIntro(false),[]);
  useEffects();
  const view=useView();
  const Page={work:Projects,skills:Skills,about:About,experience:Experience,resume:Resume,contact:Contact}[view];
  return <>
    {intro&&<Splash onDone={endIntro}/>}
    <div id="glow" aria-hidden="true"/><canvas id="fx" aria-hidden="true"/>
    <Header view={view} theme={theme} onTheme={toggle} closeChat={()=>setChat(false)}/>
    {Page?<><main className="w page" key={view}><Page/></main><footer className="w">Jigyasa Rathi</footer></>
      :<main className="w home"><Hero done={!intro} onAsk={()=>setChat(true)}/><Introduce/><FindMe/></main>}
    <Chat open={chat} setOpen={setChat}/>
  </>;
}

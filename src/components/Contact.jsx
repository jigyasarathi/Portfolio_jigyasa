import {useRef,useState} from 'react';
import Magnet from './reactbits/Magnet.jsx';
import Section from './Section.jsx';
const MAIL='jigyasarathi2806@gmail.com';
export default function Contact(){
  const [label,setLabel]=useState('Hold to copy my email'),[down,setDown]=useState(false),t=useRef(),done=useRef(false);
  const start=()=>{done.current=false;setDown(true);clearTimeout(t.current);t.current=setTimeout(()=>done.current=true,1200)};
  const end=async()=>{clearTimeout(t.current);setDown(false);if(!done.current)return;done.current=false;
    try{await navigator.clipboard.writeText(MAIL);setLabel('Email copied')}catch{setLabel('Copy blocked, use the address beside')}};
  const cancel=()=>{done.current=false;end()};
  return <Section id="contact"><h2>Contact Me</h2><p className="lead">Based in Mumbai, India.</p><div className="acts">
    <button id="hold" className={down?'down':''} onPointerDown={start} onPointerUp={end} onPointerLeave={cancel} onPointerCancel={cancel}
      onKeyDown={e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();start()}}} onKeyUp={end}>{label}<i/></button>
    <Magnet maxOffset={6} padding={30} magnetStrength={8}><a className="btn" href={'mailto:'+MAIL}>{MAIL}</a></Magnet>
    <Magnet maxOffset={6} padding={30} magnetStrength={8}><a className="btn" href="https://linkedin.com/in/jigyasa-rathi" target="_blank" rel="noopener">LinkedIn</a></Magnet>
    <Magnet maxOffset={6} padding={30} magnetStrength={8}><a className="btn" href="https://github.com/jigyasarathi" target="_blank" rel="noopener">GitHub</a></Magnet></div></Section>;
}

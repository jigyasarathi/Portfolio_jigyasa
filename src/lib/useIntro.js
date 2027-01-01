import {useLayoutEffect,useRef,useState} from 'react';
import {TEXT,NAME_AT} from '../components/TypedName.jsx';

// First load: the heading types in the centre, then glides into place.
// Later: replay() retypes only the name.
let played=false; // the first-load typing runs once per visit, not on every return home
export function useIntro(who,calm){
  const [count,setCount]=useState(calm||played?TEXT.length:0),[done,setDone]=useState(!!calm||played),[typing,setTyping]=useState(false);
  const timer=useRef(),busy=useRef(false),readyAt=useRef(0);

  const type=(from,speed,after)=>{
    let n=from;busy.current=true;setTyping(true);setCount(n);
    const step=()=>{setCount(++n);
      if(n<TEXT.length)timer.current=setTimeout(step,speed);
      else timer.current=setTimeout(()=>{setTyping(false);busy.current=false;readyAt.current=Date.now()+1500;after?.()},500)};
    timer.current=setTimeout(step,250);
  };

  useLayoutEffect(()=>{
    if(calm||played){setCount(TEXT.length);setDone(true);return}
    const el=who.current,body=document.body,centre=!location.hash&&scrollY<=50;
    const events=['pointerdown','keydown','wheel','touchstart'];
    const finish=()=>{played=true;clearTimeout(timer.current);events.forEach(e=>removeEventListener(e,finish));
      el.style.transition='';el.style.transform='';body.classList.remove('intro');
      setCount(TEXT.length);setTyping(false);busy.current=false;setDone(true)};
    if(centre){
      body.classList.add('intro');
      const r=el.getBoundingClientRect(),k=Math.min(1.25,(innerWidth-32)/r.width);
      el.style.transition='none';
      el.style.transform=`translate(${innerWidth/2-r.left-r.width/2}px,${innerHeight/2-r.top-r.height/2}px) scale(${k})`;
      events.forEach(e=>addEventListener(e,finish,{passive:true}));
    }
    type(0,65,finish);
    return()=>{clearTimeout(timer.current);events.forEach(e=>removeEventListener(e,finish));body.classList.remove('intro')};
  },[calm]);

  const replay=()=>{if(calm||!done||busy.current||Date.now()<readyAt.current)return;type(NAME_AT,75)};
  return {count,done,typing,replay};
}

import {useEffect} from 'react';
import SplitFlapText from './reactbits/SplitFlapText.jsx';

// Opening greeting: shown once per page load; any click, key or scroll skips it.
export default function Splash({onDone}){
  useEffect(()=>{
    const t=setTimeout(onDone,2200),ev=['pointerdown','keydown','wheel','touchstart'];
    ev.forEach(e=>addEventListener(e,onDone,{passive:true}));
    return()=>{clearTimeout(t);ev.forEach(e=>removeEventListener(e,onDone))};
  },[onDone]);
  return <div className="splash"><SplitFlapText text="JIGYASA RATHI" padTo={5} loop={false} flipsPerChar={6} stagger={.08} flipDuration={.1}
    fontSize="clamp(2.4rem,11vw,5rem)" tileColor="#191919" textColor="#F5F5F5" align="center"/></div>;
}

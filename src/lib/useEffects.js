import {useEffect} from 'react';
import {startWaves} from './waves.js';

// Page-wide visual effects. Started once, after the page has mounted.
let started=false;
export function useEffects(){useEffect(()=>{
  if(started)return;started=true;
  const root=document.documentElement,body=document.body;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero=()=>body.classList.toggle('athero',scrollY<innerHeight*.5);
  addEventListener('scroll',hero,{passive:true});hero();
  startWaves();
  if(calm)return;
  addEventListener('scroll',()=>root.style.setProperty('--sy',Math.min(scrollY,innerHeight)+'px'),{passive:true});
  const fine=matchMedia('(pointer:fine)').matches;
  addEventListener('pointermove',e=>{
    if(fine){body.style.setProperty('--x',e.clientX+'px');body.style.setProperty('--y',e.clientY+'px')}
    const c=e.target.closest?.('.c');if(!c)return;const r=c.getBoundingClientRect();
    c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')},{passive:true});
},[])}

import {useEffect,useState} from 'react';
import {AnimatePresence,motion} from 'motion/react';
const ROLES=['Information Technology Student','Full Stack Developer','AI & Automation Developer','Machine Learning Enthusiast'];
export default function RotatingRole({start,calm}){
  const [i,setI]=useState(0),[paused,setPaused]=useState(false);
  useEffect(()=>{if(!start||calm||paused)return;const t=setInterval(()=>setI(x=>(x+1)%ROLES.length),3200);return()=>clearInterval(t)},[start,calm,paused]);
  return <p className="role" aria-label={ROLES.join(', ')} onPointerEnter={()=>setPaused(true)} onPointerLeave={()=>setPaused(false)}>
    <AnimatePresence mode="wait">
      {start&&<motion.span key={i} aria-hidden="true" initial={calm?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.35}}>{ROLES[i]}</motion.span>}
    </AnimatePresence></p>;
}

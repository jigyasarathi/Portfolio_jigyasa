import {motion,useReducedMotion} from 'motion/react';
import Section from './Section.jsx';
const TEXT=['I’m Jigyasa Rathi, an Information Technology engineering student at Don Bosco Institute of Technology, Mumbai, with a strong interest in building practical software solutions. My interests span full-stack development, artificial intelligence, machine learning and automation.',
'I enjoy exploring new technologies, solving problems and turning ideas into working applications. From developing web platforms to experimenting with AI-driven systems and cloud technologies, I like working on projects that challenge me to learn, build and improve.'];
export default function Introduce(){
  const calm=useReducedMotion();
  return <Section id="intro"><h2>A Little About Me</h2><div className="story">{TEXT.map((p,i)=>
    <motion.p key={i} initial={calm?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.8,delay:i*.15,ease:[.2,.7,.2,1]}}>{p}</motion.p>)}</div></Section>;
}

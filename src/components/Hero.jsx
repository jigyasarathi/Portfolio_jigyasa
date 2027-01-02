import {motion,useReducedMotion} from 'motion/react';
import Magnet from './reactbits/Magnet.jsx';
import Portrait3D from './Portrait3D.jsx';
import TechText from './reactbits/TechText.jsx';
import RotatingRole from './RotatingRole.jsx';

const ease=[.2,.7,.2,1];
export default function Hero({onAsk,done}){
  const calm=useReducedMotion();
  const item=order=>({initial:calm?false:{opacity:0,y:18},animate:done?{opacity:1,y:0}:undefined,transition:{duration:.7,delay:.1+order*.13,ease}});
  return <div className="hero">
    <div id="who">
      <h1 aria-label="Hi, I’m Jigyasa Rathi"><span className="hi" aria-hidden="true">Hi, I’m</span>
        <span className="tname"><TechText text="Jigyasa Rathi" fontFamily="'Plus Jakarta Sans Variable'" fontWeight={700} fontSize={110} align="left" labels={false} specks={8}/></span></h1>
      <RotatingRole start={done} calm={calm}/>
    </div>
    <motion.p className="lead" {...item(0)}>Full stack and AI automation developer, and a third-year B.Tech IT student at Don Bosco Institute of Technology, Mumbai.</motion.p>
    <motion.div className="acts" {...item(1)}>
      <Magnet maxOffset={6} padding={40} magnetStrength={7} wrapperClassName="mw"><a className="btn cta go" href="#work">View My Projects<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></Magnet>
      <Magnet maxOffset={6} padding={40} magnetStrength={7} wrapperClassName="mw">
      <button className="cta ai" id="talk" type="button" onClick={onAsk}><i aria-hidden="true"/>Ask My Assistant</button></Magnet>
    </motion.div>
    <Portrait3D start={done}/>
  </div>;
}

import {useRef} from 'react';
import {motion,useInView,useMotionTemplate,useMotionValue,useReducedMotion,useScroll,useSpring,useTransform} from 'motion/react';

const STICKER='/images/portrait-sticker.webp',RING='/images/portrait-ring.webp';
const DEPTH=14; // stacked silhouette slices that form the sticker's thickness
const spring={stiffness:130,damping:17,mass:.7};

export default function Portrait3D({start}){
  const calm=useReducedMotion(),ref=useRef(null),seen=useInView(ref);
  const x=useMotionValue(0),y=useMotionValue(0),h=useMotionValue(0); // pointer (-.5 to .5) and hover (0 to 1)
  const sx=useSpring(x,spring),sy=useSpring(y,spring),sh=useSpring(h,spring);
  const rotateY=useTransform(sx,v=>v*28),rotateX=useTransform(sy,v=>v*-20);
  const moveX=useTransform(sx,v=>v*16),moveY=useTransform(sy,v=>v*12);
  const z=useTransform(sh,[0,1],[0,45]),scale=useTransform(sh,[0,1],[1,1.035]);
  const shadowX=useTransform(sx,v=>v*-46),shadowY=useTransform(sy,v=>v*-30);
  const lx=useTransform(sx,v=>50+v*110),ly=useTransform(sy,v=>30+v*90);
  const light=useMotionTemplate`radial-gradient(circle at ${lx}% ${ly}%,#fff 0,#fff9 14%,transparent 46%)`;
  const shine=useTransform(sh,[0,1],[.35,.95]);
  const {scrollY}=useScroll();
  const fade=useTransform(scrollY,[80,620],[1,calm?1:.15]),back=useTransform(scrollY,[0,620],[0,calm?0:-160]);

  // Tilt follows a mouse or pen only; touch devices just get the float.
  const move=e=>{if(calm||e.pointerType==='touch')return;const r=ref.current.getBoundingClientRect();
    x.set((e.clientX-r.left)/r.width-.5);y.set((e.clientY-r.top)/r.height-.5);h.set(1)};
  const leave=()=>{x.set(0);y.set(0);h.set(0)};

  return <motion.figure ref={ref} className={'p3d'+(seen&&!calm?' live':'')} style={{opacity:fade}} onPointerMove={move} onPointerLeave={leave} onPointerCancel={leave}>
    <motion.div className="p3d-3" style={{z:back}}>
      <motion.div className="p3d-3" initial={calm?false:{opacity:0,z:-320,rotateY:-34,rotateX:10,scale:.86}}
        animate={start?{opacity:1,z:0,rotateY:0,rotateX:0,scale:1}:undefined}
        transition={{type:'spring',stiffness:60,damping:13,delay:.35,opacity:{duration:.5,delay:.35}}}>
        <motion.div className="p3d-3 p3d-shadow" style={{x:shadowX,y:shadowY}} aria-hidden="true"><img src={STICKER} alt=""/></motion.div>
        <motion.div className="p3d-3" style={{rotateX,rotateY,x:moveX,y:moveY,z,scale}}>
          <div className="p3d-3 p3d-float">
            {Array.from({length:DEPTH},(_,i)=><img key={i} className="p3d-edge" src={STICKER} alt="" aria-hidden="true"
              style={{transform:`translate3d(${(DEPTH-i)*.65}px,${(DEPTH-i)*.75}px,${(i-DEPTH)*2}px)`,filter:`brightness(${.22+.42*i/DEPTH})`}}/>)}
            <img className="p3d-face" src={STICKER} alt="" aria-hidden="true"/>
            <img className="p3d-photo" src="/images/portrait-cutout.webp" alt="Portrait of Jigyasa Rathi" width="528" height="688" fetchPriority="high"/>
            <motion.div className="p3d-light" aria-hidden="true" style={{background:light,opacity:shine,maskImage:`url(${RING})`,WebkitMaskImage:`url(${RING})`}}/>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  </motion.figure>;
}

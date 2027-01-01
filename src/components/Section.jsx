import {useRef,Children,cloneElement} from 'react';
import {useInView} from 'motion/react';
export default function Section({id,children}){
  const ref=useRef(null),seen=useInView(ref,{once:true,amount:.05});
  return <section id={id} ref={ref} className={'r'+(seen?' in':'')}>{Children.map(children,(c,i)=>cloneElement(c,{style:{...c.props.style,'--i':i}}))}</section>;
}

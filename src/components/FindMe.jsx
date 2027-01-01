import Section from './Section.jsx';
import Magnet from './reactbits/Magnet.jsx';
import {SOCIALS} from '../data/socials.js';
export default function FindMe(){
  return <Section id="find-me"><div className="stars" aria-hidden="true"/><h3>Find Me On</h3><p className="lead">Feel free to connect with me</p>
    <ul className="socials">{SOCIALS.map(s=><li key={s.name}><Magnet padding={30} magnetStrength={8} maxOffset={5}>
      <a href={s.href} aria-label={s.name} title={s.name} {...(s.href.startsWith('http')?{target:'_blank',rel:'noopener noreferrer'}:{})}>
        <i style={{'--m':`url(/icons/${s.icon}.svg)`}} aria-hidden="true"/></a></Magnet></li>)}</ul>
    <p className="copy">© 2027 Jigyasa Rathi. All rights reserved.</p></Section>;
}

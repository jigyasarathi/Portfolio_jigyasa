import Section from './Section.jsx';
import {SKILLS} from '../data/skills.js';
// One shared handler is far lighter than a spotlight component on each of the 50 tiles
const track=e=>{const t=e.target.closest('li');if(!t)return;const r=t.getBoundingClientRect();t.style.setProperty('--px',e.clientX-r.left+'px');t.style.setProperty('--py',e.clientY-r.top+'px')};
export default function Skills(){
  return <Section id="skills"><h2>Skills</h2><div className="cats" onPointerMove={track}>{SKILLS.map(c=><div className="cat" key={c.title}><h3>{c.title}</h3><ul>
    {c.items.map((s,i)=><li key={s.name} style={{'--d':i*35+'ms'}}>
      {s.icon?<i className="lg" style={{'--m':`url(/icons/${s.icon}.svg)`}} aria-hidden="true"/>:<i className="mono" aria-hidden="true">{s.mono}</i>}
      <span>{s.name}</span></li>)}</ul></div>)}</div></Section>;
}

import Section from './Section.jsx';
const FACTS=[['Education','B.E. in Information Technology at DBIT, Mumbai (2024–2028). CGPA 8.83/10.'],
['Coursework','Data structures and algorithms, OOP, DBMS, operating systems, computer networks and compiler design.'],
['Currently exploring','Google Cloud (Vertex AI, ADK) and agent evaluation and observability.'],
['Beyond code','Vice Chairperson of CSI DBIT, previously Assistant Event Head.']];
export default function About(){
  return <Section id="about"><h2>About Me</h2><dl>{FACTS.map(([t,d])=><div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></Section>;
}

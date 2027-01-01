import Section from './Section.jsx';
const ITEMS=[['Vinfinity Media','Full Stack Developer and AI Automation Intern. May–July 2026 (completed). Built web applications, REST APIs, n8n workflows and AI-agent integrations.'],
['INOQUEST 2025','First Prize for an open civic complaint portal.'],['CSI DBIT','Vice Chairperson, with a strong interest in civic tech.'],['Don Bosco Institute of Technology','B.Tech Information Technology, third year.']];
export default function Experience(){
  return <Section id="experience"><h2>Experience and achievements</h2><dl>{ITEMS.map(([t,d])=><div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></Section>;
}

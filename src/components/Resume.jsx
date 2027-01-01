import Section from './Section.jsx';
export default function Resume(){
  return <Section id="resume">
    <h2>My Resume</h2>
    <div className="res-wrap">
      <div className="paper" tabIndex="0" aria-label="Resume PDF preview">
        <object data="/resume.pdf#view=FitH&toolbar=0&navpanes=0" type="application/pdf" aria-label="Jigyasa Rathi’s resume PDF">
          <img src="/images/resume-1.jpg" alt="Jigyasa Rathi’s resume"/>
        </object>
      </div>
      <a className="btn primary res-dl" href="/resume.pdf" download="Jigyasa_Rathi_Resume.pdf">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>
        Download Resume
      </a>
    </div>
  </Section>;
}

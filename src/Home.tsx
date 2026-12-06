import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Award, BookOpen, Braces, Download, FileText, GraduationCap, Mail, Phone, ScanLine } from 'lucide-react';
import { achievements, certifications, education, experience, profile, research, resumes, schooling, skills } from './data';
import { projects } from './projects';
import { ProjectArchitecture } from './ProjectArchitecture';
import { assetUrl, External, Github, Linkedin, PageMeta, Section, Socials, Tags } from './ui';
import { ContactForm } from './contact';

function Hero() {
  const [role, setRole] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setRole(old => (old + 1) % profile.roles.length), 3200);
    return () => window.clearInterval(timer);
  }, [reduced]);
  return <section id="home" className="hero">
    <div className="container hero-grid">
      <motion.div className="hero-copy" initial={reduced ? false : { opacity: 0, y: 11 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .58 }}>
        <p className="eyebrow hero-label"><span/> AI ENGINEER / SOFTWARE DEVELOPER</p>
        <h1>Engineering<br/>Intelligence.<br/><em>Building the Future.</em></h1>
        <div className="identity"><span className="identity-name">{profile.name.toUpperCase()}</span><span className="identity-divider"/><span className="role" aria-hidden>
          <AnimatePresence mode="wait" initial={false}><motion.span key={role} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: .17 }}>{profile.roles[role]}</motion.span></AnimatePresence>
        </span></div>
        <p className="hero-intro">{profile.intro}</p>
        <div className="actions">
          <Link to="/#projects" className="button primary">Explore My Work <ArrowUpRight size={18}/></Link>
          <Link to="/#resume" className="button">Download Resume <Download size={16}/></Link>
        </div>
        <Socials/>
      </motion.div>
      <div className="portrait-area">
        <div className="portrait-grid" aria-hidden/>
        <div className="portrait-outline" aria-hidden/>
        <div className="portrait-frame"
          onPointerMove={event => {
            if (reduced || event.pointerType !== 'mouse') return;
            const box = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty('--portrait-x', ((event.clientX - box.left) / box.width - .5) * 7 + 'px');
            event.currentTarget.style.setProperty('--portrait-y', ((event.clientY - box.top) / box.height - .5) * 7 + 'px');
          }}
          onPointerLeave={event => {
            event.currentTarget.style.removeProperty('--portrait-x');
            event.currentTarget.style.removeProperty('--portrait-y');
          }}>
          <picture><source type="image/webp" srcSet={assetUrl("/images/profile-480.webp") + " 480w, " + assetUrl("/images/profile-960.webp") + " 960w"} sizes="(max-width: 700px) 88vw, 450px"/>
          <img src={assetUrl("/images/profile.jpg")} alt="M Vishal in a black suit, photographed in profile" fetchPriority="high" width="960" height="1350"/></picture>
          <span className="corner corner-tl"/><span className="corner corner-tr"/><span className="corner corner-bl"/><span className="corner corner-br"/>
          <span className="portrait-caption"><span/> M VISHAL <span className="caption-line"/> INDIA</span>
        </div>
        <span className="portrait-index" aria-hidden>FIG. 01 <span/> PERSONAL PORTRAIT</span>
        <span className="cross cross-top" aria-hidden>+</span><span className="cross cross-bottom" aria-hidden>+</span>
      </div>
    </div>
    <div className="container hero-bottom"><Link to="/#about"><ArrowDown size={13}/> Scroll to discover</Link><span>AI SYSTEMS <i/> SOFTWARE ENGINEERING</span></div>
  </section>;
}

function Projects() {
  const [filter, setFilter] = useState('All');
  const filters = ['All', ...new Set(projects.map(project => project.group))];
  return <Section id="projects" label="04 / SELECTED PROJECTS" title="Ideas Engineered Into Reality.">
    <div className="filter-line"><div className="filters" aria-label="Filter projects">{filters.map(group => <button key={group} aria-pressed={filter === group} onClick={() => setFilter(group)}>{group}</button>)}</div>
    <External className="text-link" href={profile.github}>View all on GitHub <ArrowUpRight size={15}/></External></div>
    <div className="project-grid"><AnimatePresence initial={false}>
      {projects.filter(project => filter === 'All' || filter === project.group).map(project => {
        const index = projects.indexOf(project);
        return <motion.article key={project.slug} className="project-card" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .22 }}>
          <div className="project-art"><span className="art-index">0{index + 1} / CONCEPT</span><ProjectArchitecture slug={project.slug}/></div>
          <div className="project-body">
            <p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p>
            {project.metrics.length > 0 && <div className="project-metrics">{project.metrics.map(([value, label]) => <span key={label}><strong>{value}</strong> {label}</span>)}</div>}
            <Tags value={project.stack}/>
            <details className="accordion"><summary>Engineering highlights <span aria-hidden>+</span></summary><ul>{project.features.map(item => <li key={item}>{item}</li>)}</ul></details>
            <div className="actions"><Link to={'/projects/' + project.slug} className="text-link">View case study <ArrowUpRight size={16}/></Link>
            {project.repository && <External href={project.repository} label={project.title + ' on GitHub'} className="text-link"><Github size={17}/> GitHub</External>}</div>
          </div>
        </motion.article>;
      })}
    </AnimatePresence></div>
  </Section>;
}

function Skills() {
  const [filter, setFilter] = useState('All');
  const categories = Object.entries(skills);
  return <Section id="skills" label="03 / TECHNOLOGIES & EXPERTISE" title="My Technical Arsenal.">
    <div className="filters" aria-label="Filter skills">{['All', ...categories.map(([name]) => name)].map(name => <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>)}</div>
    <div className="two-col skills-grid">
      {categories.filter(([name]) => filter === 'All' || name === filter).map(([name, value]) => <article className="panel" key={name}><h3><Braces size={18}/> {name}</h3><ul className="tags">
        {value.split(', ').map(skill => {
          const context = projects.find(project => project.stack.split(', ').includes(skill));
          return <li key={skill} title={context?.title ?? name}>{skill}</li>;
        })}
      </ul></article>)}
    </div>
  </Section>;
}

function Resume() {
  return <Section id="resume" label="RESUME" title="Let's Take This Further." className="resume-section">
    <p className="section-intro">Explore my professional experience, technical expertise and engineering contributions in a structured resume.</p>
    <div className="two-col">{resumes.map(resume => <article className="panel resume-card" key={resume.file}>
      <FileText size={24}/><h3>{resume.title}</h3><p>{resume.description}</p>
      {__AVAILABLE_RESUMES__.includes(resume.file) ? <div className="actions"><a href={assetUrl(resume.file)} className="button" target="_blank" rel="noreferrer">View Resume <ArrowUpRight size={16}/></a><a href={assetUrl(resume.file)} className="button primary" download>Download Resume <Download size={16}/></a></div>
        : <a className="text-link" href={`mailto:${profile.email}?subject=${encodeURIComponent('Request: ' + resume.title)}`}>Request a copy <ArrowUpRight size={16}/></a>}
    </article>)}</div>
  </Section>;
}

export function Home() {
  const publicationUrl = import.meta.env.VITE_PUBLICATION_URL || research.url;
  return <>
    <PageMeta title={profile.name + ' | ' + profile.title} path="/" description="M Vishal, AI Engineer and Software Developer. Explore agentic AI, distributed systems, and enterprise engineering at Tredence Inc."/>
    <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.title, email: profile.email, sameAs: [profile.github, profile.linkedin], alumniOf: { '@type': 'CollegeOrUniversity', name: education.university }, worksFor: { '@type': 'Organization', name: experience[0].company } })}</script>
    <Hero/>
    <Section id="about" label="01 / THE ENGINEER BEHIND THE SYSTEMS" title="More Than Just Code.">
      <div className="about-grid"><div className="about-copy">{profile.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<ul className="focus-list">{profile.focus.map(item => <li key={item}><ScanLine size={17}/>{item}</li>)}</ul></div>
      <figure className="about-photo"><img src={assetUrl("/images/profile-480.webp")} alt="Editorial portrait of M Vishal" loading="lazy" width="480" height="674"/></figure></div>
    </Section>
    <Section id="experience" label="02 / PROFESSIONAL JOURNEY" title="Experience That Builds Impact.">
      <div className="timeline">{experience.map((item, index) => <article key={item.company} className="timeline-item">
        <div className="timeline-date"><p className="eyebrow">{item.duration}</p>{item.location && <p>{item.location}</p>}</div>
        <div className="panel experience-card"><p className="eyebrow">{item.role}</p><h3>{item.company}</h3>
        {item.contributions.map(([heading, list], category) => <details className="accordion" key={heading} open={category === 0}>
          <summary>{heading}<span aria-hidden>+</span></summary><ul>{list.map(text => <li key={text}>{text}</li>)}</ul></details>)}
        <Tags value={item.stack}/>{index === 0 && <div className="experience-accent" aria-hidden/>}</div>
      </article>)}</div>
    </Section>
    <Skills/>
    <Projects/>
    <Section id="research" label="05 / RESEARCH & INNOVATION" title="Beyond Engineering.">
      <article className="research-panel panel"><div className="research-mark"><BookOpen size={65} strokeWidth={.8}/><span>{research.journal}</span></div>
        <div><p className="eyebrow">{research.journal} / Research publication</p><h3>{research.title}</h3><ul>{research.highlights.map(item => <li key={item}>{item}</li>)}</ul>
          <External href={publicationUrl} className="button">Read Publication <ArrowUpRight size={16}/></External></div>
      </article>
    </Section>
    <Section id="education" label="06 / ACADEMIC FOUNDATION" title="Education.">
      <article className="panel academic"><GraduationCap size={37}/><div><p className="eyebrow">{education.years}</p><h3>{education.university}</h3><p>{education.degree} · {education.specialization}</p><Tags value={education.subjects.join(', ')}/></div><div className="cgpa"><strong>{education.cgpa}</strong><span>CGPA</span></div></article>
      <div className="two-col school-grid">{schooling.map(entry => <article className="panel school-card" key={entry.qualification}>
        <p className="eyebrow">{entry.years}</p><h3>{entry.school}</h3><p>{entry.qualification}</p>
        <p className="school-percentage"><strong>{entry.percentage}</strong> <span>Percentage</span></p>
      </article>)}</div>
    </Section>
    <Section id="recognition" label="07 / RECOGNITION" title="Milestones Along the Way.">
      <div className="two-col"><article className="panel"><h3><Award size={21}/> Achievements</h3><ul className="recognition-list">{achievements.map(item => <li key={item}>{item}</li>)}</ul></article>
      <article className="panel"><h3><BookOpen size={21}/> Certifications</h3><ul className="recognition-list">{certifications.map(item => <li key={item}>{item}</li>)}</ul></article></div>
    </Section>
    <Resume/>
    <Section id="contact" label="08 / GET IN TOUCH" title="Let's Build Something Exceptional." className="contact-section">
      <div className="two-col contact-grid"><div>
        <p className="section-intro">I'm interested in opportunities involving AI engineering, intelligent systems, backend development and impactful software products. Let's connect and explore what we can build together.</p>
        <ul className="contact-links">
          <li><Mail size={19}/><External href={'mailto:' + profile.email}>{profile.email}</External></li>
          <li><Linkedin size={19}/><External href={profile.linkedin}>LinkedIn <ArrowUpRight size={14}/></External></li>
          <li><Github size={19}/><External href={profile.github}>GitHub <ArrowUpRight size={14}/></External></li>
          {import.meta.env.VITE_SHOW_PHONE === 'true' && <li><Phone size={19}/><External href={'tel:' + profile.phone.replaceAll(' ', '')}>{profile.phone}</External></li>}
        </ul>
      </div><ContactForm/></div>
      <Link to="/#home" className="text-link contact-top">Back to the portfolio <ArrowRight size={16}/></Link>
    </Section>
  </>;
}

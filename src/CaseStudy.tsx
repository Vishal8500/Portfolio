import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from './projects';
import { ProjectArchitecture } from './ProjectArchitecture';
import { External, Github, PageMeta, Tags } from './ui';

export default function CaseStudy() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  if (!project) return <div className="container case-page">
    <PageMeta title="Page not found | M Vishal" description="The requested page is unavailable." path="/"/>
    <p className="eyebrow">404</p><h1>Page not found.</h1><Link className="button primary" to="/"><ArrowLeft size={16}/> Back to portfolio</Link>
  </div>;
  const index = projects.indexOf(project);
  const related = [...projects.slice(index + 1), ...projects.slice(0, index)].slice(0, 2);
  return <article className="container case-page">
    <PageMeta title={project.title + ' | M Vishal'} description={project.description} path={'/projects/' + project.slug}/>
    <Link className="text-link" to="/#projects"><ArrowLeft size={16}/> Back to portfolio</Link>
    <div className="case-hero"><p className="eyebrow">Case study / {project.category}</p><h1>{project.title}</h1><p>{project.description}</p><Tags value={project.stack}/></div>
    {project.metrics.length > 0 && <section className="case-results" aria-labelledby="case-results-title">
      <h2 id="case-results-title">Project results</h2>
      <dl className="case-metrics">{project.metrics.map(([value, label]) =>
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      )}</dl>
    </section>}
    <div className="case-copy">
      <section><h2>Problem</h2><p>{project.problem}</p><h2>Solution</h2><p>{project.description}</p></section>
      <section><h2>Engineering challenge</h2><p>{project.challenge}</p><h2>Key features</h2><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section>
    </div>
    {project.accuracy && <section>
      <h2>Benchmark accuracy</h2>
      <table className="benchmark-table">
        <thead><tr><th scope="col">Model</th><th scope="col">Accuracy</th></tr></thead>
        <tbody>{project.accuracy.map(([model, accuracy]) => <tr key={model}><th scope="row">{model}</th><td>{accuracy}</td></tr>)}</tbody>
      </table>
    </section>}
    <details className="accordion" open><summary>System architecture <span aria-hidden>+</span></summary><p className="muted">Conceptual architecture</p><ProjectArchitecture slug={project.slug}/>
      {project.architecture && <External href={project.architecture} className="text-link">View the original architecture diagram <ArrowUpRight size={16}/></External>}
    </details>
    {(project.repository || project.publication) && <div className="actions">
      {project.repository && <External className="button" href={project.repository}><Github size={16}/> View source</External>}
      {project.publication && <External className="button" href={project.publication}>Read publication <ArrowUpRight size={16}/></External>}
    </div>}
    <section className="related"><h2>Related projects</h2><div className="two-col">{related.map(item => <Link className="panel" key={item.slug} to={'/projects/' + item.slug}><p className="eyebrow">{item.category}</p><h3>{item.title}</h3><span className="text-link">View case study <ArrowUpRight size={16}/></span></Link>)}</div></section>
  </article>;
}

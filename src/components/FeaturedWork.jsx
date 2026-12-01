import React, { useEffect, useRef, useState } from "react";
import { FiPlus, FiX } from "react-icons/fi";
import { caseStudies, filterCaseStudies, projectFilters } from "../data/caseStudies";
import "./showcase.css";
import Capabilities from "./Capabilities";
import TechnologyBadge from "./TechnologyBadge";

function ReviewComparison() {
  const [position, setPosition] = useState(50);
  return <div className="case-comparison">
    <h3>A small detail, restored.</h3>
    <p>AFFDude's review rating icons were missing. The same component after the rendering fix, captured at the same desktop width.</p>
    <div className="comparison-images">
      <img src={`${process.env.PUBLIC_URL}/cases/rating-before.webp`} alt="Before: the review rating icons are missing" width="1000" height="360" loading="lazy" />
      <img style={{clipPath:`inset(0 ${100-position}% 0 0)`}} src={`${process.env.PUBLIC_URL}/cases/rating-after.webp`} alt="After: the review rating icons render correctly" width="1000" height="360" loading="lazy" />
      <div className="comparison-divider" style={{left:`${position}%`}} aria-hidden="true" />
    </div>
    <div className="comparison-labels"><span>After</span><span>Before</span></div>
    <label>Compare before and after<input type="range" min="0" max="100" value={position} onChange={event=>setPosition(Number(event.target.value))} /></label>
    <span className="case-caption">Recorded component captures · 24 November 2026 · editorial scores unchanged</span>
  </div>;
}

function ProjectDetails({ project, close, showDemo }) {
  return <div className="case-dialog-inner">
    <div className="case-dialog-bar">
      <div className="case-dialog-label"><img src={project.logo} alt="" width="28" height="28" /><span>Behind the project</span></div>
      <button autoFocus type="button" onClick={close} aria-label="Close case study"><FiX aria-hidden="true" /></button>
    </div>
    <div className="case-dialog-hero">
      <img className="case-dialog-cover" src={project.cover} alt={`${project.name} portfolio cover`} width="1200" height="630" />
      <div className="case-hero-copy">
        <div className="case-card-meta"><p className="eyebrow">{project.category}</p><span className="case-status" data-status={project.status}>{project.status}</span></div>
        <h2 className="silver" id="case-title">{project.name}</h2>
        <p className="case-lead">{project.description}</p>
      </div>
    </div>
    <div className="case-body">
      <dl className="case-facts">
        <div><dt>My contribution</dt><dd>{project.role}</dd></div>
        <div><dt>Tools & technologies</dt><dd className="project-tags">{project.stack.map(tool=><TechnologyBadge name={tool} key={tool} />)}</dd></div>
      </dl>
      <h3>The problem</h3><p>{project.problem}</p>
      <h3>What I worked on</h3><ul>{project.built.map(line=><li key={line}>{line}</li>)}</ul>
      {project.engineering && <div className="case-engineering"><h3>Engineering details</h3><dl>{project.engineering.map(item=><div key={item.title}><dt>{item.title}</dt><dd>{item.detail}</dd></div>)}</dl></div>}
      <div className="case-outcome"><h3>Where it stands</h3><p>{project.outcome}</p></div>
      {project.comparison && <ReviewComparison />}
      <div className="case-actions">
        {project.url && <a className="outline-pill" href={project.url} target="_blank" rel="noreferrer">{project.linkLabel}</a>}
        {project.demo && <button className="outline-pill" type="button" onClick={showDemo}>Try the shortcode playground</button>}
        <button className="case-back" type="button" onClick={close}>Back to projects</button>
      </div>
    </div>
  </div>;
}

export default function FeaturedWork() {
  const [filter, setFilter] = useState("Featured");
  const [active, setActive] = useState(null);
  const dialog = useRef(null), opener = useRef(null);
  const shown = filterCaseStudies(filter);
  useEffect(() => {
    if (!active) return undefined;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    element.scrollTop = 0;
    return () => {
      document.body.style.overflow = previousOverflow;
      if (element.open) element.close();
    };
  }, [active]);
  function open(project, event) { opener.current = event.currentTarget; setActive(project); }
  function close() { dialog.current.close(); }
  function onClose() { setActive(null); opener.current?.focus({preventScroll:true}); }
  function showDemo() { close(); requestAnimationFrame(() => { document.getElementById("playground")?.scrollIntoView({behavior:"instant"}); document.getElementById("playground-title")?.focus({preventScroll:true}); }); }
  return (
    <>
    <Capabilities onViewProject={(id,event)=>open(caseStudies.find(project=>project.id===id),event)} />
    <section className="featured-work section-space dark-panel" id="projects" aria-labelledby="projects-title">
      <div className="section-intro"><p className="eyebrow">Real projects. A closer look.</p><h2 className="display-title silver" id="projects-title">Projects</h2><p>Useful products, thoughtful interfaces and the work behind them.</p></div>
      <div className="project-filter-bar"><div className="project-filters" role="group" aria-label="Filter projects">{projectFilters.map(name=><button type="button" key={name} aria-pressed={filter===name} onClick={()=>setFilter(name)}>{name}</button>)}</div><p className="project-count" role="status">{shown.length} {shown.length===1?"project":"projects"}</p></div>
      <div className="case-grid" id="project-results">
        {shown.map(project=><article className="case-card" key={project.id}>
          <img className="case-cover" src={project.cover} alt={`${project.name} portfolio cover`} width="1200" height="630" loading="lazy" />
          <div className="case-card-content"><div className="case-card-meta"><p className="eyebrow">{project.category}</p><span className="case-status" data-status={project.status}>{project.status}</span></div><h3>{project.name}</h3><p className="case-description">{project.description}</p><div className="project-tags">{project.stack.map(tag=><TechnologyBadge name={tag} key={tag} />)}</div><button type="button" className="case-open" onClick={event=>open(project,event)} aria-label={`Read ${project.name} case study`}>View case study <FiPlus aria-hidden="true" /></button></div>
        </article>)}
      </div>
      <aside className="building-note" aria-label="Currently building"><div><p className="eyebrow">Currently building</p><h3>The next Seller Tools Hub.</h3><p>Directory, comparison and calculator workflows are built. The next milestone is preparing the newer version for production.</p></div><div><span className="building-date">Updated December 2026</span><button className="outline-pill" type="button" onClick={event=>open(caseStudies.find(p=>p.id==="seller-tools-hub"),event)}>Explore the work</button></div></aside>
      <dialog ref={dialog} className="case-dialog" aria-labelledby="case-title" onClose={onClose} onClick={event=>{if(event.target===event.currentTarget)close();}}>
        {active && <ProjectDetails project={active} close={close} showDemo={showDemo} />}
      </dialog>
    </section>
    </>
  );
}

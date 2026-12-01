import React from "react";
import { FiCheckCircle, FiCpu, FiDatabase, FiGitBranch, FiLayers, FiLink, FiMonitor, FiPackage, FiPlus, FiRefreshCw, FiTerminal, FiTrendingUp, FiZap } from "react-icons/fi";
import { capabilities } from "../data/capabilities";
import TechnologyBadge from "./TechnologyBadge";

const icons = { api: FiLink, database: FiDatabase, app: FiLayers, testing: FiCheckCircle, delivery: FiGitBranch, interface: FiMonitor, pipeline: FiRefreshCw, plugin: FiPackage, ai: FiCpu, agent: FiTerminal, speed: FiZap, seo: FiTrendingUp };

export default function Capabilities({ onViewProject }) {
  return (
    <section className="capabilities-section section-space" id="skills" aria-labelledby="skills-title">
      <div className="capabilities-heading">
        <div><p className="eyebrow">How I build</p><h2 className="display-title silver" id="skills-title">Skills,<br />in practice.</h2></div>
        <p>From data pipelines and custom plugins to AI workflows, caching and release pipelines. Each capability connects to a project or a working example.</p>
      </div>
      <div className="capabilities-grid">
        {capabilities.map((skill) => {
          const Icon = icons[skill.icon];
          return <article className="capability-card" key={skill.id}>
            <Icon className="capability-icon" aria-hidden="true" />
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
            <ul className="capability-tools" aria-label={`${skill.title} tools`}>{skill.tools.map(tool=><li key={tool}><TechnologyBadge name={tool} /></li>)}</ul>
            {skill.project ? <button className="capability-evidence" type="button" onClick={event=>onViewProject(skill.project,event)}>{skill.evidence}<FiPlus aria-hidden="true" /></button> : <a className="capability-evidence" href={skill.href} target="_blank" rel="noreferrer">{skill.evidence}<FiGitBranch aria-hidden="true" /></a>}
          </article>;
        })}
      </div>
      <p className="capabilities-note">My approach: AI-assisted development and vibe coding, followed by review, testing and refinement.</p>
    </section>
  );
}

import React from "react";
import { FiDownload } from "react-icons/fi";
import Illustration from "./Illustration";
import SilkButtonBackground from "./SilkButtonBackground";
import { profile } from "../data/portfolio";
import { testimonials } from "../data/testimonials";

const offers = [
  ["app", "Comparison & directory sites", "Data-driven listings, rankings, filters and comparison pages."],
  ["plugin", "Custom WordPress plugins", "Platform plugins with their own tables, templates and admin tools."],
  ["pipeline", "Data feeds & API integrations", "Provider feeds turned into clean, current data on your site."],
  ["speed", "Speed & caching fixes", "Faster pages, a working page cache and healthier Core Web Vitals."],
  ["agent", "AI-assisted WordPress operations", "AI workflows and agents, with a person reviewing every change."],
  ["api", "Headless WordPress + Next.js", "WordPress editing with a fast Next.js frontend."],
];

const ways = ["Freelance projects", "Ongoing WordPress care", "Full-time & remote roles"];

const principles = [
  ["database", "Real data only", "Missing facts show as missing. Nothing is invented to fill a gap."],
  ["testing", "Tested before it ships", "Automated tests, builds and browser checks before anything goes live."],
  ["document", "Clear handover", "Notes, runbooks and decision logs, so your team can keep going without me."],
  ["speed", "Built to stay fast", "Caching and performance are planned in, not patched on later."],
];

export default function Availability() {
  return (
    <section className="availability-section section-space" id="hire" aria-labelledby="hire-title">
      <div className="availability-heading">
        <div>
          <p className="eyebrow">Open to new work</p>
          <h2 className="display-title silver" id="hire-title">Available<br />for work.</h2>
        </div>
        <div className="availability-intro">
          <p className="availability-status"><span aria-hidden="true" /> Taking on new projects</p>
          <p>I help businesses build and run data-driven WordPress sites: comparison platforms, directories, custom plugins and the systems behind them.</p>
          <ul className="availability-ways" aria-label="Ways to work together">
            {ways.map((way) => <li key={way}>{way}</li>)}
          </ul>
        </div>
      </div>

      <div className="availability-grid">
        <div className="availability-panel">
          <h3>What I can take on</h3>
          <ul className="availability-offers">
            {offers.map(([illustration, title, text]) => (
              <li key={title}><Illustration name={illustration} /><div><strong>{title}</strong><span>{text}</span></div></li>
            ))}
          </ul>
        </div>
        <div className="availability-panel">
          <h3>How I work</h3>
          <ul className="availability-principles">
            {principles.map(([illustration, title, text]) => (
              <li key={title}><Illustration name={illustration} /><div><strong>{title}</strong><span>{text}</span></div></li>
            ))}
          </ul>
          <p className="availability-proof">Every point above is backed by a live case study in Projects.</p>
        </div>
      </div>

      {testimonials.length > 0 && (
        <div className="testimonials" aria-labelledby="testimonials-title">
          <h3 id="testimonials-title">Kind words</h3>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <figure className="testimonial" key={item.name + item.quote.slice(0, 20)}>
                <blockquote>“{item.quote}”</blockquote>
                <figcaption><strong>{item.name}</strong><span>{[item.role, item.company].filter(Boolean).join(", ")}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      <div className="availability-actions">
        <a className="contact-pill" href="#contact" data-portrait-contact><SilkButtonBackground />Start a project</a>
        <a className="outline-pill" href={profile.resume} target="_blank" rel="noreferrer"><FiDownload aria-hidden="true" /> Download resume</a>
        <span className="availability-location">Based in Nagpur, India · IST (UTC+5:30)</span>
      </div>
    </section>
  );
}

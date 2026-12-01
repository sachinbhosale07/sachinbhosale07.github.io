import React, { useEffect, useState } from "react";
import { FiCalendar, FiCheck, FiCopy } from "react-icons/fi";
import { localCalendarDate, previewDateShortcode } from "../playground/dates";

export default function DatePlayground() {
  const [kind, setKind] = useState("year");
  const [date, setDate] = useState(() => localCalendarDate());
  const [target, setTarget] = useState(() => `${new Date().getFullYear()}-12-31`);
  const [copied, setCopied] = useState("");
  const preview = previewDateShortcode(kind, date, target);
  useEffect(() => setCopied(""), [kind, date, target]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(preview.shortcode);
      setCopied("Copied to clipboard");
    } catch {
      setCopied("Select the shortcode above to copy it manually.");
    }
  }
  return (
    <section className="date-playground section-space" id="playground" aria-labelledby="playground-title">
      <div className="playground-intro">
        <div>
          <p className="eyebrow">A small tool. Try it for yourself.</p>
          <h2 className="display-title silver" id="playground-title" tabIndex="-1">Dates that<br /><span>keep up.</span></h2>
          <p>One of my custom WordPress plugins turns shortcodes into useful dates. Change the date and watch the output follow.</p>
        </div>
        <div className="playground-brand"><span aria-hidden="true"><FiCalendar /></span><div>Dynamic SEO Dates<small>Custom WordPress plugin</small></div></div>
      </div>
      <div className="playground-shell">
        <div className="playground-controls">
          <p className="eyebrow">Dynamic SEO Dates · Playground</p>
          <label htmlFor="shortcode-kind">Choose a shortcode</label>
          <select id="shortcode-kind" value={kind} onChange={(event) => setKind(event.target.value)}>
            <option value="year">Current year</option><option value="nyear">Next year</option>
            <option value="month">Month name</option><option value="date">Full date</option>
            <option value="weekday">Day of the week</option><option value="blackfriday">Black Friday</option>
            <option value="daysuntil">Days until a milestone</option>
          </select>
          <label htmlFor="preview-date">Preview date</label>
          <input id="preview-date" type="date" min="1900-01-01" max="2100-12-31" value={date} onChange={(event) => setDate(event.target.value)} />
          {kind === "daysuntil" && <><label htmlFor="target-date">Milestone date</label><input id="target-date" type="date" min="1900-01-01" max="2100-12-31" value={target} onChange={(event) => setTarget(event.target.value)} /></>}
          <div className="shortcode-line"><code>{preview?.shortcode || "Choose a valid date"}</code><button type="button" onClick={copy} disabled={!preview} aria-label="Copy shortcode">{copied === "Copied to clipboard" ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}</button></div>
          <span className="copy-feedback" role="status">{copied}</span>
        </div>
        <div className="playground-result" aria-live="polite" aria-atomic="true">
          <p className="eyebrow">Rendered output</p>
          <output className={["date", "blackfriday", "month", "weekday"].includes(kind) ? "long-output" : ""}>{preview?.value || "—"}</output>
          <p className="preview-example">{preview?.example || "Choose a valid preview date to continue."}</p>
          <span>The content changes. Your shortcode stays the same.</span>
        </div>
      </div>
      <p className="playground-note">Browser demonstration of selected plugin shortcodes. In WordPress, dates use the site's timezone and date settings.</p>
      <a className="playground-contact" href="#contact">Have a repetitive task of your own? Let's build a tool for it.</a>
    </section>
  );
}

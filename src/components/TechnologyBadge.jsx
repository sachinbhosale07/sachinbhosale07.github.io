import React from "react";
import { SiNextdotjs, SiTypescript, SiSupabase, SiWordpress, SiPhp, SiPostgresql, SiJest, SiGithubactions, SiVercel, SiCloudflare, SiHtml5, SiCss3, SiReact, SiJavascript, SiNodedotjs, SiMysql, SiNginx, SiRedis, SiComposer } from "react-icons/si";
import Illustration from "./Illustration";

const technologies = {
  "Next.js": [SiNextdotjs, "#eef0f5"],
  TypeScript: [SiTypescript, "#63aff1"],
  Supabase: [SiSupabase, "#68dfae"],
  "Supabase Auth": [SiSupabase, "#68dfae"],
  WordPress: [SiWordpress, "#78bbd9"],
  "WordPress REST API": [SiWordpress, "#78bbd9"],
  PHP: [SiPhp, "#adb6f4"],
  PostgreSQL: [SiPostgresql, "#8cb5df"],
  React: [SiReact, "#7dd3ed"],
  JavaScript: [SiJavascript, "#e8d467"],
  "Node.js": [SiNodedotjs, "#a2cf83"],
  Jest: [SiJest, "#ed9db8"],
  "GitHub Actions": [SiGithubactions, "#91b9f4"],
  Vercel: [SiVercel, "#eef0f5"],
  "Cloudflare Pages": [SiCloudflare, "#f8b66f"],
  "Semantic HTML": [SiHtml5, "#eea887"],
  HTML: [SiHtml5, "#eea887"],
  "Responsive CSS": [SiCss3, "#8fb9f3"],
  CSS: [SiCss3, "#8fb9f3"],
  "Vibe coding": ["ai"],
  "Technical SEO": ["seo"],
  "Row-level security": ["database"],
  Vitest: ["testing"],
  Playwright: ["testing"],
  "Keyboard UX": ["interface"],
  "Reusable components": ["app"],
  MySQL: [SiMysql, "#8cb5df"],
  Nginx: [SiNginx, "#8fd19e"],
  Redis: [SiRedis, "#ee8f86"],
  Cloudflare: [SiCloudflare, "#f8b66f"],
  Composer: [SiComposer, "#c9b48f"],
  "PHP 8": [SiPhp, "#adb6f4"],
  "WP-CLI": ["agent"],
  "Provider APIs": ["pipeline"],
  Firecrawl: ["pipeline"],
  "LLM APIs": ["ai"],
  "Human review": ["testing"],
  MCP: ["agent"],
  "Claude Code": ["agent"],
  Sitemaps: ["api"],
  "Rank Math": ["seo"],
  "Custom plugin": ["plugin"],
  Kadence: ["interface"],
  Accessibility: ["interface"],
};

export default function TechnologyBadge({ name }) {
  const [Icon, color] = technologies[name] || ["app"];
  return <span className="technology-badge">{typeof Icon === "string" ? <Illustration name={Icon} /> : <Icon aria-hidden="true" style={{ "--technology-color": color }} />}<span>{name}</span></span>;
}

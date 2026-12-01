import React from "react";
import { SiNextdotjs, SiTypescript, SiSupabase, SiWordpress, SiPhp, SiPostgresql, SiJest, SiGithubactions, SiVercel, SiCloudflare, SiHtml5, SiCss3, SiReact, SiJavascript, SiNodedotjs, SiMysql, SiNginx, SiRedis, SiComposer } from "react-icons/si";
import { FiCode, FiCpu, FiSearch, FiShield, FiCheckCircle, FiMonitor, FiGrid, FiLayout, FiRefreshCw, FiTerminal, FiGlobe, FiTrendingUp, FiPackage, FiUserCheck } from "react-icons/fi";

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
  "Vibe coding": [FiCpu, "#d6b3ff"],
  "Technical SEO": [FiSearch, "#b5dec9"],
  "Row-level security": [FiShield, "#b5dec9"],
  Vitest: [FiCheckCircle, "#b5dec9"],
  Playwright: [FiMonitor, "#d6b3ff"],
  "Keyboard UX": [FiGrid, "#d6b3ff"],
  "Reusable components": [FiLayout, "#b5dec9"],
  MySQL: [SiMysql, "#8cb5df"],
  Nginx: [SiNginx, "#8fd19e"],
  Redis: [SiRedis, "#ee8f86"],
  Cloudflare: [SiCloudflare, "#f8b66f"],
  Composer: [SiComposer, "#c9b48f"],
  "PHP 8": [SiPhp, "#adb6f4"],
  "WP-CLI": [FiTerminal, "#78bbd9"],
  "Provider APIs": [FiRefreshCw, "#d6b3ff"],
  Firecrawl: [FiGlobe, "#f8b66f"],
  "LLM APIs": [FiCpu, "#d6b3ff"],
  "Human review": [FiUserCheck, "#b5dec9"],
  MCP: [FiCpu, "#d6b3ff"],
  "Claude Code": [FiTerminal, "#e8b48f"],
  Sitemaps: [FiGlobe, "#b5dec9"],
  "Rank Math": [FiTrendingUp, "#adb6f4"],
  "Custom plugin": [FiPackage, "#d6b3ff"],
  Kadence: [FiLayout, "#8fb9f3"],
  Accessibility: [FiGrid, "#d6b3ff"],
};

export default function TechnologyBadge({ name }) {
  const [Icon, color] = technologies[name] || [FiCode, "#b9b4ca"];
  return <span className="technology-badge"><Icon aria-hidden="true" style={{ "--technology-color": color }} /><span>{name}</span></span>;
}

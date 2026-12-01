export const capabilities = [
  {
    id: "apis", title: "CMS & API integration", icon: "api",
    tools: ["WordPress REST API", "PHP", "Next.js"],
    description: "Connect editorial content to usable frontends, with CMS-managed redirects and publishing workflows.",
    project: "affdude", evidence: "See API work in AFFDude",
  },
  {
    id: "databases", title: "Databases & access control", icon: "database",
    tools: ["PostgreSQL", "Supabase Auth", "Row-level security"],
    description: "Structure application data and scope access by gym, staff role and member account.",
    project: "fitness-buddy", evidence: "See secure data work in My Fitness Buddy",
  },
  {
    id: "saas", title: "SaaS workflows", icon: "app",
    tools: ["Next.js", "TypeScript", "Supabase"],
    description: "Build practical membership, renewal, invoicing and reporting workflows around daily operations.",
    project: "fitness-buddy", evidence: "See SaaS workflows in My Fitness Buddy",
  },
  {
    id: "testing", title: "Automated testing", icon: "testing",
    tools: ["Jest", "Vitest", "Playwright"],
    description: "Check business logic, database behavior and browser interactions, including error paths and regressions.",
    project: "fitness-buddy", evidence: "See testing work in My Fitness Buddy",
  },
  {
    id: "delivery", title: "CI/CD & deployment", icon: "delivery",
    tools: ["GitHub Actions", "Vercel", "Cloudflare Pages"],
    description: "Use versioned releases and build checks to move a working project from development to deployment.",
    href: "https://github.com/sachinbhosale07/sachinbhosale07.github.io/actions",
    evidence: "View this portfolio's build pipeline",
  },
  {
    id: "accessibility", title: "Accessible, responsive UI", icon: "interface",
    tools: ["Semantic HTML", "Keyboard UX", "Responsive CSS"],
    description: "Refine layouts, focus states and controls so the same experience works with a keyboard or a small screen.",
    project: "esimtweaks", evidence: "See responsive UI work in eSIMTweaks",
  },
];

const asset = (name) => `${process.env.PUBLIC_URL}/covers/${name}.webp`;

export const projectFilters = ["Featured", "All work", "WordPress", "Headless", "Web apps", "Plugins"];

export const caseStudies = [
  {
    id: "fitness-buddy", name: "My Fitness Buddy", category: "Gym management app", status: "Pilot", featured: true,
    groups: ["Web apps"], stack: ["Next.js", "TypeScript", "Supabase"],
    description: "Memberships, renewals, staff roles and everyday gym operations in one workspace.",
    role: "Application development, interface refinement & testing",
    problem: "Gym teams need a clear view of memberships, payments and renewals, with different access for owners, receptionists, trainers and members.",
    built: ["A gym dashboard with member search, enrollment and renewal workflows.", "Invoices, payment records, printable receipts and reporting.", "Role-based access, staff workflows and a private member portal."],
    engineering: [
      { title: "Data & access", detail: "PostgreSQL migrations, Supabase Auth and row-level security scope records to the active gym and the user's role. Owners, receptionists, trainers and members have different access." },
      { title: "Testing & delivery", detail: "Vitest and Playwright support unit, database and browser checks. The application is deployed on Vercel for a controlled pilot, with public launch setup still in progress." },
    ],
    outcome: "Deployed for a controlled pilot. Public onboarding and the commercial launch are still in preparation.",
    url: "https://my-fitness-buddy-kappa.vercel.app/", linkLabel: "View pilot site",
  },
  {
    id: "affdude", name: "AFFDude", category: "Affiliate intelligence directory", status: "Live", featured: true,
    groups: ["WordPress", "Headless"], stack: ["Next.js", "WordPress", "Technical SEO"],
    description: "A searchable publishing platform for programs, networks, tools and deals.",
    role: "Headless WordPress integration, frontend development & technical SEO",
    problem: "A large mix of listings and editorial content needs useful discovery, consistent templates and a dependable path from WordPress editing to the public site.",
    built: ["Search and content discovery across the directory and editorial pages.", "Reusable review and deal layouts, filters and responsive interfaces.", "Frontend integration for CMS redirects, canonical URLs and sitemap controls."],
    engineering: [
      { title: "CMS integration", detail: "WordPress REST API content feeds a Next.js frontend. Published content and CMS-managed redirects need to stay consistent with public URLs, canonicals and sitemap rules." },
    ],
    outcome: "Published site with working discovery and CMS-managed redirects. Refinements cover both desktop and mobile layouts.",
    url: "https://affdude.com/", linkLabel: "Visit website", comparison: true,
  },
  {
    id: "seller-tools-hub", name: "Seller Tools Hub", category: "Seller tools & comparisons", status: "In development", featured: true,
    groups: ["WordPress", "Headless"], stack: ["Next.js", "WordPress", "TypeScript"],
    description: "Tool profiles, comparisons, calculators and coupons for an informed seller stack.",
    role: "Frontend development, WordPress integration & quality checks",
    problem: "Sellers need to compare tools and offers without losing the editorial context. Editors need to manage that information in one place.",
    built: ["A headless directory with tool profiles, comparison pages and calculators.", "Coupon and affiliate-link components with consistent placement.", "Reusable publishing templates, share images and responsive layouts."],
    outcome: "The newer implementation is verified in a local production build. Production configuration and release preparation remain in progress.",
  },
  {
    id: "esimtweaks", name: "eSIMTweaks", category: "Headless travel publishing", status: "In development", featured: true,
    groups: ["WordPress", "Headless"], stack: ["Next.js", "WordPress", "Reusable components"],
    description: "Review components, useful comparisons and coupon interactions for travel content.",
    role: "Headless frontend development, review components & responsive QA",
    problem: "Reviews and destination guides need a consistent presentation, readable comparisons and coupon controls that also work on small phones.",
    built: ["Reusable review summaries, pros-and-cons lists and comparison charts.", "Coupon-copy controls, expandable reviews and dismissible deal bars.", "Consistent article cards across search, archives and related content."],
    engineering: [
      { title: "Responsive interaction checks", detail: "Review blocks were checked at desktop and narrow-phone widths. Refinements include keyboard-operable dismiss controls, larger tap targets, clearer charts and coupon-copy feedback that recovers after repeated use." },
    ],
    outcome: "The headless rebuild shown in this case study is a development version, with component checks across desktop and phone widths.",
    url: "https://esimtweaks.com/", linkLabel: "View current website",
  },
  {
    id: "affmashup", name: "AFFMashup", category: "Affiliate events & community", status: "Live", featured: true,
    groups: ["Web apps"], stack: ["Event discovery", "Responsive UI", "Technical SEO"],
    description: "Affiliate conferences, side events and useful planning tools in one place.",
    role: "Website development, event discovery & responsive interfaces",
    problem: "Conference and side-event information is spread across calendars and organizers, making it harder to plan a useful week.",
    built: ["Searchable events with city, country and organizer navigation.", "Calendar and side-event discovery around the main conferences.", "Comparison and planning tools with clear event detail pages."],
    outcome: "Live initiative by AFFMaven × AFFINCO Group, with public event and community pages.",
    url: "https://affmashup.com/", linkLabel: "Visit AFFMashup",
  },
  {
    id: "dynamic-dates", name: "Dynamic SEO Dates", category: "Custom WordPress plugin", status: "Built",
    groups: ["WordPress", "Plugins"], stack: ["PHP", "Gutenberg", "WordPress"],
    description: "Server-rendered date shortcodes and editor tools that reduce repetitive content updates.",
    role: "Plugin development & Block Editor tools",
    problem: "Dates in evergreen content and SEO fields become repetitive maintenance work when they are written by hand.",
    built: ["Date, year, month, age, countdown and event shortcodes.", "Server-rendered output using the WordPress site's date and timezone settings.", "Block Editor tools and a shortcode reference inside WordPress."],
    outcome: "A working plugin with a small browser playground below. The playground demonstrates selected shortcode behavior without needing WordPress.",
    demo: true,
  },
  ...[
    ["affinco", "Affinco", "Company website", "Development and ongoing care for the agency I work with.", "https://affinco.com/"],
    ["affmaven", "AFFMaven", "Publishing website", "WordPress development, technical SEO and ongoing publishing support.", "https://affmaven.com/"],
    ["affninja", "AFFNinja", "Publishing website", "Practical development and maintenance for an affiliate publishing brand.", "https://affninja.com/"],
    ["aimojo", "AIMojo", "AI tools directory", "Development, optimisation and care for a tools discovery platform.", "https://aimojo.io/"],
  ].map(([id, name, category, description, url]) => ({
    id, name, category, description, url, linkLabel: "Visit website", status: "Live", groups: ["WordPress"],
    stack: ["WordPress", "Technical SEO", "Maintenance"], role: "Development, optimisation & ongoing care at Affinco",
    problem: "Busy publishing and marketing websites need useful interfaces, maintainable content workflows and dependable ongoing support.",
    built: ["WordPress layouts and practical content components.", "Technical SEO and performance-focused refinements.", "Ongoing maintenance and responsive interface checks."],
    outcome: "Work delivered as part of the Affinco team. The linked website represents the wider team's ongoing work.",
  })),
].map((project) => ({ ...project, cover: asset(project.id), logo: `${process.env.PUBLIC_URL}/covers/logos/${({ "fitness-buddy": "fitness", "seller-tools-hub": "seller", "dynamic-dates": "dates" })[project.id] || project.id}.png` }));

export function filterCaseStudies(filter) {
  if (filter === "Featured") return caseStudies.filter((project) => project.featured);
  if (filter === "All work") return caseStudies;
  return caseStudies.filter((project) => project.groups.includes(filter));
}

export const earlyProjectCovers = {
  "Spotify Clone": "spotify", iChat: "ichat", AnimeWear: "animewear", "Quiz App": "quiz",
};

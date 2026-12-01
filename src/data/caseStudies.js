const asset = (name) => `${process.env.PUBLIC_URL}/covers/${name}.webp`;

export const projectFilters = ["Featured", "All work", "WordPress", "Headless", "Web apps", "Plugins"];

export const caseStudies = [
  {
    id: "affdigest", name: "AFFDigest", category: "Affiliate network intelligence", status: "Live", featured: true,
    groups: ["WordPress", "Plugins"], stack: ["WordPress", "PHP", "Custom plugin"],
    description: "A directory of affiliate and ad networks where every key fact carries a source and a check date.",
    role: "Lead developer: data model, custom plugin, templates & tools",
    problem: "Affiliate network reviews are often thin or out of date. Readers need facts they can check, and editors need one place to keep those facts current.",
    built: ["A Network Matcher wizard whose match score comes from the same weights as the public rankings.", "Head-to-head comparison pages whose verdicts are assembled from the data, including honest ties.", "Verified payment proofs on reviews, a public data changelog and tracked outbound links."],
    engineering: [
      { title: "Sourced data model", detail: "A custom WordPress plugin with its own tables, post types and taxonomies stores each fact with its source URL, check date and confidence. AI-assisted drafts are reviewed by a person before anything is published." },
      { title: "Private proofs, cached pages", detail: "Payment-proof files stay outside the media library and are only streamed to authorised editors. Pages for logged-out visitors are served from the page cache safely." },
    ],
    outcome: "Live at affdigest.com, tracking 134 affiliate networks and 26 ad networks (December 2026).",
    url: "https://affdigest.com/", linkLabel: "Visit AFFDigest",
  },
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
    id: "esimaddict", name: "eSIMAddict", category: "eSIM price-per-GB comparison", status: "Live", featured: true,
    groups: ["WordPress", "Plugins"], stack: ["WordPress", "PHP 8", "MySQL"],
    description: "Travel eSIM plans ranked on what a gigabyte actually costs.",
    role: "Lead developer: data pipeline, custom plugin & performance",
    problem: "eSIM providers publish plans in different formats and units, so travellers can't easily compare the real cost of data.",
    built: ["A feed pipeline that turns many providers' catalogues into per-country comparisons.", "Price-per-GB rankings in which commission carries no weight.", "Nightly catalogue refreshes and an index gate that keeps thin pages out of search."],
    engineering: [
      { title: "Reliable syncs", detail: "Saved conditional-request state let test runs and failed runs affect the next real sync, and could end a multi-page feed early. Syncs now skip unchanged plans by comparing a content hash instead." },
      { title: "Large catalogues", detail: "Countries with very large catalogues are split into a main file and size-based parts, so pages stay within the size budget." },
      { title: "AI-run deploys", detail: "Production changes ship through an AI agent connected to WordPress over MCP. Files are checksum-verified, linted and backed up before they are written, and the page cache is purged afterwards." },
    ],
    outcome: "Live at esimaddict.com, comparing plans from 114 providers across 240 destinations (December 2026).",
    url: "https://esimaddict.com/", linkLabel: "Visit eSIMAddict",
  },
  {
    id: "esimninja", name: "eSIMNinja", category: "Travel eSIM comparison", status: "Live",
    groups: ["WordPress", "Plugins"], stack: ["WordPress", "PHP", "Provider APIs"],
    description: "Travel eSIM plans and deals compared across countries, providers and networks.",
    role: "Developer: provider integrations, comparison pages & caching",
    problem: "Every eSIM provider shares its plans differently and prices change often. Visitors need current, comparable plans for their destination.",
    built: ["Feed connectors for many providers, including signed APIs and online-store catalogues.", "Comparison pages for each provider in each country.", "Price history for every plan, with permanent redirects when provider names are corrected."],
    engineering: [
      { title: "Concurrency & caching", detail: "Overlapping syncs created duplicate plans, so a database lock now allows only one sync at a time. A session opened while rendering pages was blocking the page cache and was removed." },
    ],
    outcome: "Live at esimninja.com, listing 34,252 plans (December 2026).",
    url: "https://esimninja.com/", linkLabel: "Visit eSIMNinja",
  },
  {
    id: "hostingscale", name: "HostingScale", category: "Hosting comparison platform", status: "Live", featured: true,
    groups: ["WordPress", "Plugins"], stack: ["WordPress", "PHP", "Kadence"],
    description: "Web hosting compared on computed scores, renewal prices and verified coupons.",
    role: "Developer: platform plugin, templates & hosting advisor",
    problem: "Hosting deals often hide the renewal price and many rankings are never explained. Visitors need comparisons they can trust.",
    built: ["A custom platform plugin with dedicated templates for providers, plans, rankings and coupons.", "A hosting advisor that ranks real plans with fixed rules, with optional AI explanations.", "A renewal-price report with CSV export, and rankings that keep their score breakdown."],
    engineering: [
      { title: "No invented data", detail: "When a value is missing, the page shows a dash or \"not yet scored\" instead of a guess." },
      { title: "Safe launch", detail: "Affiliate links saved as full local addresses would have broken on the live domain, so they are now stored relative to the site. One cache-purge helper works across several cache plugins." },
    ],
    outcome: "Live at hostingscale.com.",
    url: "https://hostingscale.com/", linkLabel: "Visit HostingScale",
  },
  {
    id: "proxymojo", name: "ProxyMojo", category: "Proxy & privacy tools directory", status: "Live", featured: true,
    groups: ["WordPress", "Plugins"], stack: ["WordPress", "PHP", "Accessibility"],
    description: "Proxy providers, VPNs and privacy tools compared on sourced prices and recorded specifications.",
    role: "Developer: directory plugin, data rules & accessibility",
    problem: "Proxy prices are hard to compare because providers advertise bulk \"from\" prices. Visitors need the price of the smallest plan they can actually buy.",
    built: ["Provider profiles whose offerings and prices are approved before they are published.", "Review checks, an indexability gate and dedicated sitemaps.", "Glossary and legal pages built on the same templates."],
    engineering: [
      { title: "Honest prices", detail: "The entry price is always the smallest plan you can buy. About 15 profiles were corrected to follow that rule." },
      { title: "Accessibility & SEO", detail: "Colour-contrast failures went from 15 to 0, and archive pages that had empty meta descriptions now have one." },
    ],
    outcome: "Live at proxymojo.com, comparing 76 providers and tools (December 2026).",
    url: "https://proxymojo.com/", linkLabel: "Visit ProxyMojo",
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

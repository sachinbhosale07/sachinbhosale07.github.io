# Sachin Bhosale — Portfolio

Personal portfolio built with React and Tailwind CSS, with a custom interactive
WebGL portrait and a layout adapted from the supplied Living Portrait reference.

Live site: https://sachinbhosale07.github.io/

This is the primary source repository for the portfolio. The previous
`react-portfolio` GitHub Pages address redirects visitors here.

## Development

```bash
npm ci
npm start       # dev server at http://localhost:3000
npm test -- --watchAll=false --runInBand
npm run check:assets
npm run build   # production build in ./build
```

## Deployment

Every push to `main` builds the app and deploys it to GitHub Pages via
`.github/workflows/deploy.yml`. In the repository settings, set
**Pages → Build and deployment → Source** to **GitHub Actions**.

Pull requests and `redesign/**` branches run asset validation, behavior tests,
and the production build. Relative asset URLs work at the root and on preview hosts.

## Updating content

- Profile, jobs, work sites, projects and skills: `src/data/portfolio.js`
- Featured projects, case studies, release statuses and filters: `src/data/caseStudies.js`
- Skills, tooling and project evidence: `src/data/capabilities.js`; the Skills section opens the existing case-study dialogs.
- Date shortcode behavior: `src/playground/dates.js`; its browser UI is `src/components/DatePlayground.jsx`
- New page layout and section copy: `src/components/Portfolio.jsx`
- Visual tokens and responsive layout: `src/index.css`
- Screenshots: `src/asset/work/` (company sites) and `src/asset/projects/`
- Resume: edit `resume/resume.html`, then run `node resume/build-pdf.js` to
  regenerate `public/Sachin-Bhosale-Resume.pdf`

## Portrait and motion

The portrait uses 59 whole-face WebP states, including sixteen gaze directions.
`src/portrait/manifest.json` is the asset inventory. `states.js` defines facial
hit regions and action sequences; `mesh.js` implements bounded deformation;
`engine.js` handles loading, animation, pointer capture and resource cleanup.

Move the pointer to wake the portrait and follow its gaze. Tap facial regions
for reactions, tap the headwrap to change its accent, or drag gently to stretch.
When focused, Enter changes color, Space plays an expression and Escape resets.
Idle expressions run after 30–45 seconds without input. Contact links trigger
a friendly reaction. Touch scroll gestures are preserved.

The Motion toggle persists locally. Device reduced-motion preference takes
priority. WebGL failure shows the static portrait; rendering pauses when the
portrait is offscreen or the document is hidden. Text and navigation do not
depend on the animation engine.

## Generated media

All 14 project previews use matching 1200×630 covers under `public/covers/`.
Each uses a different niche illustration, with a WebP for the page and a JPEG
for sharing. The generator rejects repeated illustrations. Actual website icons are
preserved in `public/covers/logos/`; early projects link to GitHub and use the
GitHub favicon. These are portfolio illustrations, not screenshots of the products.
Run `npm run build:covers` to rebuild them from the retained artwork and logos.
Artwork prompts and logo sources are recorded in `asset-sources/project-cover-prompts.json`
and `asset-sources/project-covers.json`. Additional niche-specific artwork prompts
are in `asset-sources/unique-cover-prompts.json`.

Featured projects open native, keyboard-accessible case-study dialogs. Release
statuses deliberately distinguish the Fitness Buddy pilot, development builds,
and live sites. The AFFDude comparison uses recorded before/after component
captures from 24 November 2026; it does not claim a change in the editorial score.
The date playground demonstrates a subset of the original plugin's real
shortcodes in the browser. It does not call WordPress or execute PHP.

`public/portrait/*.webp` and `public/art/*.webp` are the production media.
Whole portrait frames were generated with built-in Imagegen from the user's
existing photo. Prompt records are in `asset-sources/`. Independently generated
frames can vary slightly; alpha-bound registration reduces crop and size jumps.

Full-resolution PNG masters are retained locally under `asset-sources/masters/`
and excluded from Git and the public build. They are not needed to build or
deploy the site. With masters present, `npm run prepare:assets` normalizes the
portrait canvas and produces compressed WebP siblings. `npm run build:brand`
rebuilds the initials icons and 1200×630 social preview from the prepared master.

## Contact

The form retains the existing Getform endpoint. It prevents duplicate pending
submissions, reports success only after a successful response, preserves drafts
on errors and provides direct email as a fallback. Automated tests mock requests
and never send a real message. Verify actual endpoint delivery separately.

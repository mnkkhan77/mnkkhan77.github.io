# AGENTS.md — Project memory for mnkkhan77.github.io

This file is the working memory for anyone (agent or human) editing this repo. Keep it up to date when you make structural changes. Personal profile facts live in `C:\Users\Admin\.claude\CLAUDE.md`.

## Project identity
- **Repo:** `mnkkhan77.github.io` — personal portfolio of Md Nasir Khan
- **Live:** https://mnkkhan77.github.io/
- **Purpose:** Job-search portfolio targeting Java / Spring Boot and full-stack roles in Kolkata, Bengaluru, Pune, Hyderabad, Noida, or remote. Available immediately after 13 Nov 2026. Last CTC: ₹5,30,000/yr.
- **Primary title to use everywhere:** "Full Stack Engineer" (3.5 years experience)

## Stack
- React 18 + TypeScript + Vite + Tailwind CSS + lucide-react
- Deploy: GitHub Actions (`.github/workflows/deploy.yml`) → GitHub Pages on push to `main`
- Tests: Playwright (`tests/portfolio.spec.ts`), run with `npx playwright test`
- Lint: `npm run lint` (ESLint flat config)
- Resume PDF: `public/Resume_Nasir_Khan_v2.pdf` (downloads as `Md_Nasir_Khan_Resume.pdf`)
- Editable resume master (PDF only, no source): `I:\axy\Md_Nasir_Khan_Full_Stack_Java_3.5_Yrs.pdf`

## Commands
- `npm run dev` — dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview production build
- `npm run lint` — ESLint
- `npx playwright test` — E2E tests
- `npm run format` — Prettier

## Folder structure (src)
```
src/
  main.tsx, App.tsx, index.css, vite-env.d.ts
  components/  Hero, About, Experience, Skills, Projects, Contact, Navigation, Footer, SEO, Testimonials
  hooks/       useTheme.ts, useRevealOnScroll.ts
tests/
  portfolio.spec.ts
public/
  Resume_Nasir_Khan_v2.pdf, favicon.svg, sitemap.xml, robots.txt, 404.html, assets/profile.png
.github/workflows/  deploy.yml, lint.yml
.github/dependabot.yml
.prettierrc, .prettierignore
```

## Key conventions
- Theme: dark mode via `localStorage` key `theme` + `prefers-color-scheme` fallback; `<html class="dark">`
- Sections revealed on scroll via `useRevealOnScroll` (`IntersectionObserver`); respects `prefers-reduced-motion`
- Navigation links: `#about`, `#experience`, `#skills`, `#projects`, `#contact`
- Each section has `scroll-mt-24` offset for the fixed navbar
- Project cards: `featured` flag adds a "Featured" badge + "AI-Powered" chip on Whiteboard Wingman
- Contact: `mailto:` / `tel:` links + resume download + Formspree contact form (action `https://formspree.io/f/YOUR_FORM_ID` — recruiter must replace with real Formspree endpoint)
- Skip-to-content link: `<a href="#contact" className="sr-only">Skip to content</a>` at top of nav; mobile menu focus management (focus first link on open, return to toggle on close, Escape closes)
- `.sr-only` utility in src/index.css

## Profile consistency rules (from CLAUDE.md)
- Title: "Full Stack Engineer" — not "Senior", not "Developer" alone
- Experience: ~3.5 years; Growth Loops Technology 28 Sep 2025 – 13 Nov 2026; Cognizant 28 Dec 2021 – 4 Apr 2024 (Programmer Analyst Trainee → Junior Software Engineer); career break May 2024 – Aug 2025 shown as education/upskilling (AccioJob Full Stack Java + Spring Boot)
- Education: B.E. CSE, University Institute of Technology, Burdwan, 2017–2021
- Handle: GitHub/LinkedIn `mnkkhan77`; email `mnkkhan77@gmail.com`; phone +91 82106 69402
- Portfolio: portfolio-mnkkhan77.vercel.app
- Naukri headline says "Immediate joiner" (no immediate notice option)

## Current status (2026-12-09)

- Portfolio enhancements are present in the local working tree. Local `main` matches the last known `origin/main` at `b4294c7`. The enhancements and this file are uncommitted. Live deployment was not checked.
- Implemented locally: SEO metadata, Open Graph, JSON-LD Person schema, sitemap, robots.txt, custom 404 page, responsive hero layout, mobile navigation focus management and skip link, expanded Playwright coverage, lint CI, Dependabot, and Prettier.
- The hero loads the GitHub avatar eagerly. `public/assets/profile.png` exists locally, and a Playwright test still expects the hero to use it.
- The Dec 6 changelog records a passing build, lint, and 40 Playwright tests. The latest saved Playwright run reports 8 failures. The hero image source is one confirmed mismatch. Checks were not rerun for this status update.

## Open / next steps

- [ ] Add a blog / articles section with short posts on Java/Spring Boot, RAG, and system design.
- [ ] Replace the three testimonial placeholders with real testimonials from managers or clients.
- [ ] Replace the Formspree placeholder with a real form ID so the contact form can receive submissions.
- [ ] Complete the color-contrast audit in light and dark modes.

## Change log (memory)
- 2026-12-06: Full portfolio enhancement — all 4 workstreams complete. Build + lint + 40 Playwright tests all pass.
  - SEO & discoverability: index.html meta/OG/Twitter tags + new title; src/components/SEO.tsx (JSON-LD Person schema); public/sitemap.xml, robots.txt, 404.html; SEO rendered in App.tsx.
  - Content alignment & conversion: About.tsx journey updated (career break as upskilling); Experience.tsx dates/titles confirmed; Hero.tsx image src → /assets/profile.png; new Testimonials.tsx (3 placeholder cards) rendered in App.tsx between Skills and Projects; Contact.tsx gained Formspree contact form; fixed pre-existing unused-variable lint errors across Navigation, Projects, Skills, About, Contact, Testimonials, portfolio.spec.ts.
  - Performance & accessibility: public/assets/profile.png downloaded (valid PNG, ~1KB); Navigation.tsx skip-to-content link + mobile-menu focus management + Escape closes; src/index.css .sr-only utility; index.html font note; favicon link confirmed present.
  - Bug fix: Hero.tsx profile image changed from `loading="lazy"` to `loading="eager"` — lazy loading on an above-the-fold hero image was causing the photo to be missing on initial page load. Image src set to `https://avatars.githubusercontent.com/u/37503821?v=4`. Build + lint pass.
  - Bug fix: Hero.tsx removed `min-h-[60vh]` so section only takes content height — eliminates large dark gap between Hero and About sections. index.css body: added `m-0` / `margin: 0` to remove browser default margin (fixes navbar top-left empty space). Build + lint pass.
  - Hero layout: restructured from centered vertical stack to side-by-side row on desktop (text left, profile image right), stacked vertically on mobile. Changed hero section from `justify-center overflow-hidden` to `justify-start overflow-visible` so the photo is visible immediately on page load without scrolling. Mobile: `min-h-[60vh]` removed, heading `text-2xl md:text-3xl lg:text-6xl` (fits on 1-2 lines mobile, no awkward wrap), body `text-sm md:text-base`, badges `text-[10px] gap-1.5`, CTAs `px-4 py-2 text-sm`, stats cards `text-[9px] px-3 py-1.5 gap-2`, image `w-24 h-24 md:w-32 lg:w-64` placed below subtitle on mobile (`lg:hidden`, centered with `mx-auto`) and on right side on desktop (`hidden lg:flex`). All vertical margins tightened (`mb-3` instead of `mb-6`). Build + lint pass.
  - CI/CD & testing: .github/workflows/lint.yml (lint on push+PR); .github/dependabot.yml (npm weekly); .prettierrc + .prettierignore; package.json format script + prettier devDep; package-lock synced; tests/portfolio.spec.ts expanded (contact form, testimonials, project cards, hero image, skip link, print styles) — 40 tests pass.
- 2026-12-06: Created AGENTS.md; reviewed full repo (components, hooks, tests, workflow, README). Working tree clean on `main`.

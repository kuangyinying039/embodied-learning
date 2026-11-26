# Embodied AI Learning Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a polished, responsive Chinese embodied-AI learning, project-portfolio, and job-search website with all requested modules represented by usable pages and structured sample content.

**Architecture:** Use a Next.js App Router site with TypeScript and Tailwind CSS. Keep content in typed local data modules so routes, knowledge cards, projects, frontier items, jobs, interview questions, and resources can be filtered and linked without a backend. Persist learning progress, favorites, and application tracking in localStorage.

**Tech Stack:** Next.js 15, React, TypeScript, Tailwind CSS, Lucide icons, MDX-ready content conventions, localStorage.

**Spec:** `docs/superpowers/specs/2026-11-24-embodied-ai-learning-platform-design.md`

## Global Constraints

- All requested top-level modules must have navigable pages with real example content.
- Primary audience is Chinese mainland embodied-AI algorithm job seekers; include overseas and English resources.
- Every external job/frontier/resource item includes source URL and verification date.
- First version has no online GPU training, robot remote control, or live classes.
- `npm run build` and type checking must pass.

## Review Focus

- Empty or broken routes: smoke-test all primary navigation URLs.
- Filtering with no matches: show an explicit empty state and recovery action.
- LocalStorage unavailable or malformed: fall back to safe defaults without crashing.
- External links: include source labels, dates, and safe target behavior.
- Mobile layout: verify navigation, cards, tables, and controls at narrow widths.

### Task 1: Scaffold the Next.js application and visual foundation

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`
- Create: `app/layout.tsx`, `app/globals.css`
- Create: `components/site-header.tsx`, `components/site-shell.tsx`, `components/ui.tsx`

- [ ] Create the app metadata, global font stack, color tokens, responsive container, cards, pills, buttons, and header/sidebar navigation.
- [ ] Add the primary navigation paths for home, routes, knowledge, projects, frontier, jobs, and resources.
- [ ] Run `npm install` and `npm run build` to verify the scaffold.

### Task 2: Add typed content models and representative data

**Files:**
- Create: `lib/types.ts`
- Create: `lib/data/routes.ts`, `lib/data/knowledge.ts`, `lib/data/projects.ts`
- Create: `lib/data/frontier.ts`, `lib/data/jobs.ts`, `lib/data/resources.ts`, `lib/data/interview.ts`
- Create: `lib/data/index.ts`

- [ ] Define shared types for routes, articles, projects, frontier items, jobs, resources, and interview questions.
- [ ] Add five learning routes with stages and links.
- [ ] Add representative content for every requested knowledge, project, frontier, job, interview, and resource subsection.
- [ ] Include `sourceUrl`, `sourceName`, and `lastVerified` on external records.

### Task 3: Build the homepage and route/knowledge pages

**Files:**
- Create: `app/page.tsx`
- Create: `app/routes/page.tsx`, `app/routes/[slug]/page.tsx`
- Create: `app/knowledge/page.tsx`, `app/knowledge/[slug]/page.tsx`
- Create: `components/section-heading.tsx`, `components/content-card.tsx`, `components/filter-bar.tsx`

- [ ] Build the homepage hero, route cards, project showcase, frontier feed, job snapshot, and learning-to-offer CTA.
- [ ] Implement route detail pages with stages, prerequisites, projects, and job mappings.
- [ ] Implement knowledge listing/detail pages with topic filters, difficulty, related projects, interview questions, and next steps.
- [ ] Add empty states for filters and missing slugs.

### Task 4: Build project laboratory, frontier radar, and resource navigation

**Files:**
- Create: `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`
- Create: `app/frontier/page.tsx`
- Create: `app/resources/page.tsx`

- [ ] Build project cards and detail pages with environment, hardware, deliverables, evaluation, troubleshooting, README template, and resume wording.
- [ ] Build frontier filters for papers, models, datasets, simulators, repositories, and companies/products.
- [ ] Build resource filters for mainland/overseas and Chinese/English resources.
- [ ] Add external source links and verification labels.

### Task 5: Build the job-search toolkit

**Files:**
- Create: `app/jobs/page.tsx`, `app/skills/page.tsx`, `app/resume/page.tsx`, `app/interview/page.tsx`
- Create: `app/applications/page.tsx`
- Create: `components/application-tracker.tsx`, `lib/use-local-storage.ts`

- [ ] Build job map filters by role family, city, degree, experience, skills, and region.
- [ ] Build skill matrix mapping role requirements to knowledge articles, projects, and interview questions.
- [ ] Build resume/project packaging templates and interview question filters.
- [ ] Implement local application tracker with add/edit/delete/status/date/link/notes and JSON/CSV export.
- [ ] Handle malformed or unavailable localStorage safely.

### Task 6: Add search, favorites, progress, responsive polish, and verification

**Files:**
- Modify: `components/site-header.tsx`, `components/filter-bar.tsx`, relevant pages
- Create: `components/global-search.tsx`, `components/progress-toggle.tsx`
- Create: `README.md`

- [ ] Add client-side global search across routes, knowledge, projects, frontier, jobs, and resources.
- [ ] Add local favorites and route/article/project progress controls.
- [ ] Verify mobile navigation, keyboard focus, contrast, external-link behavior, and empty states.
- [ ] Run `npm run build`, `npm run lint` if configured, and a route smoke test.
- [ ] Document local development, content editing, deployment, and future backend migration.

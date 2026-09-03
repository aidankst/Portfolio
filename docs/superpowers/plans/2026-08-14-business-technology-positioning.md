# Business and Technology Positioning Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reorder and rewrite the existing portfolio so it presents business transformation and hands-on software/ML engineering as two explicit professional tracks.

**Architecture:** Preserve the current React components and visual system. Change the centralized profile/metric/skill-group content, reorder existing section components and navigation items, update section introductions and numbering, and mirror the positioning in the README.

**Tech Stack:** React 19, TypeScript, Vite, Vitest, Testing Library, CSS

## Global Constraints

- Keep all existing visual components, interactions, routes, and section IDs.
- Do not describe the technical track as technology analysis or data analysis.
- Do not invent employment duties, achievements, technologies, or proficiency values.
- Do not add dependencies or deploy, stage, commit, or push changes.

---

### Task 1: Lock the dual-track page contract in tests

**Files:**
- Modify: `src/App.test.tsx`

**Interfaces:**
- Consumes: rendered `App` landmarks, navigation links, headings, and profile text.
- Produces: regression coverage for hero identity, section order, navigation order, and existing interactions.

- [ ] **Step 1: Write failing assertions for the new hero and navigation order**

Update the first test to expect the heading `Connecting business transformation with intelligent systems built for practical impact.`, the text `Business Transformation Analyst · Software Developer & ML Engineer`, and this exact navigation sequence:

```ts
expect(
  within(navigation).getAllByRole('link').map((link) => link.textContent?.trim()),
).toEqual([
  'Experience',
  'Projects',
  'Research & Publications',
  'Expertise',
  'Credentials',
  'Connect',
])
```

- [ ] **Step 2: Add a failing document-order test**

Assert that the `#experience`, `#projects`, and `#research` elements have `Node.DOCUMENT_POSITION_FOLLOWING` in that sequence.

- [ ] **Step 3: Update the mobile-navigation interaction assertion**

Use the new `Research & Publications` link label while preserving the existing open/close behavior assertion.

- [ ] **Step 4: Run the focused test and verify RED**

Run: `npm test -- --run src/App.test.tsx`

Expected: FAIL because the current hero, navigation, and page section order still use the research-first positioning.

---

### Task 2: Implement the page hierarchy and positioning

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/components/layout/SiteHeader.tsx`
- Modify: `src/components/sections/ExperienceSection.tsx`
- Modify: `src/components/sections/ProjectsSection.tsx`
- Modify: `src/components/sections/ResearchSection.tsx`
- Modify: `src/components/sections/ExpertiseSection.tsx`
- Modify: `src/components/sections/CredentialsSection.tsx`
- Modify: `src/content/portfolio.ts`

**Interfaces:**
- Consumes: existing section components, `Profile`, `Metric`, and `SkillGroup` types.
- Produces: an experience-first page, matching navigation, dual-track hero content, balanced facts, and reordered expertise groups.

- [ ] **Step 1: Reorder the page and navigation**

Render sections as `HeroSection`, `ExperienceSection`, `ProjectsSection`, `ResearchSection`, `ExpertiseSection`, and `CredentialsSection`. Set navigation labels/order to Experience, Projects, Research & Publications, Expertise, Credentials.

- [ ] **Step 2: Replace the hero profile and facts**

Use the exact profile and four metric values from `docs/superpowers/specs/2026-08-14-business-technology-positioning-design.md`.

- [ ] **Step 3: Update section numbering and introductions**

Use the exact Experience, Projects, Research & Publications, Expertise & Education, and Credentials copy from the approved design spec.

- [ ] **Step 4: Reorder existing skill groups without changing facts**

Set the array order to Collaboration, Software Development & IT, Programming & Technical, Data Analysis & Visualization, Research Problem-Solving, Languages.

- [ ] **Step 5: Run the focused test and verify GREEN**

Run: `npm test -- --run src/App.test.tsx`

Expected: all portfolio tests PASS.

---

### Task 3: Align the recruiter-facing README

**Files:**
- Modify: `README.md`

**Interfaces:**
- Consumes: approved positioning and unchanged portfolio facts.
- Produces: a repository overview consistent with the rendered site.

- [ ] **Step 1: Rewrite the opening identity and summary**

Use `Business Transformation Analyst · Software Developer & ML Engineer`, describe the two tracks explicitly, and keep all factual role details unchanged.

- [ ] **Step 2: Reorder the content hierarchy**

Place Experience before Selected projects, Research and publications, Core expertise, Education, Selected credentials, and Contact.

- [ ] **Step 3: Check the README for obsolete research-first identity text**

Confirm the opening no longer identifies Kaung Sithu only as a machine-learning researcher and that Capgemini remains the first experience.

---

### Task 4: Verify behavior and presentation

**Files:**
- Modify only if verification reveals a scoped layout regression: `src/styles.css`

**Interfaces:**
- Consumes: completed implementation.
- Produces: passing automated checks and visual evidence at desktop and mobile widths.

- [ ] **Step 1: Run repository checks**

Run: `git diff --check`, `npm test`, `npm run lint`, and `npm run build`.

Expected: all commands exit successfully with no warnings introduced by this change.

- [ ] **Step 2: Start the local Vite preview**

Run: `npm run dev -- --host 127.0.0.1` and retain the reported local URL.

- [ ] **Step 3: Review desktop and mobile layouts**

Check hero headline wrapping, the long dual-role portrait caption, four hero facts, navigation order, section order, and section headings at desktop and mobile widths.

- [ ] **Step 4: Apply only necessary responsive CSS fixes**

If text clips or overlaps, adjust the existing hero caption or metric typography rules without changing the visual design.

- [ ] **Step 5: Re-run checks after any CSS adjustment**

Run: `git diff --check`, `npm test`, `npm run lint`, and `npm run build`.

Expected: all commands exit successfully.

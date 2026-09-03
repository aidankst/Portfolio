# Business and Technology Positioning Design

## Objective

Reframe the portfolio from a machine-learning-research-first presentation into a balanced account of two distinct professional tracks:

- business transformation and operational improvement;
- software development and machine-learning engineering.

The portfolio must not describe the technical track as technology analysis or data analysis. It should present Kaung Sithu as someone who works in both business transformation and hands-on engineering without implying that the two roles are the same discipline.

## Positioning

Use an explicit dual-track identity rather than a generic hybrid title.

- Hero role: `Business Transformation Analyst · Software Developer & ML Engineer`
- Hero eyebrow: `Business transformation · Software engineering · Machine learning`
- Hero headline: `Connecting business transformation with intelligent systems built for practical impact.`
- Hero introduction: `I work across two professional tracks: supporting process improvement and stakeholder-led change in business transformation, while building software, machine-learning systems, and reliable technical solutions.`

This language is intentionally broad enough to cover the existing experience, projects, and research records. It does not invent specific Capgemini assignments or claim that software engineering is part of the current business-transformation role.

## Information Hierarchy

Keep all existing visual components and interaction patterns. Reorder the main page and primary navigation to tell the professional story before presenting supporting technical evidence:

1. Experience
2. Projects
3. Research & Publications
4. Expertise & Education
5. Credentials
6. Connect

The section numbers must follow the new order:

- `01` Experience
- `02` Selected projects
- `03` Research & publications
- `04` Expertise & education
- `05` Credentials

The section IDs remain unchanged so existing anchor links continue to work.

## Hero Facts

Replace the academic-heavy metric strip with four verifiable facts that represent both tracks:

- `05` / `Roles` / `Across business and technology`
- `05` / `Projects` / `Software and ML engineering`
- `05` / `Publications` / `Applied ML research`
- `B.Sc.` / `Computer Science` / `AGH University`

These facts use information already represented in the portfolio. No new achievements or dates are introduced.

## Section Copy

### Experience

- Eyebrow: `Experience`
- Title: `Working across transformation and technology.`
- Description: `Experience spanning business transformation, software and machine-learning research, and operational analysis—connected by practical problem-solving, clearer decisions, and reliable delivery.`

The experience records and their order remain unchanged, with the Capgemini role first.

### Projects

- Eyebrow: `Selected projects`
- Title: `Software and machine learning, built for real needs.`
- Description: `Hands-on engineering across machine learning, databases, and workflow applications—turning technical ideas into useful, dependable systems.`

Project records, links, cards, and the expand/collapse interaction remain unchanged.

### Research & Publications

- Eyebrow: `Research & publications`
- Title: `Applied research grounded in evidence.`
- Description: `Research into reliable, low-latency, and secure machine-learning systems, with a focus on event-based perception and autonomous environments.`

Research cards, publication records, citations, and external links remain unchanged.

### Expertise & Education

- Eyebrow: `Expertise & education`
- Title: `Capabilities across business and engineering.`
- Description: `A computer-science foundation strengthened by business analysis, process improvement, software development, machine learning, and research.`

Reorder the existing skill groups to make transferable business capabilities visible before the technical detail:

1. Collaboration
2. Software Development & IT
3. Programming & Technical
4. Data Analysis & Visualization
5. Research Problem-Solving
6. Languages

Preserve all existing group names, skill facts, and proficiency values; do not add unsupported competencies.

### Credentials

- Eyebrow: `Continued learning`
- Title: `Credentials supporting both sides of the work.`
- Description: `Focused training across analytics, software engineering, visualization, machine learning, and cybersecurity.`

Credential records, links, and the expand/collapse interaction remain unchanged.

## Components and Data Flow

- `src/App.tsx` controls the section order.
- `src/components/layout/SiteHeader.tsx` controls the matching navigation order and label text.
- Section components control section numbering and introductions.
- `src/content/portfolio.ts` remains the source of truth for the profile, hero facts, experience records, projects, publications, credentials, education, and skills.
- `README.md` should mirror the revised dual-track positioning and information order.

No new components, routes, data sources, or dependencies are required.

## Accessibility and Error Handling

- Preserve existing section IDs and anchor behavior.
- Preserve the accessible mobile-navigation labels and close behavior.
- Preserve semantic heading order, ordered lists, external-link safety attributes, and button expansion state.
- Because the change uses static typed content, no new runtime error state is required.

## Verification

Update focused tests to assert:

- the new hero headline and explicit dual-track role;
- Experience appears before Projects and Research in the rendered document;
- primary navigation follows the new order;
- existing experience, publication, project, credential, expertise, and external-link behaviors still work.

Run:

- `git diff --check`
- `npm test`
- `npm run lint`
- `npm run build`

Perform a browser review at desktop and mobile widths to confirm that the longer role caption and revised facts fit without clipping or awkward wrapping.

## Non-goals

- No redesign of the visual system, cards, typography, colors, spacing, or illustrations.
- No new biography facts, achievements, employment duties, technologies, or proficiency claims.
- No changes to project, publication, credential, or experience dates and links.
- No deployment, staging, commit, or push.

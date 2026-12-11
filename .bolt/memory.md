# Project memory

## Product intent & audience

- Redesign of Kristian Frroku's portfolio (repo `6kristian/Portfolio`, deployed at `https://6kristian.github.io/Portfolio/`) into a modern, executive-grade, interactive single-page experience.
- Positioning: **Logistics Operations, Coordination & Dispatch Professional** — explicitly no freight-movement framing ("Let's Move Freight" removed from hero, copy, metadata, footer).
- Audience: recruiters/hiring managers in logistics, dispatch, and ops leadership.
- All personal data is real and preserved: 4 roles (KA Logistics, JK Moving Services, JQL CARGO, Interlane Logistics Inc), education (BSc IT, Mediterranean University of Albania), KPIs ($40K+ weekly gross revenue, $100K+ monthly transactions at 100% accuracy, 99.9% dispatch uptime, 0 missed trips over 6 months), LinkedIn (`linkedin.com/in/kfrroku`), email (`frrokuk2@gmail.com`), clickable phone contact, base Tiranë / remote.
- Sections: Hero + KPI strip, Core Competencies (Bento Grid), Experience timeline, Education, **Credentials/Certifications** (new), Contact (cards + form). Nav anchors: Home, Impact, Capabilities, Experience, Education, Credentials, Contact.
- Credentials data (from user-supplied CV, ~20 items): Management & Strategy Institute (Project Management Essentials, Lean Six Sigma White Belt), Cisco networking/cybersecurity/IT-support track (CCNA Networking 2017, Junior Cybersecurity Analyst, Linux Essentials, Python Essentials 1, Ethical Hacker, IT Customer Support Basics, Hardware/OS Support courses, Intro to Cybersecurity), Harvard CS50x, Microsoft DevOps foundations courses, IBM Data Fundamentals, Google Analytics for Beginners. Grouped by provider with compact "show all" expansion.

## Brand personality & voice

- Executive, confident, precise — inspired by Stripe/Linear/enterprise logistics platforms.
- Operational-leadership tone: metrics-forward, coordination/dispatch/uptime language; avoid freight-carrier phrasing.

## Visual design & UX direction

- Palette: dark slate `#0B1120` hero with subtle architectural grid texture; electric blue `#2563EB` and emerald `#10B981` accents; body transitions to airy light mode.
- Typography: Plus Jakarta Sans + Inter, JetBrains Mono for KPIs/metrics.
- Sticky glassmorphic top nav with scroll-spy, dark/light toggle (persisted), Download CV / Print action.
- Interactions: animated KPI counters; Bento Grid hover elevation with skill pills; vertical timeline with pulsing "current role" node, expandable/filterable highlights, bolded metric callouts.
- Credentials section: provider-grouped cards, collapsed by default with "show all" reveal to keep page scannable.
- Contact: copy-to-clipboard email with toast, LinkedIn button, phone link, availability card; form posts to Formspree endpoint (URL not stored in memory) with `_honey` honeypot, client-side validation, inline success/error feedback (no `alert()`).
- Motion: subtle, fast, GPU-accelerated IntersectionObserver fade-ups; fully responsive; WCAG-compliant contrast in both themes.

## Decisions, constraints & rationale

- Framework: vite-react; JSX + Tailwind, lucide-react icons, `@/` path alias per `.bolt/prompt`.
- Messaging refactor: all freight-centric headlines replaced with operations/coordination/dispatch positioning site-wide; fixed HTML-escaped apostrophe in one heading and a malformed closing tag in desktop nav.
- Download CV button now performs a real download of `Kristian_Frroku.pdf` (PDF already present in project) instead of print-only.
- GitHub Pages hosting path established: Bolt GitHub integration push → Settings → Pages → source GitHub Actions → deploy workflow runs on push to `main`. Added automatic deployment workflow ("Deploy portfolio to GitHub Pages").
- Must build under `/Portfolio/` subpath: relative `./` asset/manifest/sw paths, base path configured.
- PWA/SEO hygiene: manifest rebranded; robots.txt + sitemap.xml pointing to live URLs.
- Target zero console errors; build and type checks pass.

## Open questions & assumptions

- Print stylesheet retained as fallback; confirm whether Print action is still wanted now that direct PDF download exists.
- Assumed toggleable dark/light satisfies "light-mode or toggleable" — confirm preference.
- Timeline highlight details beyond role titles are inferred; verify metrics per role match source data.
- Exact wording/tone of operations-focused hero copy not yet user-approved.
- Credentials section: confirm provider grouping/order (currently by provider, newest issuers grouped; dates range 2017–2026) and whether cert IDs or credential links should be displayed.
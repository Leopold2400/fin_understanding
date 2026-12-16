# Finance & Consulting Academy

A local-first learning app for university students and aspiring analysts. The first release milestone covers the learning and practice experience. All companies and figures are fictional. This is educational material.

## Run the Academy

Open **Academy.html** in a modern desktop browser. This file bundles the code, styles, icons, graphics and fonts. Keep it in the same location and browser for consistent storage. Do not open the development entry point `index.html` directly.

If your browser restricts local files or IndexedDB, serve the repository on a local web server. For example, with Python 3 installed, run `python3 -m http.server 5173 --bind 127.0.0.1 --directory dist` after building, then visit http://127.0.0.1:5173. To serve a fresh checkout without a build, copy Academy.html into an empty folder, run `python3 -m http.server 5173 --bind 127.0.0.1` there and open http://127.0.0.1:5173/Academy.html.

Use **Settings → Export progress** before clearing browsing data or switching file paths, browsers, hosts or ports. Restore with **Restore from a backup**. A confirmed restore replaces the current profile. Progress and notes stay in this browser’s IndexedDB database. Private browsing and some local file policies can make storage temporary or unavailable. The app warns if saving fails. Use one active tab at a time. Backups are plain JSON and include your notes.

## Try a session

1. Start **The three financial statements** on the dashboard. Move the invoice collection slider and compare operating cash flow with profit.
2. Complete both knowledge checks correctly for lesson credit. Incorrect results include a follow-up calculation.
3. Choose a career focus and example currency in Settings. All topics remain open.
4. Use **Practice → Skills diagnostic** for a short starting assessment. Review errors under Performance or select spaced review in Practice.
5. The ten-question daily challenge uses the device’s local calendar day. Your submitted answers resume on that day. Time includes breaks. Ordinary practice saves attempts, but a reload ends the active session.
6. Use Ctrl+K or Cmd+K for search, Tab to move, Enter or Space to activate controls and Escape to dismiss a dialogue or mobile menu.

## Develop and test

Use Node.js 24 LTS and npm. From the repository directory, run the following commands as needed.

```sh
npm ci
npm start
```

The development server opens your browser. `npm run dev` starts it without opening a window. Use Ctrl+C to stop it.

```sh
npm test
npm run build
npm run test:e2e
npm run preview
```

Playwright uses system Chromium at /usr/bin/chromium when present. Otherwise run `npx playwright install chromium` once. The browser suite uses the production build on localhost port 4173. Run the build before the browser tests. Tests cover financial reference values, every generated question variant, scoring, spaced review, browser persistence, backup restoration, responsive navigation and offline interaction after loading.

## Deploy

Build, then publish **only the contents of dist** to a static HTTPS host. For GitHub Pages use a Pages workflow that runs npm ci and npm run build and uploads dist. For Cloudflare Pages use the same build command and select dist as the output directory. No API credentials, server functions or external database are required. The bundle includes inline scripts and styles, so an inline-blocking content security policy needs appropriate hashes. No client-side URL rewrites are needed. A hosted page requires an initial connection. Keep a copy of Academy.html for offline reopening.

## Code map

| Location                               | Responsibility                                                            |
| -------------------------------------- | ------------------------------------------------------------------------- |
| src/main.tsx                           | App navigation, dashboard, learning views, settings and local persistence |
| src/Exercises.tsx                      | Practice filters, input, question checks and explanations                 |
| src/Statement.tsx                      | Interactive credit sale example                                           |
| src/finance/core.ts                    | Independent financial functions                                           |
| src/content/academy.ts                 | Typed lessons, formula entries, questions and career sequences            |
| src/progress.ts                        | Deterministic daily selection, scheduling, scoring and validation         |
| src/Art.tsx and src/style.css          | Original vector artwork and responsive light and dark themes              |
| src/core.test.ts and tests/app.spec.ts | Vitest and Playwright coverage                                            |
| scripts/package.mjs                    | Checks for external resources and packages the offline file with licences |

Source edits go in src. Regenerate Academy.html with npm run build. See [the author guide](AUTHORING.md) for formulas, conventions and content changes.

## Milestones

- **1 · Learning core, ready for review.** 28 short lessons across seven subjects, one per level and subject. 28 generated calculation templates and 28 interpretation questions. Practice, daily challenges, a seven-question diagnostic, track-based ordering, feedback, mastery estimates, achievements, notes, bookmarks, spaced review, backups and formula lookup are functional.
- **2 · Financial modelling lab.** Extend the credit sale example to transaction entry and a full three-statement model. Add guided DCF and LBO workbooks, sensitivity grids, charts, model checks and more accounting, valuation, buyout and M&A content.
- **3 · Curriculum depth.** Reach at least 100 distinct authored questions, expand each syllabus, add six industries of staged cases, new question formats, portfolio and bond calculators, break-even analysis and Monte Carlo.
- **4 · Professional simulations.** Add six analyst roles, deadlines, inboxes, interviews, model error detection, transparent written-answer rubrics, connected companies and role-specific readiness assessments.
- **5 · Adaptive learning.** Expand the recommendations, diagnostic coverage, records and performance visualisations. Calibrate difficulty and mastery against independent reviews.
- **6 · Release checks.** Complete the financial content audit, accessibility review, cross-browser testing, installable PWA and deployment validation.

The modelling workbooks, simulations and other future features have no placeholder navigation. The current course samples each subject. It does not cover the full syllabus yet.

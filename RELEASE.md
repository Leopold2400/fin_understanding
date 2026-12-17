# Finance & Consulting Academy · 1.0.0-rc.2

This release candidate is prepared on `work`. It can run from a single file or from a static directory. The build, audit and packaging commands run locally. They never publish a site, push a branch, create a tag or upload backups.

## Use the Academy

For a personal copy, download **Academy.html** from the `work` branch with GitHub’s **Download raw file** button. Open the downloaded file in a desktop browser. If the browser restricts local storage on file URLs, serve the production build on localhost. Use the same browser profile and address each time.

For an installable copy, run `npm ci`, `npm run build` and `npm run preview`. Open the URL printed by Vite. In **Settings → Offline access**, wait for **Ready offline**. Use **Install app** in a supporting browser or **Add to Home Screen** where offered. Reopen the address while disconnected to check offline access. External background readings require a network connection.

The hosted edition uses relative URLs, including its manifest, icons and service worker. It caches the application files under a versioned key for the current site path. Requests for other paths and external resources pass through. On activation the worker deletes only outdated Academy caches for its own scope. Reopen online to fetch updates. Browser storage eviction can remove offline files or progress.

## Protect study history

Use **Settings → Export progress** before moving between the desktop file and a server, changing browsers or updating a device. A site and a local file have separate storage. Keep JSON backups private. They contain notes and free-text answers. The Academy stores one profile per browser origin, so use a separate origin for unrelated installations and use one tab at a time.

An unreadable profile blocks automatic overwrites. Restore a known good JSON backup from Settings and confirm replacement. A cancelled operation, an invalid file or a failed database write leaves the previous record in place. A successful restore replaces the complete profile, including optional records. Check the confirmation and reload. If storage remains unavailable, export any new work before closing.

## Validation register

The candidate passed 192 Vitest tests and 59 Playwright tests on Chromium 156 for Linux. The browser run included offline reopening from a local server under `/fin_understanding/`. Both editions were packaged and the ZIP contents and SHA-256 checksums verified locally.

| Scope | Evidence | Limits |
| --- | --- | --- |
| 78 lessons and 1,040 bank IDs | [Question register](VALIDATION.csv), lesson and drill reference answers, 20 seeds per prompt, accepted answers, rejected distractors, blanks, option membership and prompt checks | Several prompts have fixed wording. Repeated seeds check grading, they do not increase the number of questions. |
| Phase 9 | The 900 existing register entries are unchanged. Tests check all 560 new standalone numerical results, all 280 new exhibit endpoints, lesson completion, saved questions and an offline 320-pixel layout. | Two topics per subject. Each adds ten distinct bank prompts. |
| 112 exhibits | 572 benchmark values at the reference input. The Python check parses the expressions independently and compares 11,440 computed outputs using 45-digit decimal arithmetic. | The two evaluators share the authored formulas. Agreement verifies evaluation. Economic assumptions need separate review. |
| Three financial statements, DCF and LBO | Reconciliations, debt service, returns and model sensitivity tests. A flat forecast is checked against an independently capitalised perpetuity across 20 capital structures. | See [modelling conventions](AUTHORING.md) for simplified tax, debt, growth and cash timing. |
| Four calculators | Portfolio, bond, break-even and simulation checks, including perfect negative correlation, par pricing, unit rounding and all ten confidence levels | Simulated outcomes depend on a model and seed. |
| Six consulting cases and 18 assignments | Six case references, 36 simulator calculation checks, stage progression, saved work and scoring tests | Recommendations are examples assessed through disclosed criteria. |
| Interviews and error detection | 32 interview prompts across three variants, ten review files and saved assessments | Numerical reference checks and classification tests do not establish interview readiness. |
| Access and storage | Chromium tests for 15 main screens in both themes with axe WCAG 2.0 and 2.1 A/AA tags, mobile keyboard navigation, offline reopening, subpath installation and backup recovery | Automated scans cover the starting state of each screen. They do not establish WCAG conformance. |
| Other browsers | Phase 8 Firefox ESR 153 desktop smoke checks on the hosted and file editions covered navigation and persistence after reload. | Full Firefox and WebKit Playwright suites, physical phone installation and assistive technology review remain open. |

All 75 bank reading destinations matched module IDs in the local OpenStax collection. [Source notes](SOURCES.md) distinguish supporting concepts from assumptions and retrospective references. Direct checks of specialist IFRS, BIS/Basel and valuation materials remain open. This build has no independent professional sign-off.

## Reproduce the checks

Use Node.js 24 LTS, npm and Python 3.10 or later. Python is used only for the decimal cross-check and local archive. Chromium is required for the default browser suite.

```sh
npm ci
# If no system Chromium is available at /usr/bin/chromium
npx playwright install chromium
npm run release:check
npm run release:pack
```

The check verifies the question register, runs the decimal calculation, builds the two editions, runs Vitest and exercises the production application with Playwright. Stop any unrelated server using port 4173 first. The pack step verifies archive contents and writes `release/Academy.html`, a versioned site ZIP and `release/SHA256SUMS`. These local files are ignored by Git. Run `sha256sum -c SHA256SUMS` from that folder on Linux to check both copies.

Use these optional checks with Playwright's browser builds in a compatible environment.

```sh
npx playwright install firefox webkit
ACADEMY_BROWSER=firefox npm run test:e2e
ACADEMY_BROWSER=webkit npm run test:e2e
```

## Before a wider release

1. Review the specialist readings and case judgements with a qualified reviewer. Record the edition, section, evidence and any corrections in SOURCES.md.
2. Run the remaining browser suites. Verify keyboard and screen-reader operation within a timed interview, model tables, a case and a complete quiz. Check installation, upgrade, offline start and backup import on iOS and Android.
3. For an authorised future deployment, serve the extracted site ZIP at one HTTPS path with JavaScript and manifest MIME types. Keep the directory structure intact. Use a short cache lifetime for sw.js and index.html. Verify that the scope matches the directory, install, disconnect and reopen. Keep the prior complete bundle for rollback. This release candidate leaves GitHub Pages disabled.

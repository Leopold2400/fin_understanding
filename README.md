# Finance & Consulting Academy

A local-first learning app for university students and aspiring analysts. Release candidate 1.0.0-rc.2 includes 78 lessons, 1,040 distinct practice questions, six consulting cases, six simulated workdays, eight interview tracks, ten error-detection files, three guided modelling workbooks and four interactive calculators. All companies and figures are fictional. This is educational material.

## Run the Academy

Open **Academy.html** in a modern desktop browser. This file bundles the code, styles, icons, graphics and fonts. Keep it in the same location and browser for consistent storage. Do not open the development entry point `index.html` directly.

If your browser restricts local files or IndexedDB, serve the repository on a local web server. For example, with Python 3 installed, run `python3 -m http.server 5173 --bind 127.0.0.1 --directory dist` after building, then visit http://127.0.0.1:5173. To serve a fresh checkout without a build, copy Academy.html into an empty folder, run `python3 -m http.server 5173 --bind 127.0.0.1` there and open http://127.0.0.1:5173/Academy.html.

Use **Settings → Export progress** before clearing browsing data or switching file paths, browsers, hosts or ports. Restore with **Restore from a backup**. A confirmed restore replaces the current profile. Progress and notes stay in this browser’s IndexedDB database. Private browsing and some local file policies can make storage temporary or unavailable. The app warns if saving fails. Use one active tab at a time. Backups are plain JSON and include your notes, written case responses, simulator drafts and replies, interview answers, error reviews and model inputs.

For offline reopening on a local server, run `npm ci`, `npm run build` and `npm run preview`. Open the URL printed by Vite. Check **Settings → Offline access** for **Ready offline**. Use **Install app** or **Add to Home Screen** if your browser offers it. [Release notes and verification](RELEASE.md) cover the standalone file, installation, backup recovery and known limits.

## Try a session

1. Start **The three financial statements** on the dashboard. Move the invoice collection slider and compare operating cash flow with profit.
2. Complete both knowledge checks correctly for lesson credit. Incorrect results include a follow-up calculation.
3. Choose a career focus and example currency in Settings. All topics remain open.
4. Use **Practice → Skills diagnostic** for two adaptive passes across all seven subjects. Review errors under Performance or select spaced review in Practice.
5. The ten-question daily challenge uses the device’s local calendar day. Your submitted answers resume on that day. Time includes breaks. Ordinary practice saves attempts, but a reload ends the active session.
6. Use Ctrl+K or Cmd+K for search, Tab to move, Enter or Space to activate controls and Escape to dismiss a dialogue or mobile menu.

## Adaptive practice and performance

Start **Today’s practice** from Dashboard or Practice. This five-question session updates after each answer. The suggested first topic includes a reason and a link to the lesson. Repeated mistakes can bring up a prerequisite. Independent answers can lead to more difficult questions. Use **Take diagnostic** for a 14-question assessment mixing calculations and conceptual questions. The second pass depends on your earlier answers in each subject. All modules remain available.

The **Performance** page has four sections.

- **Overview** compares the last 7 or 30 local calendar days with the preceding period. Filter by subject and use the slider to inspect daily accuracy and historical mastery. The study calendar covers the current week and twelve earlier weeks. Click a date or move with the arrow keys. Select a subject below the radar chart to open its breakdown. Question history includes an incorrect-only filter and follow-up practice.
- **Skills** shows each topic, difficulty, next review, evidence for the mastery estimate and patterns in incorrect answers. Reversed signs and likely scale errors are inferred from the submitted values. Other mistakes are grouped by format. Use a lesson or start a five-question session on the topic.
- **Career** shares the career focus in Settings. Each of seven career plans has five competencies covering 15 topics. A competency needs attempts on all three topics, at least six answers in total and two distinct study days. The overall estimate appears after all five competencies have evidence. Interview and simulator results stay separate. These are learning estimates with no independent validation as a measure of job readiness.
- **Records** shows personal bests, professional achievements, topic milestones and current and best interview, simulator and file review scores. Set a weekly goal of one to seven active days here or on the dashboard. The default is three. Weeks begin on Monday.

Earlier backups work without conversion. Existing answers are rescored for mastery under the new rules. Their original correctness, XP and completion records are preserved. Response times and perfect-session awards require new timing and session data recorded by version 0.7. Timing runs from opening a question until submission, including breaks on that question. History before the update is excluded from time averages. The activity calendar and career plans use local data only.

## New lessons

Open **Learning modules → New lessons** to see all 14 additions and your completion count. The same lessons appear in their subject modules. At the end of any lesson, use **Browse questions on this topic** to open its filtered question bank. Existing question selections remain available across filters. Clear the selection to practise a random mix from the current topic.

Each new topic includes two lesson checks, an applied calculation, a true-or-false question and a six-part exhibit. For example, open **Can the business service its debt?** and choose **Browse 10 questions on this topic → Practise full exhibit**. Test both the ability to pay and the lender’s minimum cover. A company with £12m available and £10m due can pay its bills while failing a 1.25× test.

| Subject | Added lessons | Total bank questions |
| --- | --- | ---: |
| Accounting | Prepayments and DuPont analysis | 140 |
| Corporate finance | CAPM and annuity valuation | 170 |
| Private equity | Debt service cover and payment-in-kind interest | 120 |
| M&A | Market concentration and EPS-neutral synergies | 120 |
| Consulting | High-low cost estimation and special-order pricing | 150 |
| Risk | Conditional probability and regression residuals | 170 |
| Markets | Labour participation and the GDP deflator | 170 |

## Question bank and practice

Open **Question bank** to search 1,040 questions across 78 topics. Filter by module, topic, difficulty, format or status. Use the checkboxes to build a custom set across result pages or practise a random mix of up to ten matches. Your selection stays available when you return from a session until you clear it or reload. Each bookmark here saves an individual question. The separate Bookmarks page retains saved lessons.

Expand **Solution and references** to inspect an example, read the explanation or revisit your own attempts. The bank shows an example input of 10. Practice can use different figures. The incorrect filter uses the most recent attempt at that question. Attempts across modes share a history for each question.

The bank includes 78 core calculations, 78 multiple-choice questions, 18 additional exercises, 91 applied calculations, 91 true-or-false checks and 684 exhibit questions. Select **Practise full exhibit** to work through one set of figures and its final decision. Counts exclude numerical variants, case stages and guided workbooks. Open **Practice** for scheduled reviews or sessions by format. [Source coverage and review limits](SOURCES.md) describes the academic readings and pending specialist checks.

Open **Consulting cases** from the sidebar or Practice. Each case takes about 15–20 minutes. Start with Linden Grocers for a retail expansion decision, or use North Firth Power for a discounted investment case. The other cases cover automotive warranty costs, manufacturing capacity, bank credit decisions and software pricing. Each includes a brief, two choices of hypotheses, two requests for evidence, an exhibit, a calculation, an interpretation and a recommendation. Review each stage before continuing. Reopen a case to resume work after a refresh.

Calculations are scored automatically. Compare your written reasoning with the example and assess your recommendation against the three criteria. Defensible alternatives are welcome. Completing a case unlocks Client adviser. You can review previous responses or confirm a restart to replace them. The 20 XP for a correct calculation can be earned once per case.

## Analyst simulator

Choose investment banking, private equity, strategy consulting, risk, corporate finance or asset management. Each role has a separate inbox with three assignments. Try the investment banking valuation first, then consider the same Alder Components bid from the sponsor’s and fund manager’s perspectives. Each assignment includes all the figures needed. The roles share fictional facts and can be completed in any order.

1. Plan the day from 08:30. Read the deadlines and time estimates. Reading and drafting take no simulated time. Asking for optional context advances the clock by 30 minutes. Submitting advances it by the work estimate. A late submission still receives full technical feedback.
2. Enter two figures in the specified units, select an interpretation and write a reply. The draft is saved locally. Submitting locks it. Nothing is emailed.
3. Review both calculations and the factual check. Compare your reply with one possible response and use the three self-review criteria to assess your reasoning. Written recommendations have no automatic score.
4. Open the day review to revisit assignments and recommended lessons. Each new correct check is worth 10 XP, up to 90 XP per role. Submissions count towards activity and streaks. These 54 checks are separate from practice accuracy, mastery and the 1,040 questions. Replay replaces the current replies and self-review after confirmation, keeping your best technical score, XP and activity dates.

## Interview mode

Choose investment banking, private equity, a consulting case, risk management, quantitative finance, commercial awareness, mental maths or financial brainteasers. Each has four original prompts with three sets of figures. Start with **Investment banking** to walk through statement links, working capital, an offer and terminal value.

- Interviews default to untimed. Turn on **Use a countdown** before starting a new round to see per-question targets. Opening the first question or selecting **Next question** starts the clock. It continues across navigation and reloads. Submission stops it while you read feedback. Going over time affects only the pacing summary.
- Enter the requested number and explain your reasoning in writing. Use the units and sign in the prompt. After submission, compare with the worked response and tick the two criteria you addressed. Written responses are self-assessed. The technical score only counts the four calculations.
- Select a question in the final report to revisit feedback, or follow a suggested lesson for a missed calculation. Confirm a replay to replace this round and cycle to the next set of figures. The best score and XP stay saved.

## Error detection

Choose a fictional draft to review. Flag every incorrect line, then calculate the corrected output independently from the original brief. A perfect set of flags earns one point and the calculation earns another. After submission each line shows the explanation, including missed errors and false alarms. Retrying replaces the draft and keeps the best result. The file figures remain the same for comparison.

Both modes save drafts locally. Each technical point earns 10 XP, or 5 with a hint. Replays retain the highest XP for each interview question or review file. Submitted answers contribute to streaks and activity. These modes are separate from the 1,040 practice questions, practice accuracy and lesson mastery.

## Explore the modelling lab

Select **Modelling lab** in the sidebar. Each workbook follows a different decision at Alder Components, a fictional manufacturer. Change a blue input or choose a scenario. The tabs save independent cases, so changing one model will not overwrite another. Reset restores the active workbook’s original inputs. Select a chart period or sensitivity cell by mouse, touch or keyboard to inspect exact values.

1. **Three statements** — compare the base case with Late receipts. Closing cash falls from £17.65m to £4.65m. Net profit stays at £10.65m. Check the equal increase in trade receivables.
2. **DCF valuation** — compare upside and downside operations. Inspect year-end cash flows, WACC, terminal value and the bridge from enterprise to equity value. The sensitivity table holds operating cash flows fixed.
3. **LBO returns** — adjust financing and deal terms. Compare the debt schedule, sponsor IRR and MOIC across the financing presets. Investigate how much exit value relies on a higher multiple.

Use **Guided exercise** to calculate the active case yourself with the results hidden. The answer review explains each step before moving on. Your best percentage without hints is stored separately from practice XP. Each walkthrough ends with an interpretation question. Reloading ends an unfinished walkthrough.

Open **Modelling lab → Calculators** for four additional tools. Each saves its inputs locally. Inspect chart points and histogram bars using touch, a pointer or keyboard focus.

- **Portfolio risk** — change equity weight or correlation. Compare the expected return with volatility, Sharpe ratio and joint stress results.
- **Bond valuation** — set the yield equal to the coupon to verify par pricing. Compare exact repricing against a duration and convexity estimate.
- **Break-even** — reduce monthly capacity below 500 units to test whether the original cost structure is viable.
- **Monte Carlo** — compare 95% and 99% tail losses on the same 10,000 simulated outcomes. Choose New sample to change the random seed. Re-enter a previous seed to reproduce it.

Earlier profiles and backups remain compatible. The lesson total has grown from 64 to 78. A lower completion percentage reflects the extra lessons. Existing completions, question IDs, notes and XP stay intact. Case briefs use fixed local currencies. The example currency setting changes the labels on generic examples and calculators without applying an exchange rate.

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

Run `npm run audit:bank` to check the [1,040-question register](VALIDATION.csv). The optional `-- --decimal` flag also evaluates every exhibit with a separate Python implementation. Use `npm run release:check` for the whole suite and `npm run release:pack` to create the checked local ZIP, standalone copy and SHA-256 checksums. These two release commands require Python 3.10 or later. See [RELEASE.md](RELEASE.md).

## Deploy

Build, then publish **only the contents of dist** to a static HTTPS host. For GitHub Pages use a Pages workflow that runs npm ci and npm run build and uploads dist. For Cloudflare Pages use the same build command and select dist as the output directory. No API credentials, server functions or external database are required. The bundle includes inline scripts and styles, so an inline-blocking content security policy needs appropriate hashes. No client-side URL rewrites are needed. The hosted edition needs an initial connection for installation. The local packaging commands leave the site unpublished.

## Code map

| Location                                    | Responsibility                                                                               |
| ------------------------------------------- | -------------------------------------------------------------------------------------------- |
| src/main.tsx                                | App navigation, dashboard, learning views, settings and local persistence                    |
| src/Exercises.tsx                           | Practice filters, input, question checks and explanations                                    |
| src/Statement.tsx                           | Interactive credit sale example                                                              |
| src/finance/core.ts                         | Independent financial functions                                                              |
| src/finance/models.ts                       | Workbook inputs, financial engines, consistency checks and scenario grids                    |
| src/lab                                     | Inputs, schedules, walkthroughs, interactive charts and local model state                    |
| src/content/academy.ts                      | Typed lessons, formula entries, questions and career sequences                               |
| src/learning                                | Mastery estimates, review intervals, adaptive selection, analytics, career plans and records |
| src/progress.ts                             | Deterministic daily selection, scheduling, scoring and validation                            |
| src/Art.tsx and src/style.css               | Original vector artwork and responsive light and dark themes                                 |
| src/finance/calculators.ts                  | Portfolio, bond, break-even and terminal wealth engines                                      |
| src/content/drills.ts and src/DrillView.tsx | Additional practice formats, grading and accessible inputs                                   |
| src/assessment                              | Interview and error-detection content, grading, clock, reports and saved state               |
| src/simulator                               | Role briefs, fictional attachments, clock, marking, local workday records and feedback       |
| src/cases                                   | Industry cases, stage responses, assessment and saved case records                           |
| `src/**/*.test.ts` and `tests/*.spec.ts`    | Vitest and Playwright coverage                                                               |
| scripts/package.mjs                         | Checks for external resources and packages the offline file with licences                    |

The hosted package adds a manifest, icons and a scoped service worker through scripts/hosted.mjs and scripts/worker.js. The standalone file has no external runtime dependencies.

Source edits go in src. Regenerate Academy.html with npm run build. See [the author guide](AUTHORING.md) for formulas, conventions and content changes.

## Milestones

- **1 · Learning core, complete.** The first milestone introduced 28 lessons covering every subject and difficulty. Practice, daily challenges, a seven-question diagnostic, track-based ordering, feedback, mastery estimates, achievements, notes, bookmarks, spaced review, backups and formula lookup are functional.
- **2 · Financial modelling lab, complete.** Three workbooks, guided calculations, nine scenarios, sensitivity grids, charts and model checks. Twelve additional lessons cover accounting, valuation, buyouts and M&A. This brought the question bank to 80 prompts.
- **3 · Curriculum depth, complete.** Added 24 lessons across the seven subjects, seven practice formats, six seven-stage cases and four calculators. This brought the bank to 146 prompts. Added tests for calculator reference values, practice scoring, saved cases and mobile use.
- **4A · Question bank, complete.** Search, filters, individual bookmarks and history, custom sets, solutions and background references.
- **4B · 300 questions, in review.** 154 additional prompts and an initial reference review across all 64 topics. Direct specialist source review remains open. See SOURCES.md for scope.
- **4C · 600 questions.** Added 49 linked exhibits with 251 calculations and 49 interpretation questions.
- **4D · 900 questions.** The 98 exhibits include 502 numeric outputs and 98 supported decisions. Totals by module are 120 accounting, 150 valuation, 100 private equity, 100 M&A, 130 consulting, 150 risk and 150 markets. Each topic has at least ten questions.
- **5 · Analyst simulator, complete.** Added 18 assignments across six roles with linked companies, inboxes, simulated deadlines, feedback, written self-review and workday reports.
- **6 · Interviews and model review, complete.** Added eight four-question interviews, three numerical variants per round, optional countdowns, transparent self-review criteria and ten files with line-by-line error feedback.
- **7 · Adaptive learning, complete.** Added adaptive practice, a 14-question diagnostic, evidence-based score limits, career preparation, records, weekly goals and interactive analytics. Independent educational calibration remains open.
- **8 · Release candidate.** Added reproducible financial checks, targeted calculation feedback, accessible navigation, improved backup recovery, an installable offline edition and local packaging. See [the validation register and outstanding reviews](RELEASE.md).
- **9 · Curriculum expansion.** Added two lessons, two linked exhibits and 20 questions per subject. All 900 original question IDs remain available.

Future features have no placeholder navigation. The current course samples each subject. It does not cover the full syllabus yet.

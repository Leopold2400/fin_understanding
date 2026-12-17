# Content and financial conventions

## Lesson and exercise records

The file `src/content/academy.ts` exports typed topic records. Each topic has a stable text ID, an area index, a difficulty index, a title, a concept explanation, a formula, a professional application and a common mistake. A record supplies two related exercises.

- The calculation generator accepts an integer n from 2 through 21. It returns a prompt with the assumptions, an unrounded numeric answer, solution steps and an input unit. The worked example uses n = 10. Standard calculations accept an absolute error of 0.005 in displayed units, with a small floating-point allowance. Whole jobs require the exact integer.
- The interpretation record has a challenge, a correct answer, two distractors and a reason. The first stored choice is correct. The interface shuffles the options deterministically. Keep the answer texts unique.
- The runtime identity is the topic ID plus the choice flag or the stable drill key for additional formats. A saved attempt also records n, currency, answer, timestamp, local date, hint usage, mode, result and XP. Keep IDs and templates stable for historical review. Give materially revised exercises new IDs and retain compatibility with saved history.
- The concept doubles as a hint for interpretation. The formula is the hint for calculations. Estimates of 4, 6, 8 and 10 minutes refer to the full lesson. The optional preparation map links the most relevant prerequisite lesson. Learners can access any lesson without prerequisite locks. For an individual exercise the estimated time is 30 seconds for an interpretation, 60 for a calculation or 90 for an additional format, plus 15 seconds per difficulty step. These are planning estimates.

## Add a complete topic with linked practice

Use `src/content/expansion.ts` for the integrated lesson format. Give each record a permanent ID, subject, difficulty, explanation, formula, use, pitfall, generator, conceptual check, source and applied pair. The source key identifies the OpenStax book, chapter and module. In the applied pair, # expands to the scenario input. Keep both checks understandable outside the lesson. The first stored conceptual choice is correct and is shuffled on display.

Add the matching five-line exhibit in `src/content/exhibits/expansion.ts` with the same topic and source key. The five numeric cells and one business decision produce six additional questions. In total this pattern adds ten IDs per lesson. The lesson list, bank filters, question lookup, review sessions and reading map use the same records. The New lessons panel lists this collection.

Update the independent worked values in core.test.ts and bank.test.ts, the category counts in the bank and exhibit tests, and an endpoint check in expansion.test.ts. Update the release totals, run the register check below and inspect the row diff for removed IDs. Old question keys must keep the same meaning for saved attempts.

## Add an exercise

Copy a similar topic into the topics array, change the ID and arguments, and supply both a numerical exercise and an interpretation question. A simple example follows.

```ts
topic(
  "inventory-days",
  0,
  1,
  "Inventory days",
  "Days held compares average stock at cost with the daily cost of sales.",
  "Inventory days = average inventory × 365 ÷ annual cost of sales",
  "Compare stock investment across periods with similar seasonality.",
  "Using revenue mixes selling prices and cost values.",
  (n) =>
    q(
      `Annual cost of sales is £365m. Average stock is £${n}m. Find inventory days.`,
      n,
      `Daily cost of sales is £1m. Divide £${n}m by £1m per day.`,
      "days",
    ),
  "At constant annual cost of sales, average stock doubles. What happens to days held?",
  "It doubles",
  "It halves",
  "It stays constant",
  "The numerator doubles while the denominator stays fixed.",
);
```

Add an independently calculated reference answer in src/core.test.ts. Run npm test, build and run the browser checks. The daily challenge draws a seeded sample among topics at the required level in each subject. The diagnostic takes the first topic matching its intended level.

To add a module, append to areas, supply four level records, append a colour and Lucide icon in main.tsx and include its numeric index once in every path. Adjust the daily distribution in progress.ts, diagnostic sizing and interface text if the module count changes. Existing module indices must remain stable.

## Additional practice formats

Add records to `src/content/drills.ts` with a unique key, a related lesson ID, a format and a deterministic function of n. The lesson supplies the area, difficulty, prerequisite, formula, professional use and common mistake. A drill can override the formula and pitfall. Each builder returns a prompt, hint, explanation and array of correct answer strings. Include the numerical assumptions in the prompt or exhibit.

- For multiple select, true or false and exhibit choices, include unique options. Multiple select requires the complete set in any order.
- For sequencing, store the correct order. The interface shuffles the initial order. For matching, pair each label with the answer at the same index.
- For model and statement completion, include a label for each missing value and a signed decimal answer in the displayed unit. Each cell has absolute tolerance 0.005. All cells must pass.
- A table starts with a heading row. The current bar chart takes labelled non-negative values and needs a positive maximum. Provide a text reading for each bar.
- The answer is stored as a JSON string array. Reviews reconstruct the original variant and preserve the original currency. Correctness, XP and spaced review use the linked lesson. Test each variant in `src/content/practice.test.ts`.

## Consulting cases

Add a typed record in `src/cases/content.ts` with a stable ID, sector, company, explicit units and timing. Include a commercial decision, sample structure, four hypotheses and four information requests with reasons. The fourth hypothesis should be weakly related to the decision. Both lists are shuffled for display and the learner selects two from each. The exhibit becomes available at the analysis stage. Include a calculation in a stated unit with an independent reference answer, a worked solution, an interpretation prompt with a sensitivity or caveat, one defensible recommendation and three observable criteria. Add a sector icon and colour in `src/cases/Cases.tsx` and include the reference answer in the case tests.

The seven stages save text, selections and review status locally. Fixed currency and scale follow each client brief. Stage five accepts a signed answer within 0.005 displayed units. The first correct calculation contributes 20 XP and an active day. Restarting clears responses and retains earned credit. The other stages use written self-assessment. Casework is tracked separately from practice accuracy, mastery and lesson completion.

## Analyst workdays

Each entry in `src/simulator/briefs.ts` pairs a permanent role ID with three skills and three requests. Position is part of the save format. Preserve the order of released requests and checks or migrate existing saves. For a new role add its icon in `Simulator.tsx` and update role-count tests. Each request needs the following.

- Give the sender, client, decision, deadline context, file label and a table with column headers. Define currency, scale, timing, taxes and signs. Keep optional evidence useful for judgement while ensuring both figures can be calculated from the original brief alone.
- Set `topic` to an existing lesson ID with a background reading. Supply two labelled numeric checks with unrounded answers and working. Use the independent finance functions where applicable. Answers are accepted within half a unit of the second decimal place. Percentage inputs use percentage points, so enter 7.5 for 7.5%.
- Write a diagnostic question, the defensible factual answer, two alternatives and the explanation, in that order. The interface shuffles the alternatives. Give one possible written reply and three specific criteria that allow other well-supported conclusions.
- Check every numeric output against an independently worked example in `src/simulator/simulator.test.ts`. Run the full suite including `tests/simulator.spec.ts`, which completes every role. Keep shared company facts consistent across roles.

The clock, validation and one-time awards live in `src/simulator/state.ts`. The three jobs take 90, 130 and 160 simulated minutes with deadlines of 10:30, 13:00 and 16:00 respectively. Finishing exactly on time counts. Each assignment allows one 30-minute request. Replays use the same facts. Technical points, self-review and punctuality remain separate.

## Interviews and error detection

- In `src/assessment/interviews.ts`, add a stable track ID, name, fictional interviewer, short brief, target in seconds and a deterministic builder for variants 0–2. Supply four prompts, each with a lesson ID, question, unit-labelled answer field, full precision key, hint, worked answer and two distinct criteria for self-review. Add the corresponding icon to `Assessment.tsx`. The timer compares elapsed milliseconds to the target. It runs from question opening through submission, including breaks and reloads, and never changes the technical mark.
- In `src/assessment/reviews.ts`, give a self-contained brief. For each statement include its text, a boolean that is true for a flawed line and a specific reason. Include both correct and incorrect lines. Evaluate each against the original data so an earlier error cannot make another line ambiguous. Choose a numerical repair, include units and working, and state timing and signs.
- Set `source` to a verified book, chapter and module key if the topic reading is too broad. For example, `S3-m46935` links to the contingency tables section of OpenStax Introductory Statistics 2e. Update SOURCES.md for new references. Preserve released IDs and question order because draft answers, flags, rubric ticks and credit are positional.
- In `src/assessment/state.ts`, numbers use absolute tolerance 0.005 with a small floating-point allowance. A review earns one additional point only if the submitted flags match all and only the incorrect rows. A hint halves XP. Only an improvement over the stored XP for a question or file adds credit. Written criteria are never machine graded. Profiles without assessments remain valid.
- Add independent reference results for every numerical variant and a one-based error key for each review in `src/assessment/assessment.test.ts`. Check the interactive flow with `tests/assessment.spec.ts`. Include a deliberately wrong sign, an extra flag and a missed one when changing grading.

## Accounting and valuation

- Use British terminology and IFRS-oriented examples. Specific tax rates are hypothetical. All services are delivered as described, exclusive of VAT. The opening credit sale has no costs, dividends, tax or other movements. Receivables and cash sum to earned revenue. Net profit closes to retained earnings.
- Book depreciation and tax allowances coincide only where the question specifies. The tax shield assumes sufficient taxable income and immediate cash tax settlement. The simplified operating working capital definition excludes cash and financing debt.
- Currency amounts default to millions unless the displayed unit says otherwise. Alternative symbols relabel a fictional example at the same scale. The FX lesson fixes its currency pair. Enter percentage answers in percentage points. The engines generally receive decimal rates, while volatility units may be percentages if used consistently.
- Cash flow is positive for inflows. Capex, increases in working capital, expenses and debt balances enter the formulas as positive amounts where described. A signed cash impact may be negative. FCFF uses after-tax EBIT plus non-cash D&A less capex and incremental operating working capital.
- Discounting uses annual effective rates and year-end flows. WACC uses target market weights, a usable debt tax shield and only debt and equity. The growing perpetuity starts one year after the forecast, with WACC above sustainable growth. The simplified equity bridge deducts debt and adds excess cash. There are no preference, lease, minority or other claims unless specified.
- The debt sweep charges annual interest on opening principal, then repays the lesser of available cash and outstanding debt at year-end. Cash before interest already reflects operating taxes and reinvestment. A cash shortfall requires a separate financing assumption and is rejected. Sponsor returns assume one initial investment and a single exit with no interim distributions.
- Bond pricing assumes redemption at face value, annual coupons and whole periods with no accrued interest. Portfolio variance is for two fully invested long-only assets. Credit loss is a one-period, undiscounted example. Historical expected shortfall uses equally weighted loss observations and an exact whole-number tail size.
- Preserve full precision in the engines. Display and accept two decimals except discrete quantities. Check the inputs, the units and a separately worked solution for each new template. For judgement questions, identify relevant evidence and state the conditions under which the answer holds.

## Financial modelling lab

The calculation logic in `src/finance/models.ts` takes percentage points (for example 6 for 6%), monetary values in millions and positive expense magnitudes. Core functions in `src/finance/core.ts` take decimal rates. Report adapters in `src/lab/reports.ts` build labelled, signed rows and practice steps. The schedules display two decimals. The lab rejects inputs outside the ranges in the field definitions and suppresses stale results when the model cannot be calculated.

### Three statements

A single trading year opens with cash 20, receivables 10, inventory 12, equipment 58, payables 10, debt 30, share capital 40 and retained earnings 20. Both sides total 100. All sales and inventory purchases are on credit. Receipts and supplier payments can include opening balances. Trading costs, interest and current taxes settle in cash. Net book value includes current additions less depreciation. The specified charge is assumed to reflect the timing of additions.

Interest uses opening debt. Dividends, debt issuance and repayments occur at year-end. Interest is classified as operating and dividends paid as financing in this exercise. Tax applies to positive pre-tax earnings only. There is no deferred tax, loss relief or VAT. Cash cannot be negative. A warning about negative retained earnings does not establish whether a distribution is legal. The simplified model ignores intrayear liquidity timing. Indirect operating cash is checked against receipts less cash payments, and total assets are checked against liabilities plus equity.

### DCF

The five-year forecast compounds revenue and changes EBITDA margin by a fixed number of percentage points each year. D&A, capex and NWC are percentages of revenue. The increase in NWC is the ratio times the change in sales. Cash taxes apply only to positive EBIT. CAPM derives the levered cost of equity. WACC uses target weights with fully usable interest relief. Cash flows arrive at each year-end.

Year 6 FCFF equals year 5 FCFF grown once at perpetual growth. Sustainable reinvestment is implicit in this continuation assumption. Reassess year 5 before using a case with unusual margins or working capital releases. A non-positive terminal cash flow or a discount rate at or below growth invalidates the perpetuity. The per-share line is in currency units, using millions of shares. A negative signed equity bridge indicates a deficit. The 5 × 5 grid shifts WACC and growth independently by 0.5 percentage point steps. The displayed value is EV.

### LBO

The target is bought cash-free and debt-free. Entry debt equals leverage times base EBITDA. Fees are a percentage of entry EV and are paid at close without tax relief. The sponsor funds the balance. Operating forecasts follow the DCF conventions, with cash taxes assessed after interest on opening principal. The sweep repays a chosen fraction of positive cash after interest, tax, investment and changes in working capital. Repayment cannot exceed principal. Residual cash earns no interest and can cover later deficits. Unfunded shortfalls invalidate the case. No refinancing, mandatory amortisation, interim distributions or exit costs are assumed.

Exit occurs after the fifth annual sweep. EV equals year 5 EBITDA times the exit multiple. Sale proceeds equal EV plus retained cash less remaining debt, floored at zero for sponsor limited liability. At zero proceeds the reported −100% represents total loss. The sensitivity grid reruns sponsor IRR for leverage steps of 0.5× and exit steps of 1×. Invalid or out-of-range combinations show a dash.

### Editing and validation

Update the field definitions, their input groups in `src/lab/Lab.tsx`, the affected report and guide, and the finance reference tests together. Keep the saved keys stable. Each model retains its most recent inputs in the profile, including incomplete edits. Scenarios replace the selected workbook only. A guided run scores the fraction of all steps correct at first submission without a hint. Scores are saved on the final submission. No partial score is recorded when the learner exits early.

## Calculator conventions

`src/finance/calculators.ts` contains pure functions and input ranges. Rates and weights use percentage points, correlation uses a decimal, yield shocks use basis points and monetary inputs use the selected unit. The display rounds to two decimals. The calculator field definitions reject non-finite numbers, invalid bounds and fractional counts.

- **Portfolio** assumes two long-only holdings, annual simple returns and constant weights at the start of the period. The covariance term equals the product of both volatilities and correlation. The minimum-variance equity weight is (bond variance − covariance) divided by (sum of variances − twice covariance), constrained to [0, 1]. A flat variance curve has no unique optimum. Zero volatility makes Sharpe undefined. The stress scenario replaces both returns simultaneously.
- **Bond** discounts annual coupons and principal at a flat yield immediately after a coupon date. A parallel instantaneous shift reprices the identical cash flows. Modified duration weights each present value by t and divides the total by price × (1 + yield). Convexity weights by t(t + 1) and divides by price × (1 + yield)². The second-order estimate uses the yield change as a decimal. No defaults, options or accrued interest are modelled.
- **Break-even** uses integer minor currency units, constant monthly fixed costs and constant unit price and variable cost. Sales are whole units capped at both capacity and demand. The threshold is the first non-loss volume, rounded up. With no fixed costs zero sales breaks even. Non-positive contribution cannot cover positive fixed costs. A theoretical threshold can exceed capacity.
- **Monte Carlo** uses 10,000 independent terminal draws under geometric Brownian motion. For annual drift μ, volatility σ, years T and standard normal Z, wealth equals starting capital × exp((μ − σ²/2)T + σ√T Z). The expected wealth is capital × exp(μT). A seeded 32-bit linear congruential generator and Box–Muller transform make this an educational, reproducible simulation. There are no fees, withdrawals, defaults or path-dependent features. Loss is starting capital less terminal wealth, so a negative loss represents a gain. At confidence c%, take the worst 100 × (100 − c) outcomes. VaR is the smallest loss in that group. Expected shortfall is its arithmetic mean. Percentiles use ascending nearest ranks and the median averages both central observations. Only the histogram pools observations above the 99th percentile into the final bar. Statistics retain all observations.

## Progress rules

- A correct answer receives 10, 15, 20 or 25 XP by difficulty, or 5 XP with a hint. An incorrect answer receives zero. Every 200 XP adds a level. Any submitted answer counts as an active day. The streak remains through the day after the last practice until that day ends.
- Lesson completion requires two correct answers during the same knowledge check. Topic mastery is derived from answer history independently of lesson completion.
- A missed topic is immediately due. A hint schedules review after one day, as does a correction on the first independent success day with a miss among the last four attempts. Otherwise consecutive independent success days schedule 3, 7, 14 and then 30 days. Repeating on the same local date cannot accumulate multiple success days. Scheduling uses elapsed 24-hour intervals.
- Daily challenges use a local YYYY-MM-DD seed. Ten slots cover seven areas with three beginner, two intermediate, three advanced and two expert tasks. Completion time runs from launch through the final submission. A new local day starts a new challenge. Only the current challenge resumes. History retains individual attempts.

### Phase 7 scoring

The scoring system in `src/learning/mastery.ts` estimates performance on the most recent 12 attempts **per topic**. It is a transparent educational heuristic. It has been checked against synthetic histories and has not been calibrated against an external exam or employment outcome.

1. Within that window, weight attempts relative to the most recent answer using a 30-day half-life. Let A be the weighted fraction correct and U the weighted fraction correct without a hint. Both use the full sum of weights as the denominator.
2. Sum five components. Accuracy contributes 35 × A. Difficulty contributes 20 × U × (0.7 + 0.1 × level), where level runs from 0 to 3. Consistency contributes 20 × U × min(1, distinct days with unaided correct attempts / 3). Retention contributes 15 × U × min(1, unaided correct attempts at least 24 hours after the first in the window / 2). Independence contributes 10 × U.
3. Multiply by min(1, 0.35 + 0.13 × attempt count). After 14 days without practice apply a 60-day half-life to the additional elapsed time. Round the result to the nearest whole percentage point. An unattempted topic has no rating.
4. Limit the result to 69% until there are independent correct answers across two questions and two days. The cap then rises to 84%. Remove it once there are at least six attempts, independent successes on three question IDs and three dates, and an independent success at least 72 hours after the first answer in the window. Numeric changes to one question do not count as separate IDs.
5. The bands begin at 0, 25, 50, 70 and 85. Group scores average the rounded scores of assessed topics equally. A topic milestone records whether the score ever reached 85% at the time of a correct answer. Current scores can decline with time.

### Recommendations and charts

`src/learning/plan.ts` ranks recent errors, weak prerequisites, due topics, missed interview, simulator and file checks, hints, and coverage gaps. A daily seed varies the ordering of otherwise similar suggestions. Adaptive practice only replaces a future item. The diagnostic pairs an initial beginner item with a second item in the same subject and the opposite question format. A missed or assisted answer keeps the next check at beginner level. Prior independent success can move the follow-up to advanced or expert. Add at least one topic per level for each subject. Prerequisites are recommendations only.

`src/learning/metrics.ts` defines the five competencies per career and the relevant interview and simulator IDs. Each competency uses three unique lesson IDs. Its score is the mean of the three topic estimates after the minimum evidence described in README.md. Overall readiness averages all five rated competencies. Career badges instead require independent correct answers in all 15 topics and a best linked interview score of at least three. Keep every career mapped to 15 different topics and a valid interview. Add the appropriate simulator if one exists.

History can include optional `responseMs` on new attempts and `round` on the last answer of a completed session. Replaying a session creates a new record. A perfect session requires at least five questions, all correct without hints. Older records lack session boundaries and timing. Never infer them from gaps between attempts. Activity dates combine attempts, submitted workdays, assessment submissions and credited case calculations. Charts use local calendar days. Mastery trends recompute historical estimates from the evidence available by each date under current rules. Inactive dates have no accuracy observation.

Test adaptive plans, scoring boundaries, dates and backup compatibility in `src/learning/learning.test.ts`. Check interactions and screens in `tests/learning.spec.ts`.

## Question bank and applied exercises

The catalogue in `src/content/bank.ts` derives two entries per lesson and one per drill. Its keys also identify history and question bookmarks. The lesson ID alone still groups mastery and scheduled review. Keep keys stable when adding records. Each topic needs an entry in the chapter map and a corresponding reference in SOURCES.md. Check the publication, edition and actual section text before adding it. Record any limits on the reference, especially when applying a general principle to a specific accounting or regulatory treatment.

In `src/content/applied.ts`, each pair contains a stable key, quantitative prompt, numerical function, worked method, separate true-or-false statement, truth value and rationale. Use the existing topic ID or append a colon and a unique suffix for a second pair. Use # for the input value in the prompt and worked method. Include the required unit, signs and timing. Validate all 20 variations and supply an independent reference at input 10 in `src/content/bank.test.ts`. Check the example and practice screens on a phone. Update the question count assertions, documentation and source map when the catalogue grows.

## Linked exhibits

Use the five-line blocks in `src/content/exhibits` for problems that share a set of assumptions. Separate records with a blank line and fields with a vertical bar.

1. Supply topic ID, permanent exhibit slug, title, explicit assumptions and OpenStax chapter-module reference.
2. Enter labelled inputs as label=value. Lowercase letters a, b and so on refer to inputs in order. The scenario number n runs from 2 to 21.
3. Enter distinct calculation targets as label=formula. Uppercase A, B and so on refer to earlier calculated results. Include the unit in the label or context. The restricted grammar supports arithmetic, powers, parentheses, min, max, abs, sqrt, floor and ceil. Use explicit multiplication.
4. Give one decision question, the best supported answer, two alternatives and a rationale. Use only a conclusion that follows from the supplied information.
5. Enter independently calculated values for all targets at n = 10, separated by spaces. Keep full precision in the calculations. The displayed intermediate figures are rounded. The checker accepts absolute differences of 0.005 in the requested unit.

Keep the slug and target order stable for history. Verify references, generated figures, units and economic assumptions across the range before publishing. A full exhibit session shares the same scenario between its questions. Sampling a calculation separately should still provide every necessary input.

## Release checks for content changes

Run `npm run audit:bank -- --write --decimal` after changing the bank. This regenerates VALIDATION.csv and compares the JS exhibit engine with independent decimal evaluation. The decimal option needs Python 3.10 or later. Run `npm run audit:bank` alone for a read-only register check. Inspect the CSV diff. Keep historical IDs, answer encoding and question order within linked exhibits stable. A new bank size requires updating the expected count and module totals in the audit and test fixtures.

For a new calculation, work a benchmark independently, state units and direction in the question, and check both ends of the seed range. Verify that a generated decision remains reasonable when a number changes sign or crosses a threshold. Check the worked example using the information actually visible to a learner. If an interpretation needs an extra assumption, state it or make the question explicitly conditional.

The release script parses the same formulas with a separate evaluator. It cannot catch a shared modelling error. Record a supporting chapter and any primary specialist source in SOURCES.md. Treat a general chapter as background. For new feedback rules in src/learning/metrics.ts, test a specific wrong value and the accepted result. Explain the numerical match in src/Exercises.tsx without claiming to know the learner’s reasoning.

Before distributing an update, run the checks in [RELEASE.md](RELEASE.md) and regenerate Academy.html. The installable edition lives in dist. Changes to its assets produce a new worker cache key automatically.

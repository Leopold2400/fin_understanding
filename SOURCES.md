# Academy content review · 1.0.0-rc.2

The 1,040 prompts are Academy originals. The initial 146 prompts have no per-question provenance log. The reading map below is retrospective. It identifies sources for underlying concepts, without attributing the questions or individual answers to the publisher.

## Evidence and limits

The linked OpenStax editions are official GitHub snapshots. Each link points to a source chapter section in CNXML. Open it online to inspect the text. The exercises and solutions work offline. The review checked the sections against their books’ chapter listings and sampled the text for the relevant financial principles. Examples include accrual recognition, discounting, enterprise multiples, interest tax relief, diversification, contribution per scarce resource and exchange-rate direction.

US accounting textbooks supply general concepts. For an IFRS conclusion, the stated IFRS standard takes precedence. Direct access to the IFRS website was unavailable during this pass. References labelled further reading are suggested checks, including IAS 36, IFRS 3 and the Basel framework. They have not been independently verified here.

In particular, the introductory readings cover inputs to many specialist questions. They do not establish all the specific buyout sweep conventions, takeover assumptions, regulatory risk measures or consulting judgements. These applications use the stated hypothetical terms. A full question-by-question specialist audit remains open. Check those claims against primary guidance or a specialist text before marking them verified.

## Release audit

[VALIDATION.csv](VALIDATION.csv) maps all 1,040 stable question IDs to their format, module, lesson, difficulty and supporting reading. All 75 distinct bank references matched module IDs in the local OpenStax collection. The follow-up column identifies additional specialist readings where listed. Blank cells do not imply specialist approval. This check covered the local snapshots. Direct online verification of IFRS, Basel and NYU valuation references was unavailable.

The review clarified signed reserve gaps when deposits exceed the target, separated an opening cohort decline from a hypothetical decline, covered losses as well as gains on equipment disposal and clarified the condition for a rising debt ratio. It also removed a fixed currency name from an inflation-linked coupon label. Tests exercise automated grading on 20,800 prompt and seed pairs. A second arithmetic implementation checked the 11,440 exhibit outputs. See [RELEASE.md](RELEASE.md) for the scope of each check.

## Phase 9 sources and assumptions

The 14 lessons below each add ten prompts. The reading for each lesson was checked in the local OpenStax material. Each link points to a specific edition and section. Company names, loan terms, tax rates, production constraints and survey figures are original teaching examples. The accounting questions illustrate accrual and ratio mechanics. The concentration screen does not apply a legal threshold or predict UK merger clearance.

| Lesson | Linked exhibit | Supporting OpenStax section |
| --- | --- | --- |
| Prepayments and monthly expenses | Fleet insurance renewal | [Discuss the Adjustment Process and Illustrate Common Types of Adjusting Entries](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m67850/index.cnxml) |
| DuPont analysis of return on equity | Precision tools returns | [Profitability Ratios and the DuPont Method](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00045/index.cnxml) |
| CAPM and the equity risk premium | Fund purchase screen | [The Capital Asset Pricing Model (CAPM)](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00095/index.cnxml) |
| Valuing a fixed payment stream | Equipment rental bids | [Annuities](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00053/index.cnxml) |
| Can the business service its debt? | Acquisition loan review | [Loan Amortization](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00054/index.cnxml) |
| Payment-in-kind interest and exit debt | Capitalising acquisition tranche | [Time Value of Money (TVM) Basics](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00048/index.cnxml) |
| Market concentration after a merger | Local pharmacy combination | [Corporate Mergers](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m63887/index.cnxml) |
| Break-even synergies in a mixed bid | Mixed offer earnings test | [Discuss the Applicability of Earnings per Share as a Method to Measure Performance](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m67921/index.cnxml) |
| Separating fixed and variable costs | Dispatch cost budget | [Estimate a Variable and Fixed Cost Equation and Predict Future Costs](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68111/index.cnxml) |
| Pricing a one-off order at capacity | Print works tender | [Evaluate and Determine Whether to Accept or Reject a Special Order](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68082/index.cnxml) |
| Conditional probability in credit screening | Credit watchlist review | [Contingency Tables](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/24e9884724b13baba2b8879d03103cccafc7e25d/modules/m46935/index.cnxml) |
| Regression scenarios and residual risk | Equity mandate attribution | [Linear Regression Analysis](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00087/index.cnxml) |
| Unemployment and participation | Regional labour survey | [How Economists Define and Compute Unemployment Rate](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m64100/index.cnxml) |
| Real output and the GDP deflator | National accounts briefing | [Adjusting Nominal Values to Real Values](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m63724/index.cnxml) |

Debt service cover uses the cash definition supplied in the loan case. The PIK case applies compound interest to a fictional annual capitalisation clause. The mixed-bid example applies ordinary EPS arithmetic to a day-one acquisition with explicit financing and tax assumptions. The credit and regression cases describe sample associations, which cannot by themselves establish causation. The labour survey uses the groups defined in the question.

## Interviews and error detection

All 32 interview prompts, ten review files and their fictional data were written for the Academy. The interviews cycle through three numerical sets. Reference checks cover all 96 answers, all ten file outputs and the classification of every line. The four-question scores describe these tasks only. They are not validated hiring assessments.

Each review links to the relevant OpenStax section from the topic map or a more specific section. The interest-cover, margin and portfolio questions use Finance sections on [solvency](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00043/index.cnxml), [profitability](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00045/index.cnxml) and [individual returns](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00093/index.cnxml). For quantitative methods the following sections were checked in the OpenStax Introductory Statistics 2e source text.

- [Experimental Design and Ethics](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/24e9884724b13baba2b8879d03103cccafc7e25d/modules/m46919/index.cnxml) covers random assignment for the pricing and queue tests.
- [Contingency Tables](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/24e9884724b13baba2b8879d03103cccafc7e25d/modules/m46935/index.cnxml) covers conditional probability for the signal test.
- [Two Basic Rules of Probability](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/24e9884724b13baba2b8879d03103cccafc7e25d/modules/m46947/index.cnxml) covers dependent draws without replacement.
- [Mean or Expected Value and Standard Deviation](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/24e9884724b13baba2b8879d03103cccafc7e25d/modules/m46959/index.cnxml) covers expectation for the envelope and information problems.
- [The Central Limit Theorem for Sample Means](https://github.com/openstax/osbooks-introductory-statistics-bundle/blob/24e9884724b13baba2b8879d03103cccafc7e25d/modules/m46994/index.cnxml) covers the standard error of an independent sample mean.

The readings support the methods. Scenario assumptions, price shocks and decisions are illustrative. No live market data or proprietary interview material is used.

## Analyst simulator

The 18 assignments use fictional correspondence and original datasets. Each feedback page links to the topic reading below. The readings give background on the method. The companies, lending terms, timing rules, prices and investment mandates are invented for these exercises. The 36 quantitative answers have reference-value tests. The 18 factual questions use stated assumptions. Written responses are examples for self-review. Neither the technical score nor the clock measures professional readiness outside these tasks.

## Validation of the first 300 questions

- Each of the 64 lesson templates and 77 new numerical templates has a separately worked reference value at input 10. Generation and scoring tests exercise all 20 inputs. The examples use fictional data.
- The other 159 prompts include interpretation, true or false, existing model and statement tasks, matching, sequencing, multiple select and exhibits. Automated checks cover keys, answer formats, answer acceptance and rejection, and unique prompts at the example input. These checks cannot decide whether every interpretation is economically sound.
- The first reference pass caught two incorrect test expectations. Enterprise value was 90 + 30 + 10 − 5 = 125 including outside interests. Year-one net synergy was 10 × 50% × 80% = 4 after tax. The reference values now match the worked calculations.
- Question IDs use the topic ID plus the exercise type or a stable drill key. Examples and repeat attempts do not increase the count.

## Topic references for the first 300 questions

| Topic | Before | Now | Background reading |
| --- | ---: | ---: | --- |
| The three financial statements | 4 | 8 | [The Statement of Cash Flows](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00035/index.cnxml) |
| Working capital and cash | 3 | 7 | [What Is Working Capital?](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00120/index.cnxml) |
| Depreciation across the statements | 3 | 5 | [The Statement of Cash Flows](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00035/index.cnxml) |
| Revenue recognition and advance payments | 2 | 4 | [How Does a Company Recognize a Sale and an Expense?](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00027/index.cnxml) |
| Capital expenditure and book value | 2 | 4 | [When Should a Company Capitalize or Expense an Item?](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00028/index.cnxml) |
| Inventory write-downs | 2 | 6 | [Describe and Demonstrate the Basic Inventory Valuation Methods and Their Cost Flow Assumptions](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m67889/index.cnxml) |
| Impairment of a cash-generating unit | 2 | 4 | [Describe Accounting for Intangible Assets and Record Related Transactions](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m67899/index.cnxml) |
| Short-term liquidity ratios | 2 | 4 | [Liquidity Ratios](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00042/index.cnxml) |
| Borrowing and principal repayment | 2 | 4 | [The Statement of Cash Flows](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00035/index.cnxml) |
| Time value of money | 2 | 6 | [Time Value of Money (TVM) Basics](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00048/index.cnxml) |
| Free cash flow to the firm | 3 | 7 | [Operating Cash Flow and Free Cash Flow to the Firm (FCFF)](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00036/index.cnxml) |
| Cost of capital | 2 | 6 | [Calculating the Weighted Average Cost of Capital](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00108/index.cnxml) |
| DCF and terminal value | 4 | 6 | [Discounted Cash Flow (DCF) Model](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00069/index.cnxml) |
| Project NPV and opportunity costs | 2 | 4 | [Net Present Value (NPV) Method](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00100/index.cnxml) |
| Cash available to equity holders | 2 | 4 | [Discounted Cash Flow (DCF) Model](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00069/index.cnxml) |
| Comparable company valuation | 2 | 4 | [Multiple Approaches to Stock Valuation](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00067/index.cnxml) |
| Precedent transaction analysis | 2 | 4 | [Multiple Approaches to Stock Valuation](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00067/index.cnxml) |
| Pricing a buyout | 2 | 4 | [Multiple Approaches to Stock Valuation](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00067/index.cnxml) |
| Sources and uses | 2 | 4 | [The Concept of Capital Structure](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00106/index.cnxml) |
| Debt schedules and cash sweeps | 4 | 8 | [Loan Amortization](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00054/index.cnxml) |
| Sponsor returns and holding periods | 2 | 6 | [Internal Rate of Return (IRR) Method](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00101/index.cnxml) |
| Testing interest coverage | 2 | 4 | [The Concept of Capital Structure](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00106/index.cnxml) |
| Separating operational value creation | 2 | 4 | [Discounted Cash Flow (DCF) Model](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00069/index.cnxml) |
| Underwriting a maximum entry price | 2 | 4 | [Internal Rate of Return (IRR) Method](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00101/index.cnxml) |
| Equity risk in a downturn | 2 | 4 | [The Concept of Capital Structure](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00106/index.cnxml) |
| From enterprise to equity value | 3 | 5 | [Discounted Cash Flow (DCF) Model](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00069/index.cnxml) |
| Valuing synergies | 2 | 6 | [Net Present Value (NPV) Method](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00100/index.cnxml) |
| Accretion and dilution | 2 | 6 | [Market Value Ratios](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00044/index.cnxml) |
| Purchase price allocation | 2 | 4 | [Describe Accounting for Intangible Assets and Record Related Transactions](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m67899/index.cnxml) |
| Stock consideration and dilution | 2 | 4 | [Market Value Ratios](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00044/index.cnxml) |
| Acquisition premiums and deal value | 3 | 5 | [Net Present Value (NPV) Method](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00100/index.cnxml) |
| Quality of earnings in due diligence | 2 | 4 | [What Is Working Capital?](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00120/index.cnxml) |
| Building a deal pitchbook | 2 | 4 | [Multiple Approaches to Stock Valuation](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00067/index.cnxml) |
| Diagnosing a profit decline | 3 | 5 | [Explain Contribution Margin and Calculate Contribution Margin per Unit, Contribution Margin Ratio, and Total Contribution Margin](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68115/index.cnxml) |
| Break-even and capacity | 2 | 6 | [Calculate a Break-Even Point in Units and Dollars](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68116/index.cnxml) |
| Make or buy | 3 | 5 | [Evaluate and Determine Whether to Make or Buy a Component](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68083/index.cnxml) |
| Pricing under uncertain demand | 2 | 4 | [Perform Break-Even Sensitivity Analysis for a Single Product Under Changing Business Situations](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68118/index.cnxml) |
| Market sizing from first principles | 2 | 4 | [Demand, Supply, and Equilibrium in Markets for Goods and Services](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m63601/index.cnxml) |
| Market entry and attainable share | 2 | 4 | [Demand, Supply, and Equilibrium in Markets for Goods and Services](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m63601/index.cnxml) |
| Growth from customer cohorts | 2 | 4 | [Forecasting Sales](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00114/index.cnxml) |
| Production bottlenecks | 2 | 4 | [Evaluate and Determine How to Make Decisions When Resources Are Constrained](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68086/index.cnxml) |
| Transformation and realised savings | 2 | 4 | [Identify Relevant Information for Decision-Making](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68081/index.cnxml) |
| Expected returns | 2 | 4 | [Probability Distributions](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00082/index.cnxml) |
| Credit exposure and loss | 2 | 4 | [Risks of Interest Rates and Default](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00064/index.cnxml) |
| Diversification and covariance | 3 | 7 | [Risk and Return to Multiple Assets](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00094/index.cnxml) |
| Tail risk and expected shortfall | 2 | 4 | [Measures of Position](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00080/index.cnxml) |
| Dispersion and volatility | 2 | 4 | [Measures of Spread](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00079/index.cnxml) |
| Risk-adjusted performance | 2 | 4 | [Applications in Performance Measurement](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00096/index.cnxml) |
| Duration and convexity | 2 | 4 | [Bond Valuation](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00062/index.cnxml) |
| Options and protective hedges | 3 | 5 | [Exchange Rates and Risk](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00129/index.cnxml) |
| Liquidity and funding stress | 2 | 4 | [Liquidity Ratios](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00042/index.cnxml) |
| Operational loss events | 3 | 5 | [Probability Distributions](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00082/index.cnxml) |
| Monte Carlo and model risk | 2 | 4 | [Probability Distributions](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00082/index.cnxml) |
| Market risk and joint shocks | 2 | 4 | [Risk and Return to Multiple Assets](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00094/index.cnxml) |
| Bond prices and yields | 3 | 7 | [Bond Valuation](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00062/index.cnxml) |
| Currency exposure | 2 | 4 | [How the Foreign Exchange Market Works](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m64200/index.cnxml) |
| Inflation and real returns | 2 | 4 | [Tracking Inflation](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m64146/index.cnxml) |
| Forward rates and expectations | 3 | 5 | [Using the Yield Curve](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00063/index.cnxml) |
| Monetary policy surprises | 2 | 4 | [Monetary Policy and Economic Outcomes](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m63941/index.cnxml) |
| Fiscal policy and public borrowing | 2 | 4 | [Federal Deficits and the National Debt](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m63972/index.cnxml) |
| Economic cycles and leading indicators | 2 | 4 | [Business Cycles and Economic Activity](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00020/index.cnxml) |
| Equity markets and earnings revisions | 2 | 4 | [Market Value Ratios](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00044/index.cnxml) |
| Commodity costs and hedging | 2 | 4 | [Commodity Price Risk](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00128/index.cnxml) |
| Covered interest parity | 2 | 4 | [Exchange Rates and Risk](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00129/index.cnxml) |

## Linked exhibits from Phase 4

Each exhibit below uses an original business situation, explicit assumptions and formula checks. Its linked textbook section covers the underlying method. Contract terms such as a sweep priority, leverage cap, definition of adjusted EBITDA or year-end payment date are given in the exercise. Treat the specified terms as fictional. No specialist publication is claimed to validate these deal terms.

The workbook tests calculate each output against a reference case and check twenty input sets for each exhibit. They do not replace independent expert review. All section IDs below were checked against the OpenStax chapter and module text. The earlier table records coverage at the 300-question milestone.

| Reading | Exhibits |
| --- | --- |
| [Calculate the Cost of Goods Sold and Ending Inventory Using the Periodic Method](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m67890/index.cnxml) | Warehouse moving average |
| [Explain and Apply Depreciation Methods to Allocate Capitalized Costs](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m67897/index.cnxml) | Fleet tax timing, Replacement equipment |
| [Describe Accounting for Intangible Assets and Record Related Transactions](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m67899/index.cnxml) | Acquisition allocation, Asset recovery test |
| [Explain the Pricing of Long-Term Liabilities](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m67913/index.cnxml) | Debt issued below par |
| [Account for Uncollectible Accounts Using the Balance Sheet and Income Statement Approaches](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m67882/index.cnxml) | Receivables provision |
| [Measuring the Size of the Economy: Gross Domestic Product](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m63719/index.cnxml) | Expenditure accounts |
| [Indexing and Its Limitations](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m64138/index.cnxml) | Inflation-linked principal |
| [Tracking Inflation](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m64146/index.cnxml) | Fixed household basket |
| [Monetary Policy and Economic Outcomes](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m63941/index.cnxml) | Bank repricing gap, Policy probability tree |
| [Macroeconomic Effects of Exchange Rates](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m64196/index.cnxml) | Foreign portfolio shock |
| [How the Foreign Exchange Market Works](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m64200/index.cnxml) | European cross rate |
| [Demand, Supply, and Equilibrium in Markets for Goods and Services](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m63601/index.cnxml) | City ticketing opportunity |
| [Federal Deficits and the National Debt](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m63972/index.cnxml) | Treasury financing plan, Debt dynamics |
| [Price Elasticity of Demand and Price Elasticity of Supply](https://github.com/openstax/osbooks-principles-economics-bundle/blob/3a278d79f1e64a6b61e064a6902870bd6136b97e/modules/m63916/index.cnxml) | Demand sensitivity |
| [Bond Valuation](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00062/index.cnxml) | Yield stress memo, Short gilt valuation, Zero-coupon holding period |
| [Using the Yield Curve](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00063/index.cnxml) | Curve movement, Two-year spot bootstrap |
| [Risks of Interest Rates and Default](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00064/index.cnxml) | Two-segment loan book, Revolving credit exposure |
| [Multiple Approaches to Stock Valuation](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00067/index.cnxml) | Peer range for a logistics firm, Control transaction screen, Auction bid limits, Forward peer screen, Historical deal normalisation, Sponsor value attribution, Board valuation page |
| [Dividend Discount Models (DDMs)](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00068/index.cnxml) | Stable dividend model |
| [Discounted Cash Flow (DCF) Model](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00069/index.cnxml) | Two-year DCF, Equity distribution capacity, Consolidated takeover bridge |
| [Measures of Spread](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00079/index.cnxml) | Benchmark tracking |
| [Measures of Position](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00080/index.cnxml) | Historical tail sample, Discrete loss quantiles |
| [Probability Distributions](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00082/index.cnxml) | Project payoff distribution, Payments control business case, Simulation precision |
| [Correlation Analysis](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00086/index.cnxml) | Minimum variance hedge |
| [Risk and Return to an Individual Asset](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00093/index.cnxml) | Total shareholder return |
| [Risk and Return to Multiple Assets](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00094/index.cnxml) | Balanced mandate |
| [The Capital Asset Pricing Model (CAPM)](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00095/index.cnxml) | Equity hurdle review |
| [Applications in Performance Measurement](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00096/index.cnxml) | Fund mandate comparison |
| [Net Present Value (NPV) Method](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00100/index.cnxml) | Depot retrofit, Lease or own, Bid negotiation |
| [Internal Rate of Return (IRR) Method](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00101/index.cnxml) | Fund distribution statement, Reverse buyout pricing |
| [Choosing between Projects](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00103/index.cnxml) | Capital rationing |
| [The Concept of Capital Structure](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00106/index.cnxml) | Management rollover, Rights offering |
| [Calculating the Weighted Average Cost of Capital](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00108/index.cnxml) | Market financing mix, Return on invested capital |
| [Forecasting Sales](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00114/index.cnxml) | Subscription cohort, Commercial pipeline |
| [Pro Forma Financials](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00115/index.cnxml) | Operating forecast bridge |
| [What Is Trade Credit?](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00121/index.cnxml) | Supplier early payment option |
| [Commodity Price Risk](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00128/index.cnxml) | Airline hedge settlement |
| [Exchange Rates and Risk](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00129/index.cnxml) | Export currency collar, Protective put economics, One-year covered funding |
| [Business Cycles and Economic Activity](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00020/index.cnxml) | Quarterly output release |
| [Cash versus Accrual Accounting](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00025/index.cnxml) | Harbour service ledger, Agency cut-off |
| [How Does a Company Recognize a Sale and an Expense?](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00027/index.cnxml) | Museum membership roll-forward |
| [The Income Statement](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00031/index.cnxml) | Earnings quality review |
| [The Statement of Owner’s Equity](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00034/index.cnxml) | Buyback capacity |
| [Operating Cash Flow and Free Cash Flow to the Firm (FCFF)](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00036/index.cnxml) | Plant reinvestment plan |
| [Operating Efficiency Ratios](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00041/index.cnxml) | Trade credit review |
| [Liquidity Ratios](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00042/index.cnxml) | Wholesale liquidity test, Collateral call |
| [Solvency Ratios](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00043/index.cnxml) | Covenant cure, Debt-service stress |
| [Market Value Ratios](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00044/index.cnxml) | Mixed consideration, All-share exchange, Control threshold |
| [Perpetuities](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00052/index.cnxml) | Procurement combination |
| [Annuities](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00053/index.cnxml) | Equipment reserve |
| [Loan Amortization](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00054/index.cnxml) | Two-tranche cash sweep, Term loan at par, Restricted cash sweep |
| [Stated versus Effective Rates](https://github.com/openstax/osbooks-principles-finance/blob/e3e5135ae36e21282d7afb4cccd5ce09f421d830/modules/m00055/index.cnxml) | Deposit quote comparison |
| [Identify Relevant Information for Decision-Making](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68081/index.cnxml) | Overlapping savings plans |
| [Evaluate and Determine Whether to Make or Buy a Component](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68083/index.cnxml) | Overflow order |
| [Evaluate and Determine Whether to Keep or Discontinue a Segment or Product](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68084/index.cnxml) | Regional branch closure |
| [Evaluate and Determine How to Make Decisions When Resources Are Constrained](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68086/index.cnxml) | Lathe schedule, Assembly line yield |
| [Evaluate the Payback and Accounting Rate of Return in Capital Investment Decisions](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68090/index.cnxml) | Service desk automation |
| [Explain Contribution Margin and Calculate Contribution Margin per Unit, Contribution Margin Ratio, and Total Contribution Margin](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68115/index.cnxml) | Factory mix bridge, Store network expansion |
| [Calculate a Break-Even Point in Units and Dollars](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68116/index.cnxml) | Concert economics, Clinic launch |
| [Perform Break-Even Sensitivity Analysis for a Single Product Under Changing Business Situations](https://github.com/openstax/osbooks-principles-accounting-bundle/blob/2165bf6454c0279c1284e19ac7febc101f7956ad/modules/m68118/index.cnxml) | Menu price experiment, Retail profit waterfall |

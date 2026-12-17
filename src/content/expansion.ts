import type { Topic } from "./academy";
export type PracticePair = [
  question: string,
  calculate: (n: number) => number,
  steps: string,
  claim: string,
  truth: boolean,
  reason: string,
];

// Keep each lesson, its reference and the two transfer questions together.
// The key for the applied pair is the lesson ID, just as in the original bank.
type Extension = Topic & { source: string; practice: PracticePair };
const example = (
  prompt: string,
  answer: number,
  steps: string,
  unit = "£m",
) => ({ prompt, answer, steps, unit });
export const expansion: Extension[] = [
  {
    id: "prepaid",
    area: 0,
    level: 0,
    prerequisite: "links",
    source: "A4-m67850",
    title: "Prepayments and monthly expenses",
    concept:
      "A payment can buy a service that lasts beyond the reporting date. Record the unused part as a prepaid asset. Each month, move the cost of the service consumed into expenses. Only the original payment moves cash.",
    formula:
      "Closing prepayment = opening prepayment + advance payments − expense recognised",
    use: "Check the insurance schedule before explaining a sudden jump in operating costs to a client.",
    pitfall:
      "Expensing the entire premium in the first month understates both profit and the remaining asset.",
    generate: (n) =>
      example(
        `On 1 October a factory pays £${12 * n}k for twelve months of insurance. Cover starts immediately and is even. What prepaid asset remains at 31 December?`,
        9 * n,
        `Each month costs £${n}k. Three months have expired and nine remain. The asset is 9 × ${n} = £${9 * n}k.`,
        "£k",
      ),
    challenge:
      "A factory uses one month of insurance cover paid for in advance. No further premium is due. What changes?",
    choices: [
      "Profit and the prepaid asset both fall, with no cash movement",
      "Cash and profit both fall again",
      "The prepaid asset rises and profit stays unchanged",
    ],
    reason:
      "The business consumes part of an asset it already paid for. The expense reduces profit while the reduction in the asset offsets that expense in the indirect cash flow reconciliation.",
    practice: [
      "Opening prepaid maintenance is £30k. During the quarter £#k of service is consumed and the prepaid balance ends at £29k. Find new advance payments in £k.",
      (n) => n - 1,
      "Rearrange the roll-forward. Cash paid = 29 + # − 30.",
      "With no new payments, a decline in prepaid insurance offsets the related expense when reconciling profit to operating cash flow.",
      true,
      "The expense reduces profit. Adding back the fall in the operating asset leaves zero cash flow for that service this period.",
    ],
  },
  {
    id: "dupont",
    area: 0,
    level: 2,
    prerequisite: "links",
    source: "F6-m00045",
    title: "DuPont analysis of return on equity",
    concept:
      "Two firms can earn the same return on equity for very different reasons. Split ROE into the profit margin on sales, the sales generated per unit of assets and the assets financed per unit of equity. Use average balances over the same period.",
    formula: "ROE = net margin × asset turnover × equity multiplier",
    use: "Explain whether a portfolio company’s improvement came from pricing, asset utilisation or a smaller equity base.",
    pitfall:
      "A higher equity multiplier can raise ROE while financial risk rises. Check interest costs and the size of the equity base.",
    generate: (n) =>
      example(
        `A distributor earns a ${n}% net margin. Sales are 1.5 times average assets and average assets are twice average equity. Find annual ROE in per cent.`,
        3 * n,
        `Write the margin as ${n}/100 and multiply by 1.5 × 2. Convert back to per cent to obtain ${3 * n}%.`,
        "%",
      ),
    challenge:
      "With the same positive net margin and asset turnover, company B reports higher ROE. Both companies have positive average equity. Which component must be higher for B?",
    choices: [
      "Average assets divided by average equity",
      "Revenue per unit of average assets",
      "Operating profit per pound of sales",
    ],
    reason:
      "The first two factors in the identity are fixed. A larger multiplier is the only remaining way to raise ROE. Operating profit alone does not determine net margin.",
    practice: [
      "Average assets are £200m, sales are £300m and the net margin is #%. Find return on average assets in per cent.",
      (n) => 1.5 * n,
      "Net income is 300 × # ÷ 100. Divide by 200 and multiply by 100.",
      "Doubling asset turnover always doubles ROE, even if the net margin halves.",
      false,
      "The changes cancel in the product when the equity multiplier stays fixed. Faster turnover alone cannot establish the change in ROE.",
    ],
  },
  {
    id: "capm",
    area: 1,
    level: 1,
    prerequisite: "expected",
    source: "F15-m00095",
    title: "CAPM and the equity risk premium",
    concept:
      "A diversified investor still bears risk from broad market movements. Beta measures exposure to that common risk. CAPM adds compensation for this exposure to a risk-free return in the same currency and over the same horizon.",
    formula:
      "Cost of equity = risk-free rate + beta × (expected market return − risk-free rate)",
    use: "Estimate a discount rate for equity cash flows and challenge a valuation based on a peer with a very different risk profile.",
    pitfall:
      "When the market risk premium is given directly, subtracting the risk-free rate again understates the required return.",
    generate: (n) =>
      example(
        `A UK business has an equity beta of ${n / 10}. The annual risk-free rate is 4% and expected market return is 9%. Estimate its cost of equity in per cent.`,
        4 + n / 2,
        `Market premium = 9 − 4 = 5 percentage points. Add ${n / 10} × 5 to 4, giving ${4 + n / 2}%.`,
        "%",
      ),
    challenge:
      "A firm diversifies away a supplier-specific disruption risk. Its equity beta and market inputs are unchanged. What does CAPM predict?",
    choices: [
      "The estimated cost of equity stays the same",
      "The estimated cost of equity falls to zero",
      "The market risk premium must fall",
    ],
    reason:
      "CAPM prices exposure to systematic risk. The change could improve expected cash flows even if the CAPM discount rate stays fixed.",
    practice: [
      "Equity requires 4% plus a premium of # percentage points. The market risk premium is 5 percentage points. Find the implied beta.",
      (n) => n / 5,
      "Divide the equity premium of # points by the market premium of 5 points.",
      "With a positive market premium, a beta below one guarantees a positive realised share return next year.",
      false,
      "The equation estimates a required return. Market shocks and firm-specific news can still produce a loss.",
    ],
  },
  {
    id: "annuity",
    area: 1,
    level: 2,
    prerequisite: "time",
    source: "F8-m00053",
    title: "Valuing a fixed payment stream",
    concept:
      "An ordinary annuity pays equal amounts at the end of each period for a fixed term. Discount each receipt to the same date. Moving the entire schedule one period earlier gives an annuity due and removes one period of discounting.",
    formula:
      "PV = payment × [1 − (1 + r)⁻ᴺ] ÷ r for r ≠ 0. At zero, PV = payment × N.",
    use: "Compare an upfront licence fee with a supplier’s annual payment plan on a common valuation date.",
    pitfall:
      "Count the actual payments. Three annual receipts starting today occur at years zero, one and two.",
    generate: (n) =>
      example(
        `A licence pays £${n}m at each of the next three year ends. Use a 10% annual effective discount rate. What is the value today?`,
        (n * (1 - 1.1 ** -3)) / 0.1,
        `Discount each receipt separately. Add ${n}/1.10, ${n}/1.10² and ${n}/1.10³. Each unit of annual income is worth about 2.48685 today.`,
      ),
    challenge:
      "A supplier moves three equal year-end instalments exactly one year earlier. The annual discount rate remains 10%. What happens to the present cost?",
    choices: [
      "It increases by 10%",
      "It falls by 10%",
      "It stays the same because total payments are unchanged",
    ],
    reason:
      "Each payment has one less year of discounting. Multiplying every present value by 1.10 also multiplies their sum by 1.10.",
    practice: [
      "A two-payment contract pays £#k today and £#k in one year. At 5% annual effective interest, find its value today in £k.",
      (n) => n + n / 1.05,
      "Leave the first payment undiscounted. Add # + # ÷ 1.05.",
      "The present value of four equal year-end receipts at a zero discount rate equals four times the receipt.",
      true,
      "At zero interest each discount factor is one. Summing payments directly avoids division by zero in the annuity formula.",
    ],
  },
  {
    id: "debtservice",
    area: 2,
    level: 0,
    prerequisite: "issuance",
    source: "F8-m00054",
    title: "Can the business service its debt?",
    concept:
      "A buyout borrower needs cash for scheduled principal repayments as well as interest. Divide cash available before financing by the contractual amount due. A ratio below one signals a shortfall before any use of reserves or new funding.",
    formula:
      "Debt service cover = cash available for debt service ÷ (cash interest + scheduled principal)",
    use: "Stress-test a first-year repayment plan before presenting it to the lending committee.",
    pitfall:
      "Use the lender’s definition of available cash. EBITDA ignores cash taxes, reinvestment and working capital. Exclude voluntary sweeps here.",
    generate: (n) =>
      example(
        `After taxes and reinvestment, a borrower has £${n + 4}m before debt service. Annual cash interest is £4m and scheduled principal is £6m. Find debt service cover as a multiple.`,
        (n + 4) / 10,
        `Required service = 4 + 6 = £10m. Divide ${n + 4} by 10. Compare the result with 1× to assess whether this year’s cash is enough.`,
        "×",
      ),
    challenge:
      "The borrower postpones a principal payment until next year. Current cash generation and this year’s interest stay fixed and positive. What follows?",
    choices: [
      "This year’s cover improves, but repayment risk moves forward",
      "The principal is forgiven",
      "Operating cash generation rises",
    ],
    reason:
      "The current denominator shrinks. The obligation remains outstanding, so also check the next repayment date and the extra interest.",
    practice: [
      "A borrower must maintain 1.25× cover. Scheduled interest and principal total £#m. Find the minimum annual cash available before debt service in £m.",
      (n) => 1.25 * n,
      "Required cash = 1.25 × #.",
      "Cash interest can be covered in full even when scheduled principal cannot be paid from the same year’s cash generation.",
      true,
      "If £8m is available against £5m interest and £6m principal, the borrower can pay interest but still lacks £3m.",
    ],
  },
  {
    id: "pik",
    area: 2,
    level: 2,
    prerequisite: "sweep",
    source: "F7-m00048",
    title: "Payment-in-kind interest and exit debt",
    concept:
      "A payment-in-kind loan adds unpaid interest to the principal. The company keeps cash today, but future interest accrues on a larger balance. A sponsor must deduct the entire rolled-up debt when converting exit enterprise value into equity proceeds.",
    formula: "Closing PIK debt = opening debt × (1 + annual PIK rate)ᴺ",
    use: "Compare a cash coupon and a capitalising tranche when the operating plan has little cash in the first years.",
    pitfall:
      "Adding the same amount of interest each year misses interest on previously capitalised amounts.",
    generate: (n) =>
      example(
        `A sponsor borrows £${n + 20}m at 10% annual PIK interest. Interest is added at each year end. No principal is repaid. How much is owed just after year two?`,
        (n + 20) * 1.21,
        `Year one closes at ${n + 20} × 1.10. Apply 1.10 again to that new balance. The two-year factor is 1.21.`,
      ),
    challenge:
      "A loan switches from cash interest to PIK. Holding exit EV and exit cash fixed, what does the additional unpaid debt do to sponsor proceeds above zero?",
    choices: [
      "It reduces proceeds by the same amount until equity is exhausted",
      "It increases proceeds by the interest capitalised",
      "It has no effect because PIK is non-cash",
    ],
    reason:
      "A lender’s claim still ranks ahead of ordinary equity. In a full comparison, separately model what happened to the cash the company retained.",
    practice: [
      "Opening principal is £100m. Interest of #% is capitalised annually. Find only the second year’s interest in £m, assuming no repayments.",
      (n) => n * (1 + n / 100),
      "Year two starts with 100 + #. Multiply that amount by # ÷ 100.",
      "With annual capitalisation and no repayments, a fixed positive PIK rate generates a larger interest charge in year two than in year one.",
      true,
      "The rate is unchanged but applies to a higher opening principal after year one.",
    ],
  },
  {
    id: "concentration",
    area: 3,
    level: 0,
    source: "E11-m63887",
    title: "Market concentration after a merger",
    concept:
      "A horizontal merger combines competitors. The Herfindahl–Hirschman Index (HHI) sums squared market shares, giving large firms more weight. If every other share stays fixed, combining two firms adds twice the product of their initial shares.",
    formula:
      "HHI = Σ share² on a 0–10,000 scale. Change = 2 × buyer share × target share.",
    use: "Screen a potential bid and identify product or geographic markets that merit competition advice.",
    pitfall:
      "Use shares such as 20 for 20%. The index depends on the chosen market and cannot establish a regulator’s decision.",
    generate: (n) =>
      example(
        `Two distributors hold ${n}% and 15% of a defined market. All other shares remain unchanged. Calculate the increase in HHI points if they merge.`,
        30 * n,
        `Replace ${n}² + 15² with (${n} + 15)². The difference is 2 × ${n} × 15 = ${30 * n} points.`,
        "points",
      ),
    challenge:
      "A deal team calculates a much higher HHI for a local market than for a national one. What evidence would help choose the relevant geography?",
    choices: [
      "Where customers could realistically switch if local prices rose",
      "The buyer’s consolidated share price",
      "The target’s accounting depreciation policy",
    ],
    reason:
      "Customer alternatives and the ability of distant suppliers to serve those customers help define competitive constraints. Concentration is meaningful only within a defensible market.",
    practice: [
      "One firm supplies #% of a market. How many points does this firm alone contribute to HHI?",
      (n) => n * n,
      "Square the share in percentage points. The contribution is # × #.",
      "Combining two positive market shares increases HHI if the market definition and all other shares stay fixed.",
      true,
      "Squaring the combined share adds a positive cross term equal to twice the product of the shares.",
    ],
  },
  {
    id: "epsneutral",
    area: 3,
    level: 3,
    prerequisite: "eps",
    source: "A14-m67921",
    title: "Break-even synergies in a mixed bid",
    concept:
      "To preserve earnings per share (EPS), the target and synergies must cover earnings required on new shares plus any financing drag. Work after tax throughout. If synergies are quoted before tax, gross up the remaining earnings gap once.",
    formula:
      "Required pre-tax savings = max(0, buyer EPS × new shares + after-tax financing cost − target earnings) ÷ (1 − tax rate)",
    use: "Test whether the operating team can deliver enough recurring savings for a deal to avoid first-year dilution.",
    pitfall:
      "Apply the threshold to incremental shares. Include the target’s net earnings once and keep all flows on a consistent full-year basis.",
    generate: (n) =>
      example(
        `A day-one deal issues 10m shares. Buyer EPS is £2. The target earns £18m and new after-tax interest is £${n}m. Savings are taxed at 25%. With no other adjustments, find minimum pre-tax savings for EPS neutrality.`,
        (2 + n) / 0.75,
        `New shares require £20m of earnings. The gap after target earnings and financing is 20 − 18 + ${n} = £${2 + n}m. Divide by 0.75 to convert to pre-tax savings.`,
      ),
    challenge:
      "A deal is EPS-neutral in the first year. Can the buyer conclude that the premium is justified?",
    choices: [
      "No. Compare the premium and integration costs with the present value of benefits",
      "Yes. EPS neutrality proves the investment earns its cost of capital",
      "Yes. The same EPS guarantees the same cash flow per share",
    ],
    reason:
      "EPS is a single-period accounting measure. A buyer can maintain EPS while paying more than the discounted value of incremental benefits.",
    practice: [
      "A day-one all-share offer adds # million shares. Buyer EPS is £1.50. With no financing costs or synergies, how much incremental annual net income in £m would preserve EPS?",
      (n) => 1.5 * n,
      "Multiply 1.50 by # million shares. No further tax adjustment applies to net income.",
      "If target earnings alone already exceed the incremental earnings threshold, positive savings are still required to avoid EPS dilution.",
      false,
      "The requested minimum is zero. Surplus earnings provide room for some costs before EPS falls below the standalone figure.",
    ],
  },
  {
    id: "highlow",
    area: 4,
    level: 1,
    prerequisite: "margin",
    source: "M2-m68111",
    title: "Separating fixed and variable costs",
    concept:
      "A mixed cost includes a standing charge and an amount that varies with activity. The high-low method estimates a slope from two activity levels. Subtract variable spending at either point to estimate the fixed component.",
    formula:
      "Variable cost per unit = change in cost ÷ change in activity. Fixed cost = total cost − units × variable cost.",
    use: "Estimate a warehouse’s monthly operating budget before requesting a more detailed cost study.",
    pitfall:
      "Choose the highest and lowest activity levels. A costly breakdown can make a medium-volume month the most expensive.",
    generate: (n) =>
      example(
        `A hub spends £${2000 + 100 * n} handling 100 parcels and £${2000 + 300 * n} handling 300. Assume a constant fixed charge and a linear variable cost. Find the cost per additional parcel.`,
        n,
        `The cost rises by £${200 * n} for 200 more parcels. Divide by 200 to find £${n} per parcel. Both months imply a fixed charge of £2,000.`,
        "£/parcel",
      ),
    challenge:
      "The busiest month includes a one-off repair unrelated to volume. What happens if the team leaves it in the high-low estimate?",
    choices: [
      "The estimated variable cost per unit is too high",
      "The repair affects only the fixed charge",
      "The slope is unchanged because output is unchanged",
    ],
    reason:
      "The repair inflates the cost difference without changing the activity difference. Remove the isolated charge or use representative observations.",
    practice: [
      "A plant spends £5,000 on 200 jobs. The estimated variable cost is £# per job. Find the monthly fixed component in £.",
      (n) => 5000 - 200 * n,
      "Subtract 200 × # from 5,000. The remaining spend is fixed within the observed range.",
      "A straight-line cost estimate from one shift can be safely extrapolated to a second shift that requires another supervisor.",
      false,
      "A new supervisor can add a step in fixed costs. Re-estimate the relationship over the new operating range.",
    ],
  },
  {
    id: "specialorder",
    area: 4,
    level: 2,
    prerequisite: "capacity",
    source: "M10-m68082",
    title: "Pricing a one-off order at capacity",
    concept:
      "A special order uses resources that may otherwise serve regular customers. Start with the order’s contribution, subtract costs triggered by acceptance, then subtract the contribution lost on displaced business. Existing fixed costs that stay unchanged do not affect the choice.",
    formula:
      "Incremental profit = order units × unit contribution − extra fixed cost − contribution displaced",
    use: "Set a minimum bid for a short production run and advise the commercial director on capacity constraints.",
    pitfall:
      "Only units beyond spare capacity displace sales. Lost revenue overstates the opportunity cost when avoided production costs matter.",
    generate: (n) =>
      example(
        `A factory can sell 100 extra units at £30 each with variable cost £18. Only ${100 - n} slots are spare. Each displaced sale loses £15 contribution. Set-up costs £200. Find the signed profit change in £.`,
        1000 - 15 * n,
        `Order contribution = 100 × (30 − 18) = £1,200. Displace ${n} sales and pay £200 once. Net change = 1,200 − ${15 * n} − 200 = £${1000 - 15 * n}.`,
        "£",
      ),
    challenge:
      "An order below average full cost would use idle equipment. Which evidence most directly supports accepting it on short-run financial grounds?",
    choices: [
      "Its revenue exceeds every additional cost and no regular business is lost",
      "Its price covers allocated head office costs only",
      "Its sales volume exceeds last month’s volume",
    ],
    reason:
      "With idle capacity, the incremental cash benefit can be positive even at a price below fully allocated cost. Check pricing precedent and long-term customer effects separately.",
    practice: [
      "A one-off order uses 200 idle slots. Cash costs are £# per unit plus a £600 set-up. Find the minimum price per unit in £ to avoid a loss.",
      (n) => n + 3,
      "Spread the £600 across 200 units. Add £3 to the variable cost of £#.",
      "The opportunity cost of displacing one regular sale equals its full selling price whenever variable production costs are avoided.",
      false,
      "The displaced contribution equals the price less the costs saved by dropping the regular unit.",
    ],
  },
  {
    id: "conditional",
    area: 5,
    level: 1,
    prerequisite: "credit",
    source: "S3-m46935",
    title: "Conditional probability in credit screening",
    concept:
      "A credit flag divides the portfolio into groups. To estimate default risk given a flag, count defaults within the flagged group and divide by all flagged accounts. Reversing the condition asks how many defaults the flag detected.",
    formula:
      "P(default | flag) = P(default and flag) ÷ P(flag), for P(flag) > 0",
    use: "Assess the likely workload and precision of a bank’s early-warning queue before expanding manual reviews.",
    pitfall:
      "The fraction of defaults captured can be high while most flagged borrowers repay. Always label the denominator.",
    generate: (n) =>
      example(
        `A lender flags 80 of 1,000 loans at origination. Of the 40 loans that default over the next year, ${n} were flagged. What percentage of flagged loans defaulted?`,
        1.25 * n,
        `Use the 80 flagged loans as the denominator. The observed default rate is 100 × ${n} ÷ 80 = ${1.25 * n}%. Dividing by 40 instead measures detection.`,
        "%",
      ),
    challenge:
      "A team flags every account. Some loans default and some repay. What is the default rate within the flagged group?",
    choices: [
      "The portfolio default rate",
      "100% because every default is captured",
      "Zero because there is no unflagged group",
    ],
    reason:
      "Flagging everyone makes the flagged group identical to the portfolio. It captures all defaults but offers no prioritisation.",
    practice: [
      "A fraud review catches # of 25 confirmed frauds and also flags 60 genuine payments. What percentage of confirmed frauds did it catch?",
      (n) => 4 * n,
      "The relevant group contains 25 frauds. Divide # by 25 and multiply by 100. Genuine payments do not enter that denominator.",
      "If no accounts are flagged, the observed default rate among flagged accounts is zero.",
      false,
      "There are no flagged observations in the denominator. The conditional rate cannot be estimated from this sample.",
    ],
  },
  {
    id: "factorfit",
    area: 5,
    level: 3,
    prerequisite: "variance",
    source: "F14-m00087",
    title: "Regression scenarios and residual risk",
    concept:
      "A fitted line separates a predicted return into an intercept and a response to a factor. The residual is what the line misses for a realised observation. A stress test based on the line alone leaves that uncertainty unmodelled.",
    formula:
      "Fitted return = intercept + slope × factor return. Residual = realised return − fitted return.",
    use: "Explain how much of a fund’s drawdown is consistent with its historical market exposure and investigate the rest.",
    pitfall:
      "The intercept is already measured in return units. The slope multiplies the factor move. A fitted association does not establish cause.",
    generate: (n) =>
      example(
        `A monthly model uses returns in percentage points. Its intercept is +0.5 and market slope is 1.2. The market returns −${n}% and the fund returns −8%. Find the signed residual in percentage points.`,
        1.2 * n - 8.5,
        `The fitted return is 0.5 − 1.2 × ${n}. Subtract this entire fitted value from −8 to get the residual. A positive residual means the fund beat the model.`,
        "percentage points",
      ),
    challenge:
      "The market stress lies far beyond the observations used to fit the line. What is the strongest reason to test a different slope?",
    choices: [
      "Exposure may change in a severe sell-off",
      "A fitted slope always becomes zero in a stress",
      "The residual must be positive in an extreme market",
    ],
    reason:
      "A historical slope describes the sample range. Leverage, hedges and trading constraints may change the relationship outside that range.",
    practice: [
      "The market return increases by # percentage points. The fitted slope is 0.8 and the intercept is unchanged. By how many percentage points does the fitted portfolio return rise?",
      (n) => 0.8 * n,
      "The intercept cancels between predictions. Multiply the factor change of # by 0.8.",
      "A zero residual in a single month proves that the model has no forecast risk.",
      false,
      "One observation lies on the fitted line. Other observations can still have large errors, especially outside the historical range.",
    ],
  },
  {
    id: "labour",
    area: 6,
    level: 0,
    source: "E21-m64100",
    title: "Unemployment and participation",
    concept:
      "The labour force contains employed people and unemployed people who are available and actively seeking work in this simplified survey. The unemployment rate uses the labour force as its base. Participation uses the whole working-age population.",
    formula:
      "Unemployment rate = unemployed ÷ labour force. Participation = labour force ÷ working-age population.",
    use: "Read a labour market release alongside participation and employment before interpreting wage pressure or demand.",
    pitfall:
      "The unemployment rate can fall when jobseekers stop looking. A lower rate alone cannot establish that more people found work.",
    generate: (n) =>
      example(
        `A town has 1,000 working-age residents. Of these, 200 are outside the labour force and ${4 * n} are unemployed. Calculate the unemployment rate in per cent.`,
        n / 2,
        `Labour force = 1,000 − 200 = 800. The rate is 100 × ${4 * n} ÷ 800 = ${n / 2}%.`,
        "%",
      ),
    challenge:
      "Some unemployed people stop looking and leave the labour force. Employment stays positive and unchanged. What happens to the measured rates?",
    choices: [
      "Unemployment and participation both fall",
      "Unemployment falls and participation rises",
      "Only participation changes",
    ],
    reason:
      "The unemployed count and labour force shrink by the same number. With positive employment, the unemployed fraction falls. Fewer residents now participate.",
    practice: [
      "In a fixed working-age population of 500, # previously inactive people start looking and are available for work. No one else changes status. Find the rise in participation in percentage points.",
      (n) => n / 5,
      "The labour force rises by #. Divide by 500 and multiply by 100 to get the percentage-point change.",
      "A rise in the number of people employed can coincide with a rise in unemployment if enough people join the labour force.",
      true,
      "If 100 people join and 60 take jobs while 40 keep searching, both the employed and unemployed counts increase.",
    ],
  },
  {
    id: "deflator",
    area: 6,
    level: 1,
    prerequisite: "cycle",
    source: "E19-m63724",
    title: "Real output and the GDP deflator",
    concept:
      "Nominal GDP values production at current prices. A GDP deflator with a base of 100 converts nominal output to constant-price output. Comparing real series helps separate volume growth from price changes across the economy.",
    formula:
      "Real GDP = nominal GDP × 100 ÷ deflator. Real growth = (1 + nominal growth) ÷ (1 + deflator growth) − 1.",
    use: "Compare reported revenue growth with changes in domestic production and consider whether a sector-specific price index would be more informative.",
    pitfall:
      "An index of 110 means prices are 10% above the base level. It does not imply 10% inflation this year unless the previous index was 100.",
    generate: (n) =>
      example(
        `Nominal GDP is £550bn. The GDP deflator is ${100 + n} with base 100. Calculate real GDP in base-year £bn.`,
        55000 / (100 + n),
        `Divide £550bn by the price factor ${100 + n} ÷ 100. This removes the cumulative price change since the base year.`,
        "£bn",
      ),
    challenge:
      "Nominal GDP and the deflator both increase by exactly 6% over one year. What happens to real GDP?",
    choices: ["It is unchanged", "It grows by 6%", "It falls by 6%"],
    reason:
      "The same 1.06 factor multiplies both the numerator and denominator. Their ratio stays fixed.",
    practice: [
      "Nominal GDP grows by #% and the GDP deflator grows by 4%. Find the signed real growth rate in per cent using the exact relationship.",
      (n) => (n - 4) / 1.04,
      "Divide (1 + #/100) by 1.04, subtract one and multiply by 100. Simple subtraction is only an approximation.",
      "If the deflator falls while nominal GDP stays unchanged and positive, real GDP rises.",
      true,
      "Dividing the same positive nominal amount by a smaller positive price factor gives a larger real amount.",
    ],
  },
];

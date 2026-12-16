import {
  bond,
  dcf,
  equity,
  portfolioVariance,
  returns,
  sweep,
  terminal,
} from "../finance/core";

export type Check = [label: string, answer: number, working: string];
export type Request = {
  subject: string;
  sender: string;
  company: string;
  topic: string;
  body: string;
  file: string;
  rows: string[][];
  checks: [Check, Check];
  diagnostic: [
    question: string,
    correct: string,
    alternative: string,
    alternative: string,
    reason: string,
  ];
  followUp: [recipient: string, information: string];
  reply: string;
  rubric: [string, string, string];
};
export type Role = {
  id: string;
  title: string;
  team: string;
  brief: string;
  skills: [string, string, string];
  tasks: [Request, Request, Request];
};

const alder = { sales: 200, ebitda: 30, debt: 60, cash: 10, offer: 240 };
const revised = [alder.sales * 1.1 * 0.1, alder.sales * 1.1 * 1.05 * 0.1];
const continuing = terminal(revised[1], 0.1, 0.02);
const valuation = dcf(revised, 0.1, 0.02);
const debt = sweep(120, 0.075, 24);
const exit = returns(126, 36 * 7 - 70, 5);
const gilt = bond(100, 0.04, 0.05, 5);
const repriced = bond(100, 0.04, 0.06, 5);
const balanced = Math.sqrt(portfolioVariance(0.6, 18, 8, 0.25));

export const roles: Role[] = [
  {
    id: "banking",
    title: "Investment Banking Analyst",
    team: "Industrials advisory",
    brief:
      "Prepare a sell-side valuation and flag the terms that could change the board’s decision.",
    skills: ["Trading comparables", "Revised DCF", "Deal economics"],
    tasks: [
      {
        subject: "Check the valuation page",
        sender: "Maya Liu · Associate",
        company: "Alder Components",
        topic: "comps",
        body: "The board wants a trading reference before the first bidder call. Rebuild the peer EV multiples, use their median on Alder’s recurring EBITDA and bridge to ordinary equity. Write one sentence on comparability.",
        file: "Peer screen · last twelve months · £m",
        rows: [
          ["Company", "Equity", "Debt", "Excess cash", "EBITDA"],
          ["Tarn", "110", "40", "10", "20"],
          ["Northbridge", "180", "30", "10", "25"],
          ["Cairn", "330", "50", "20", "40"],
          ["Alder", "?", "60", "10", "30"],
        ],
        checks: [
          [
            "Median EV / EBITDA (×)",
            8,
            "EV equals equity plus debt less cash. The multiples are 140/20, 200/25 and 360/40. The middle observation is 8×.",
          ],
          [
            "Alder equity value (£m)",
            equity(8 * alder.ebitda, alder.debt, alder.cash),
            "8 × 30 gives £240m EV. Deduct £60m debt and add £10m excess cash.",
          ],
        ],
        diagnostic: [
          "What must be aligned before comparison?",
          "Lease treatment and earnings period",
          "Absolute share count",
          "Dividend payment date",
          "EV and EBITDA must reflect comparable financing and operating policies over the same period.",
        ],
        followUp: [
          "Reporting team",
          "Cairn capitalises leases that Alder treats as operating rent. The other peers use Alder’s convention. Use the raw screen as requested and flag this limitation.",
        ],
        reply:
          "The raw peer midpoint implies £240m for operations and £190m for equity. Use this as a reference pending a review of lease treatment and recurring margins. A control bid could price different benefits.",
        rubric: [
          "Reconcile the enterprise and equity figures.",
          "Identify a reason the peer set could mislead.",
          "Specify a check before circulation.",
        ],
      },
      {
        subject: "Rebuild the revised DCF",
        sender: "Jon Bell · Vice President",
        company: "Alder Components",
        topic: "terminal",
        body: "Management cut first-year growth from 15% to 10%. Update the two-year forecast using the revised figures only. FCFF is a share of sales after tax and reinvestment. All payments are at year end. Compare your EV with the £240m bid.",
        file: "Management update · revised assumptions",
        rows: [
          ["Input", "Base year", "Year 1", "Year 2"],
          ["Sales (£m)", "200", "?", "?"],
          ["Growth", "—", "10%", "5%"],
          ["FCFF margin", "—", "10%", "10%"],
          ["WACC", "10%", "10%", "10%"],
          ["Growth after year 2", "2%", "2%", "2%"],
        ],
        checks: [
          [
            "Terminal value at year 2 (£m)",
            continuing,
            "Forecast sales of £220m then £231m. FCFF in year 3 is 23.1 × 1.02. Divide by 10% less 2%.",
          ],
          [
            "Enterprise value today (£m)",
            valuation,
            "22 / 1.10 + (23.1 + 294.525) / 1.10². The terminal amount is at the end of year two.",
          ],
        ],
        diagnostic: [
          "Which sensitivity is most directly tied to continuing value?",
          "WACC versus perpetual growth",
          "Share count versus share price",
          "Cash on hand versus book equity",
          "The perpetuity denominator is the spread between the discount rate and stable growth.",
        ],
        followUp: [
          "FP&A",
          "The 10% cash margin assumes normal customer payment terms. Two large customers have asked for longer credit. Keep the forecast fixed and describe the risk.",
        ],
        reply:
          "Revised EV is £282.5m, £42.5m above the approach. Most of the estimate comes after year two. I would test the cash margin and the WACC-growth spread before treating this as a negotiating floor.",
        rubric: [
          "Use the revised growth assumptions.",
          "Quantify the gap to the bid in enterprise terms.",
          "Flag a continuing-value or conversion risk.",
        ],
      },
      {
        subject: "Can the bidder justify a raise?",
        sender: "Maya Liu · Associate",
        company: "Alder Components",
        topic: "premium",
        body: "We are advising the seller. Estimate the buyer’s room to improve its offer on a like-for-like EV basis. The board needs a credible counterproposal. Assume full ownership and a fixed equity bridge.",
        file: "Bidder assumptions · present values in £m",
        rows: [
          ["Item", "Amount"],
          ["Buyer standalone view of Alder EV", "230"],
          ["Current bid EV", "240"],
          ["PV of after-tax savings", "38"],
          ["Integration outlay today", "12"],
          ["Minimum value retained by buyer", "8"],
        ],
        checks: [
          [
            "Buyer NPV at current bid (£m)",
            230 + 38 - 12 - 240,
            "230 + 38 − 12 − 240. Deduct the price once.",
          ],
          [
            "Highest bid consistent with minimum buyer value (£m)",
            230 + 38 - 12 - 8,
            "Subtract the required £8m retained value from combined operating value of £256m.",
          ],
        ],
        diagnostic: [
          "What would reduce the supported ceiling?",
          "Overlap between two savings projects",
          "Lower implementation spending",
          "Earlier delivery of the same benefits",
          "Double-counted savings reduce the actual incremental cash flows supporting the offer.",
        ],
        followUp: [
          "Deal team",
          "Two procurement teams both claim the same £5m of present value. Treat this as a possible downside to the supplied case.",
        ],
        reply:
          "The current price leaves £16m for the buyer. Its stated hurdle permits up to £248m. I would test a raise, subject to confirming unique savings. Any £5m overlap would lower that ceiling to £243m.",
        rubric: [
          "Give a price range or counteroffer tied to the ceiling.",
          "Distinguish buyer value from seller proceeds.",
          "Identify a risk and a negotiation step.",
        ],
      },
    ],
  },
  {
    id: "private",
    title: "Private Equity Analyst",
    team: "Mid-market investments",
    brief:
      "Screen a buyout, repair the debt schedule and defend a return recommendation to the investment committee.",
    skills: ["Entry funding", "Debt schedule audit", "Sponsor returns"],
    tasks: [
      {
        subject: "Size the equity cheque",
        sender: "Eva Grant · Investment Manager",
        company: "Alder Components",
        topic: "sources",
        body: "We are considering the same £240m enterprise bid as the industrial buyer. The balance sheet cash is available at close. Repay the old loan, fund fees and calculate the sponsor cheque. Do not mix the equity price with EV.",
        file: "Closing statement · £m",
        rows: [
          ["Input", "Value"],
          ["Bid EV", "240"],
          ["Existing debt to retire", "60"],
          ["Cash swept to fund purchase", "10"],
          ["Transaction fees", "6"],
          ["Recurring EBITDA", "30"],
          ["New borrowing limit", "4× EBITDA"],
        ],
        checks: [
          [
            "Price for the shares (£m)",
            equity(240, 60, 10),
            "240 − 60 + 10 = 190. The seller receives the equity price.",
          ],
          [
            "Sponsor contribution at debt limit (£m)",
            240 + 6 - 4 * 30,
            "Uses are 190 + 60 + 6. Sources include £10m cash and £120m new borrowing. The sponsor funds £126m.",
          ],
        ],
        diagnostic: [
          "Which entry balances the old debt payoff?",
          "Include repayment as a use of funds",
          "Increase the share purchase price by £60m",
          "Treat debt repayment as operating profit",
          "The retiring lender receives cash separately from the selling shareholders.",
        ],
        followUp: [
          "Legal counsel",
          "The lender may require £4m of cash to remain in the business. Show the base deal and note the funding consequence.",
        ],
        reply:
          "At 4× leverage we invest £126m against £190m of seller proceeds. Confirm unrestricted cash and minimum liquidity. Retaining £4m would increase our cheque to £130m at the same borrowing limit.",
        rubric: [
          "Separate the share payment from debt retirement.",
          "Reconcile sources to all uses.",
          "Flag a closing liquidity condition.",
        ],
      },
      {
        subject: "Trace the failed sweep check",
        sender: "Noah West · Associate",
        company: "Alder Components",
        topic: "sweep",
        body: "A junior model pays all available cash to lenders. It uses closing debt for cash interest. Rebuild the schedule under the facility terms and explain the impact on the next period.",
        file: "Debt schedule · year one · £m",
        rows: [
          ["Line", "Draft or term"],
          ["Opening principal", "120"],
          ["Rate on opening debt", "7.5%"],
          ["Cash before interest and sweep", "24"],
          ["Draft interest", "7.78"],
          ["Draft principal payment", "16.22"],
          ["Draft closing principal", "103.78"],
          ["Sweep after cash interest", "100%"],
        ],
        checks: [
          [
            "Correct cash interest (£m)",
            debt.interest,
            "Use £120m at 7.5% for a full year. Closing debt is irrelevant until next year.",
          ],
          [
            "Correct closing principal (£m)",
            debt.closing,
            "Cash after interest is 24 − 9 = 15. Repay £15m from opening debt of £120m.",
          ],
        ],
        diagnostic: [
          "Which error follows from the draft formula?",
          "It overstates year-one principal repayment",
          "It overstates year-one interest",
          "It ignores the cash sweep entirely",
          "A lower interest base leaves too much apparent cash for principal and understates the next opening balance.",
        ],
        followUp: [
          "Treasury",
          "The sweep is settled on 31 December. There is no monthly amortisation or reserve deduction in this facility.",
        ],
        reply:
          "Replace the draft formula with interest on opening principal. Interest is £9m, leaving £15m for the sweep and £105m closing debt. Roll £105m into next year and rerun the interest and leverage checks.",
        rubric: [
          "Identify the wrong interest base.",
          "Show the cash-to-principal reconciliation.",
          "Describe the next-year correction.",
        ],
      },
      {
        subject: "Committee downside note",
        sender: "Eva Grant · Investment Manager",
        company: "Alder Components",
        topic: "irr",
        body: "Evaluate a five-year exit without interim distributions or sale fees. Compare the downside case to our gross IRR hurdle. Tell us what has to change to meet the hurdle.",
        file: "Investment committee · exit scenario",
        rows: [
          ["Item", "Assumption"],
          ["Initial equity", "£126m"],
          ["Exit EBITDA", "£36m"],
          ["Sale multiple", "7×"],
          ["Exit net debt", "£70m"],
          ["Hold", "5 years"],
          ["Hurdle", "15%"],
        ],
        checks: [
          [
            "Gross MOIC (×)",
            exit.moic,
            "Exit equity is 36 × 7 − 70 = £182m. Divide by £126m invested.",
          ],
          [
            "Annual sponsor IRR (%)",
            exit.irr * 100,
            "Use (182 / 126) raised to 1/5, less one. Keep the unrounded multiple.",
          ],
        ],
        diagnostic: [
          "At unchanged debt, which operating change directly raises proceeds?",
          "Higher sustainable exit EBITDA",
          "A larger entry fee",
          "A delay in exit at the same sale price",
          "At a positive exit multiple, higher recurring EBITDA increases EV and hence equity value if net debt is unchanged.",
        ],
        followUp: [
          "Commercial diligence",
          "Customer contracts support £36m of EBITDA, but the team has no signed volume growth beyond that.",
        ],
        reply:
          "The case returns roughly 1.44× and 7.63% per year, below 15%. We need about £253.4m of equity at exit, or around £46.2m EBITDA at 7× with the same debt. I would revisit price before relying on uncontracted growth.",
        rubric: [
          "Compare IRR to the stated hurdle.",
          "Explain one operational or financial route to improvement.",
          "State what evidence would change the decision.",
        ],
      },
    ],
  },

  {
    id: "strategy",
    title: "Strategy Consultant",
    team: "Operations and growth",
    brief:
      "Diagnose a margin decline, allocate a scarce resource and advise on a pricing pilot.",
    skills: ["Profit bridge", "Capacity allocation", "Pricing experiment"],
    tasks: [
      {
        subject: "Why did contribution fall?",
        sender: "Rose Evans · Engagement Manager",
        company: "Fenwick Motors",
        topic: "margin",
        body: "The board blames price cuts. Hold the fleet size constant and separate warranty frequency from repair severity. Quantify the change in quarterly contribution after warranty and challenge the board’s explanation.",
        file: "Service cohorts · equal warranty windows",
        rows: [
          ["Quarter", "Prior", "Current"],
          ["Vehicles delivered", "5,000", "5,000"],
          ["Price less build cost per van", "£4,000", "£4,000"],
          ["Share requiring repair", "4%", "10%"],
          ["Mean repair bill", "£600", "£600"],
        ],
        checks: [
          [
            "Extra repairs per quarter",
            5000 * (0.1 - 0.04),
            "Subtract 200 prior repairs from 500 current repairs.",
          ],
          [
            "Signed contribution change (£k)",
            (-5000 * (0.1 - 0.04) * 600) / 1000,
            "The extra 300 repairs cost £180,000. Sales volume and contribution before warranty are unchanged.",
          ],
        ],
        diagnostic: [
          "Which driver directly explains the change in these data?",
          "Repair frequency",
          "Higher cost per repair",
          "Lower sales volume",
          "Repair incidence increased six percentage points. Neither volume nor the average bill moved.",
        ],
        followUp: [
          "Quality team",
          "A change of door supplier coincides with more claims. The plants also changed inspection shifts in the same quarter.",
        ],
        reply:
          "The £180k contribution decline traces to 300 more repairs. Pre-warranty unit contribution and average repair cost are flat. Compare defects by supplier lot, shift and plant before assigning responsibility.",
        rubric: [
          "Reconcile volume and cost per claim.",
          "Identify the source of the negative contribution change.",
          "Propose a diagnostic test without assuming causation.",
        ],
      },
      {
        subject: "Replan the Bristol line",
        sender: "Leo Shah · Project Lead",
        company: "Alder Components",
        topic: "capacity",
        body: "A customer contract requires at least 250 A units this month. We have 1,200 finishing hours. Recommend a new mix relative to the plan, assuming all production sells within demand limits. No changeover or additional fixed costs.",
        file: "Finishing line · monthly operating data",
        rows: [
          ["Metric", "Part A", "Part B"],
          ["Current units", "300", "200"],
          ["Hours per unit", "3", "1.5"],
          ["Unit contribution", "£90", "£60"],
          ["Maximum demand", "400", "400"],
          ["Minimum delivery", "250", "0"],
        ],
        checks: [
          [
            "Optimal units of B",
            (1200 - 250 * 3) / 1.5,
            "B earns £40 per hour against £30 for A. Reserve 750 hours for A, then use 450 hours for B.",
          ],
          [
            "Incremental monthly contribution (£)",
            250 * 90 + 300 * 60 - (300 * 90 + 200 * 60),
            "Revised contribution is £40,500 against the original £39,000. Both plans use 1,200 hours.",
          ],
        ],
        diagnostic: [
          "What prevents producing the full 400 B orders?",
          "Minimum A commitment and scarce hours",
          "Negative unit contribution on B",
          "The maximum A demand",
          "Producing all B would leave capacity for only 200 A. That would breach the delivery minimum.",
        ],
        followUp: [
          "Plant scheduler",
          "The change can be made this month. One-time retraining could cost £900. Keep it separate from monthly contribution.",
        ],
        reply:
          "Reserve 250 A, then produce 300 B. The plan adds £1,500 a month before implementation costs and meets the A commitment. Verify bookings and retraining charges before changing shifts.",
        rubric: [
          "Compare contribution per bottleneck hour.",
          "Give a feasible mix and incremental value.",
          "Address implementation or customer risk.",
        ],
      },
      {
        subject: "Renewal price decision",
        sender: "Rose Evans · Engagement Manager",
        company: "Harbour Cloud",
        topic: "pricing",
        body: "The client wants to move every renewal onto the pilot price. Compare first-month contribution on equal eligible cohorts and calculate the break-even renewal rate at the higher price. Account for the way accounts were allocated.",
        file: "Renewal sample · allocation by territory",
        rows: [
          ["Measure", "Control", "Pilot"],
          ["Eligible accounts", "1,000", "1,000"],
          ["Renewed", "900", "780"],
          ["Monthly price", "€50", "€60"],
          ["Cost per active account", "€10", "€10"],
        ],
        checks: [
          [
            "Signed pilot contribution uplift (€)",
            780 * 50 - 900 * 40,
            "Pilot contribution is 780 × €50. Deduct 900 × €40 from the original cohort.",
          ],
          [
            "Break-even pilot renewal rate (%)",
            ((900 * 40) / 50 / 1000) * 100,
            "€36,000 requires 720 accounts at €50 each. Divide by the 1,000 eligible accounts.",
          ],
        ],
        diagnostic: [
          "Why might the comparison be biased?",
          "Customer mix differs between territories",
          "Equal cohort sizes prevent comparison",
          "Price and retention cannot be measured together",
          "Territorial assignment can confound price with contract mix. Equal counts cannot resolve the difference.",
        ],
        followUp: [
          "Account lead",
          "The pilot region has more multi-year clients. No renewal data beyond the first month are available.",
        ],
        reply:
          "The pilot adds €3,000 per month across the cohort and clears the 72% retention threshold. Test a randomised rollout by segment and track later churn before assuming the pilot effect will persist.",
        rubric: [
          "Use contribution instead of revenue alone.",
          "Distinguish the threshold from the observed rate.",
          "Suggest a test for customer mix or longer-term churn.",
        ],
      },
    ],
  },
  {
    id: "risk",
    title: "Risk Analyst",
    team: "Credit and market risk",
    brief:
      "Challenge a lending pilot, reprice the gilt book and test whether a margin call can be met.",
    skills: ["Credit expected loss", "Bond repricing", "Liquidity coverage"],
    tasks: [
      {
        subject: "Digital pilot loss budget",
        sender: "Nina Das · Credit Risk Lead",
        company: "Calder Mutual",
        topic: "credit",
        body: "Compare one-year losses between channels. Each loan draws the full amount. Assume the supplied default rates, fixed exposure and recovery at year end. No discounting or additional recoveries. State whether the loss data alone settle the rollout decision.",
        file: "Loan tape · matched one-year forecasts",
        rows: [
          ["Metric", "Manual", "Digital"],
          ["Applications", "10,000", "10,000"],
          ["Drawdown rate", "30%", "40%"],
          ["Default probability", "2%", "4%"],
          ["Exposure per loan", "£10,000", "£10,000"],
          ["Recovery", "50%", "50%"],
        ],
        checks: [
          [
            "Digital expected loss (£k)",
            4000 * 0.04 * 10 * 0.5,
            "4,000 loans × 4% default probability × £10k exposure × 50% LGD.",
          ],
          [
            "Extra expected loss over manual (£k)",
            800 - 3000 * 0.02 * 10 * 0.5,
            "The manual channel loses £300k in expectation. Compare both books at the same application volume.",
          ],
        ],
        diagnostic: [
          "Which missing data are needed for a financial rollout decision?",
          "Margin, processing cost and capital usage",
          "Only the lender’s share price",
          "Only the branch opening hours",
          "Different conversion rates alter revenue and credit losses together. Compare contribution after costs and required capital.",
        ],
        followUp: [
          "Credit operations",
          "Default rates are projections. Only six months of realised digital performance are available.",
        ],
        reply:
          "Digital expected loss is £800k versus £300k manual. Require a contribution bridge including incremental lending income, costs and capital. Check actual vintages over a full loss window before increasing limits.",
        rubric: [
          "Report both absolute loss and incremental exposure to loss.",
          "Identify a missing economic input.",
          "State a specific monitoring or approval condition.",
        ],
      },
      {
        subject: "Reprice the gilt book",
        sender: "Hugh Wright · Market Risk Manager",
        company: "Calder Mutual",
        topic: "duration",
        body: "Risk wants an exact parallel shock on our sterling gilt position. Reprice the remaining fixed cash flows. Show the post-shock price and cash loss using the full face amount. Ignore credit, taxes and accrued interest.",
        file: "Treasury positions · annual effective yields",
        rows: [
          ["Term", "Position"],
          ["Nominal held", "£20m"],
          ["Redemption per £100", "£100"],
          ["Annual coupon", "4%"],
          ["Annual payments left", "5"],
          ["Current yield", "5%"],
          ["Immediate yield shock", "+100 bp"],
        ],
        checks: [
          [
            "Shocked price per £100 (£)",
            repriced,
            "Discount four payments of £4 and a final £104 at 6% annually.",
          ],
          [
            "Loss as a positive amount (£k)",
            (gilt - repriced) * 200,
            "Reprice at 5% and 6% without rounding. Multiply the price drop per £100 by £20,000k / 100.",
          ],
        ],
        diagnostic: [
          "Why might a duration-only estimate overstate this loss?",
          "Positive convexity offsets part of the linear decline",
          "Coupons reset when market yields rise",
          "Duration is always zero at a coupon date",
          "For a conventional bond the price-yield curve bows upward. The tangent lies below the repriced value.",
        ],
        followUp: [
          "Treasury",
          "The risk limit is a £900k loss on this shock. There are no offsets in this position.",
        ],
        reply:
          "The price falls from about £95.67 to £91.58, a loss of roughly £819k on £20m nominal. This is a material exposure even if inside a £900k limit. Test curve twists and liquidity before resizing the position.",
        rubric: [
          "Use a 6% shocked yield and the correct principal.",
          "State the direction and scale of the loss.",
          "Discuss a limit or an untested scenario.",
        ],
      },
      {
        subject: "Can we meet the cash call?",
        sender: "Nina Das · Credit Risk Lead",
        company: "Calder Mutual",
        topic: "liquid",
        body: "A clearing broker requires cash by 16:00 today. Count only settled resources and retain the mandatory cash floor. Calculate the shortfall before any new borrowing. Suggest how to close it.",
        file: "Liquidity inventory · £m",
        rows: [
          ["Resource", "Amount", "Availability"],
          ["Cash", "8", "Now"],
          ["Minimum cash floor", "3", "Mandatory"],
          ["Unpledged gilts", "20", "Today at 5% haircut"],
          ["Credit bonds", "12", "Tomorrow"],
          ["Committed line", "6", "Draw today"],
          ["Cash call", "28", "Today"],
        ],
        checks: [
          [
            "Available before line (£m)",
            8 - 3 + 20 * 0.95,
            "Use £5m of unrestricted cash and £19m secured against gilts. Exclude tomorrow’s settlement.",
          ],
          [
            "Minimum committed draw (£m)",
            28 - 24,
            "The £28m call exceeds same-day cash by £4m, within the £6m facility.",
          ],
        ],
        diagnostic: [
          "Which event would invalidate the base plan most directly?",
          "The gilts turn out to be pledged elsewhere",
          "The broker allows an extra hour",
          "Most bond coupons pay annually",
          "Collateral already pledged cannot normally support a second advance without explicit rights.",
        ],
        followUp: [
          "Funding desk",
          "The lender requires instructions by 15:00. Operations can pre-position the gilt collateral now.",
        ],
        reply:
          "We have £24m before the line. Instruct a £4m draw immediately and confirm collateral eligibility. Preserve the £3m floor and verify settlement with the broker. Keep the remaining £2m facility as headroom.",
        rubric: [
          "Exclude unavailable securities and respect the cash floor.",
          "Quantify the minimum draw.",
          "Include a time-sensitive action or contingency.",
        ],
      },
    ],
  },
  {
    id: "corporate",
    title: "Corporate Finance Analyst",
    team: "FP&A and treasury",
    brief:
      "Reconcile actuals, manage the cash floor and assess an investment competing for capital.",
    skills: ["Forecast variance", "Cash planning", "Capital allocation"],
    tasks: [
      {
        subject: "Explain the EBITDA miss",
        sender: "Ana Lewis · FP&A Director",
        company: "Alder Components",
        topic: "margin",
        body: "The board sees sales ahead of plan but lower earnings. Quantify the EBITDA variance and margin movement. Attribute the result to sales, gross margin and overheads. Use budget gross margin for the sales effect.",
        file: "Annual income statement · £m",
        rows: [
          ["Line", "Budget", "Actual"],
          ["Sales", "190", "200"],
          ["Cost of sales", "114", "130"],
          ["Cash overheads", "38", "40"],
          ["D&A", "8", "9"],
          ["Interest", "4", "5"],
        ],
        checks: [
          [
            "Signed EBITDA variance (£m)",
            alder.ebitda - (190 - 114 - 38),
            "Actual EBITDA is 200 − 130 − 40 = 30. Budget EBITDA was 38. Exclude D&A and interest.",
          ],
          [
            "Signed EBITDA margin change (points)",
            100 * (30 / 200 - 38 / 190),
            "Compare 15% with budget 20%. Subtract the margins in percentage points.",
          ],
        ],
        diagnostic: [
          "What drove the largest adverse bridge effect?",
          "The lower gross margin on actual sales",
          "The increase in interest",
          "The rise in sales at the old margin",
          "The gross margin contracted from 40% to 35%, costing £10m on £200m sales. Volume and price together added £4m at budget margin.",
        ],
        followUp: [
          "Procurement",
          "A temporary alloy surcharge accounts for £6m of the cost increase. Renewal pricing is still under negotiation.",
        ],
        reply:
          "Sales added £4m at budget gross margin. Margin compression removed £10m and overheads took another £2m, leaving EBITDA £8m below budget. Check supplier contracts and the ability to reprice before resetting the forecast.",
        rubric: [
          "Reconcile actual and budget EBITDA.",
          "Separate the sales, margin and overhead effects.",
          "Request an actionable follow-up on cost pressure.",
        ],
      },
      {
        subject: "Reset the cash forecast",
        sender: "Malik Jones · Treasurer",
        company: "Alder Components",
        topic: "working",
        body: "A customer moved a £6m payment from this month to next month. Rebuild the closing cash balance after this delay. Draw only what is required to maintain the reserve. Interest accrues from next month.",
        file: "Monthly cash plan · £m before delay",
        rows: [
          ["Line", "Plan"],
          ["Opening cash", "10"],
          ["Collections", "28"],
          ["Supplier payments", "18"],
          ["Payroll", "7"],
          ["Capex", "5"],
          ["Required cash floor", "5"],
          ["Undrawn facility", "8"],
        ],
        checks: [
          [
            "Cash before new borrowing (£m)",
            10 + 28 - 6 - 18 - 7 - 5,
            "Opening cash plus £22m receipts less £30m of payments leaves £2m.",
          ],
          [
            "Minimum facility draw (£m)",
            5 - 2,
            "The £5m reserve requires a £3m draw. The remaining £5m stays available.",
          ],
        ],
        diagnostic: [
          "If the invoice remains collectible, what changes first?",
          "Cash falls and receivables rise versus plan",
          "Revenue is reversed automatically",
          "Capex becomes a payroll expense",
          "The customer owes an existing balance. A timing delay affects collection and working capital first.",
        ],
        followUp: [
          "Credit control",
          "The customer disputes part of the invoice. The collection date is provisional and £2m could be delayed another month.",
        ],
        reply:
          "We close at £2m before funding. Draw £3m to preserve the £5m minimum and track the invoice separately. Confirm disputed balances before assuming full collection in the next forecast.",
        rubric: [
          "Use the revised receipts.",
          "State the draw and remaining availability.",
          "Set a collection or escalation action.",
        ],
      },
      {
        subject: "Battery project approval",
        sender: "Fiona Rae · Finance Director",
        company: "North Firth Power",
        topic: "npv",
        body: "Please test whether the investment still clears our hurdle if achieved prices fall £5 per MWh. Use five equal year-end flows and zero terminal value. Electricity used for charging would otherwise be curtailed. No taxes or financing flows.",
        file: "Project schedule · base and sensitivity",
        rows: [
          ["Assumption", "Value"],
          ["Annual energy input", "20,000 MWh"],
          ["Delivered share", "80%"],
          ["Base price", "£100/MWh"],
          ["Annual operating costs", "£400k"],
          ["Upfront capital", "£4,500k"],
          ["Discount rate", "10%"],
        ],
        checks: [
          [
            "Downside annual net cash (£k)",
            (20000 * 0.8 * 95) / 1000 - 400,
            "16,000 MWh at £95 brings £1,520k before £400k of operating cost.",
          ],
          [
            "Signed downside NPV (£k)",
            (1120 * (1 - 1.1 ** -5)) / 0.1 - 4500,
            "Multiply £1,120k by the five-year 10% annuity factor and subtract £4,500k.",
          ],
        ],
        diagnostic: [
          "What belongs in a further downside sensitivity?",
          "Declining battery capacity over time",
          "An unrelated sunk wind farm invoice",
          "Interest on debt already reflected in WACC",
          "Degradation reduces delivered energy and therefore operating receipts. Historic sunk costs are irrelevant.",
        ],
        followUp: [
          "Trading desk",
          "A power buyer may offer a £99/MWh floor for three years only. There is no guarantee for years four and five.",
        ],
        reply:
          "The downside produces £1.12m each year and NPV near −£254k, versus about +£49k at base prices. I would defer unconditional approval and seek longer price protection or a lower capital quote.",
        rubric: [
          "Convert energy and price into net cash.",
          "Interpret the NPV sign and sensitivity.",
          "Give a condition for approval and identify residual risk.",
        ],
      },
    ],
  },
  {
    id: "asset",
    title: "Asset Management Analyst",
    team: "Multi-asset investments",
    brief:
      "Attribute portfolio returns, challenge a diversification claim and evaluate an equity position for a client.",
    skills: [
      "Performance attribution",
      "Portfolio construction",
      "Equity valuation",
    ],
    tasks: [
      {
        subject: "Client performance bridge",
        sender: "Lucy Chen · Portfolio Manager",
        company: "Meridian Balanced Fund",
        topic: "expected",
        body: "Explain the return relative to the policy portfolio. We held opening weights all quarter with no trading, fees or client flows. Use total returns. Report active return in percentage points.",
        file: "Quarterly attribution · per cent",
        rows: [
          ["Asset", "Fund weight", "Index weight", "Total return"],
          ["Equities", "60", "50", "8"],
          ["Gilts", "30", "40", "−2"],
          ["Cash", "10", "10", "1"],
        ],
        checks: [
          [
            "Fund return (%)",
            0.6 * 8 - 0.3 * 2 + 0.1,
            "Equities add 4.8 points, gilts subtract 0.6 and cash adds 0.1.",
          ],
          [
            "Signed active return (points)",
            4.3 - (0.5 * 8 - 0.4 * 2 + 0.1),
            "The benchmark earned 3.3%. Deduct it from the 4.3% fund return.",
          ],
        ],
        diagnostic: [
          "What accounts for the excess return under these assumptions?",
          "Overweight equities funded from gilts",
          "Stock selection within equities",
          "Higher fund cash yield",
          "Both portfolios earned identical asset-class returns. The 10-point shift captured a 10-point spread.",
        ],
        followUp: [
          "Client team",
          "The client is concerned that strong relative performance means the portfolio can safely take more equity risk.",
        ],
        reply:
          "The fund gained 4.3% versus 3.3%. The equity overweight explains the 1-point lead. The same allocation could reverse performance if equities lag, so check the risk budget before increasing it.",
        rubric: [
          "Show both returns on the same basis.",
          "Identify the source of active return.",
          "Explain the risk of extrapolating one quarter.",
        ],
      },
      {
        subject: "Check the proposed 60/40 mix",
        sender: "Samir Patel · Investment Risk",
        company: "Meridian Balanced Fund",
        topic: "variance",
        body: "We are considering replacing the cash allocation with gilts. Estimate annual volatility under our current assumptions and compare it with perfect positive correlation. The mandate cap is 13%.",
        file: "Proposed allocation · annualised",
        rows: [
          ["Input", "Equity", "Gilt"],
          ["Allocation", "60%", "40%"],
          ["Volatility", "18%", "8%"],
          ["Correlation between assets", "0.25", "0.25"],
        ],
        checks: [
          [
            "Base annual volatility (%)",
            balanced,
            "Take the square root of 10.8² + 3.2² + 2 × 10.8 × 3.2 × 0.25.",
          ],
          [
            "Annual volatility at correlation +1 (%)",
            0.6 * 18 + 0.4 * 8,
            "At perfect positive correlation, weighted volatilities add directly.",
          ],
        ],
        diagnostic: [
          "What changes when only the correlation assumption increases?",
          "Portfolio volatility rises at these weights",
          "Expected portfolio return rises automatically",
          "Both standalone volatilities fall",
          "Both positions have positive weight and risk. Increasing correlation raises the covariance contribution.",
        ],
        followUp: [
          "Mandate team",
          "Compliance tests the cap on the approved base estimate. A stress breach triggers a portfolio review, not automatic liquidation.",
        ],
        reply:
          "Base volatility is about 12.01%, below the 13% budget. At perfect correlation it reaches 14%. Keep the stress visible to the committee and size a lower-risk alternative if diversification deteriorates.",
        rubric: [
          "Use covariance in the base calculation.",
          "Compare both estimates with the mandate.",
          "Specify an action if correlations increase.",
        ],
      },
      {
        subject: "Alder equity watchlist",
        sender: "Lucy Chen · Portfolio Manager",
        company: "Alder Components",
        topic: "bridge",
        body: "The bidder’s £240m enterprise approach is non-binding. Translate the headline into value per share and quantify the signed return from today’s quote if the transaction closes at those terms. Ignore dividends, fees and time value.",
        file: "Public terms · ordinary equity only",
        rows: [
          ["Item", "Figure"],
          ["Offer EV", "£240m"],
          ["Debt", "£60m"],
          ["Excess cash", "£10m"],
          ["Shares outstanding", "20m"],
          ["Market price", "£9.00"],
          ["Unaffected price", "£7.50"],
        ],
        checks: [
          [
            "Offer value per share (£)",
            equity(240, 60, 10) / 20,
            "Deduct net debt of £50m. Divide £190m equity by 20m shares.",
          ],
          [
            "Signed return on close (%)",
            (9.5 / 9 - 1) * 100,
            "Compare £9.50 with the current £9.00 quote, not the pre-bid price.",
          ],
        ],
        diagnostic: [
          "Which fact prevents treating the spread as a guaranteed gain?",
          "The approach is non-binding",
          "The current quote is below the implied offer",
          "Net debt is positive",
          "Approval, financing and withdrawal risks can prevent settlement at the headline terms.",
        ],
        followUp: [
          "Event analyst",
          "The buyer has not yet committed its financing. Our downside proxy is the unaffected £7.50 share price.",
        ],
        reply:
          "The approach implies £9.50 per share, about 5.56% above today. A return to £7.50 would cost 16.67%. In a two-state model with those prices we need a 75% closing probability to break even. Confirm funding before sizing the position.",
        rubric: [
          "Bridge EV to a per-share figure.",
          "Compare potential upside with a failure scenario.",
          "Recommend a position or a condition for action.",
        ],
      },
    ],
  },
];

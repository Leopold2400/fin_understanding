export type ReviewFile = {
  id: string;
  title: string;
  area: string;
  topic: string;
  source?: string;
  brief: string;
  lines: [claim: string, wrong: boolean, reason: string][];
  label: string;
  answer: number;
  working: string;
  hint: string;
};
export const files: ReviewFile[] = [
  {
    id: "cash",
    title: "Cash flow reconciliation",
    area: "Accounting",
    topic: "working",
    brief:
      "Stowe Retail reports £40m net income including £5m depreciation. Inventory rose £12m, trade receivables rose £6m and trade payables rose £4m. There are no other operating adjustments. Review the indirect cash flow schedule.",
    lines: [
      [
        "Net income · £40m",
        false,
        "Start with reported profit after tax. Depreciation is already included.",
      ],
      [
        "Depreciation · −£5m",
        true,
        "Add back £5m. This expense reduced profit without a current cash payment.",
      ],
      [
        "Inventory · +£12m",
        true,
        "Deduct £12m. Additional stock ties up cash before the goods are sold.",
      ],
      [
        "Trade receivables · −£6m",
        false,
        "The income statement includes £6m more sales than cash collected on this movement.",
      ],
      [
        "Trade payables · +£4m",
        false,
        "Unpaid suppliers finance £4m of operations for now.",
      ],
      [
        "Net working capital movement increases operating cash flow by £14m.",
        true,
        "Operating NWC rises £14m. The signed cash adjustment is −£14m. This is a subtotal, so never add it again.",
      ],
    ],
    label: "Correct operating cash flow (£m)",
    answer: 31,
    working:
      "40 + 5 − 12 − 6 + 4 = £31m. Use either the three movements or their net adjustment of −£14m.",
    hint: "Reconcile each change with the cash that actually moved.",
  },
  {
    id: "prepaid",
    title: "Subscription close",
    area: "Accounting",
    topic: "deferred",
    brief:
      "On 1 October a client paid £120k upfront for twelve months of evenly delivered hosting beginning that day. It is now 31 December. Assume no costs, taxes, distributions or other transactions. Review cumulative changes from immediately before payment.",
    lines: [
      ["Cash · +£120k", false, "The full amount arrived in October."],
      [
        "Revenue · +£120k",
        true,
        "Only three months have been earned. Recognise £30k by 31 December.",
      ],
      [
        "Contract liability · +£0",
        true,
        "Nine months of service are still owed. Record £90k as a liability until delivery.",
      ],
      [
        "Operating cash flow · +£30k",
        true,
        "The customer paid £120k. The unearned portion also generated operating cash.",
      ],
      [
        "Retained earnings · +£30k",
        false,
        "With no costs, taxes or distributions the earned revenue flows through profit into equity.",
      ],
    ],
    label: "Correct increase in liabilities (£k)",
    answer: 90,
    working:
      "Unperformed service equals 9 / 12 × 120 = £90k. Cash of £120k reconciles to £90k liability plus £30k equity.",
    hint: "Separate the date of receipt from the service period.",
  },
  {
    id: "perpetuity",
    title: "DCF at the wrong date",
    area: "Valuation",
    topic: "terminal",
    brief:
      "East Quay forecasts year-end FCFF of £10m in year one and £12m in year two. After year two cash flows grow at 2% forever. Nominal WACC is 10%. Net debt today is £20m. Check the valuation memo.",
    lines: [
      [
        "Year-three FCFF · £12.24m",
        false,
        "12 × 1.02 is the first cash flow after the explicit forecast.",
      ],
      [
        "Terminal value at year two · £150m",
        true,
        "The numerator should be next year’s cash flow. 12.24 / 0.08 = £153m.",
      ],
      [
        "Add terminal value to year-two FCFF before discounting.",
        false,
        "Both values sit at the end of year two. Year two is excluded from the perpetuity.",
      ],
      [
        "Discount terminal value by 1.10³.",
        true,
        "The first perpetual payment is in year three but its capitalised value is dated year two. Divide by 1.10².",
      ],
      [
        "Deduct £20m from today’s EV to reach equity.",
        false,
        "Net debt is a non-equity claim. This deduction belongs after the enterprise valuation.",
      ],
    ],
    label: "Correct enterprise value today (£m)",
    answer: 10 / 1.1 + 165 / 1.21,
    working:
      "10 / 1.10 + (12 + 153) / 1.10² = £145.45m. The requested value precedes the debt bridge.",
    hint: "Mark the date of the capitalised value separately from its first payment.",
  },
  {
    id: "funding",
    title: "Cost of capital memo",
    area: "Valuation",
    topic: "wacc",
    brief:
      "Wren has £60m market equity and £40m market debt. Book equity is £35m. Shareholders require 12%. Pre-tax borrowing costs 5% and interest is fully deductible at 25%. Assume constant market weights and comparable operating risk.",
    lines: [
      [
        "Use £35m book equity for weights.",
        true,
        "The requested market value weights use £60m of equity. Book values reflect historical accounting.",
      ],
      [
        "Debt weight · 40%",
        false,
        "40 / (40 + 60) = 40% of total market funding.",
      ],
      [
        "After-tax borrowing cost · 3.75%",
        false,
        "5% × (1 − 25%) = 3.75%, given usable interest relief.",
      ],
      [
        "Apply 25% tax relief to the equity return too.",
        true,
        "No corresponding deduction for the shareholder return is assumed. Keep 12%.",
      ],
      [
        "Discount equity cash flows at WACC.",
        true,
        "WACC prices cash flows available to all providers. Use the equity return for equity cash flows under these assumptions.",
      ],
    ],
    label: "Correct WACC (%)",
    answer: 8.7,
    working:
      "0.60 × 12 + 0.40 × 3.75 = 8.70%. The interest tax benefit appears once.",
    hint: "Match each market weight to its appropriate required return.",
  },
  {
    id: "lbo",
    title: "Buyout debt waterfall",
    area: "Private equity",
    topic: "sweep",
    brief:
      "A buyout opens the year with £100m debt. Cash available before debt service is £24m. Interest is 8% of opening principal. After interest, the company must repay £5m, then sweep 50% of residual cash. All payments occur at year end.",
    lines: [
      [
        "Cash interest · £8m",
        false,
        "Interest accrues on £100m before the year-end repayments.",
      ],
      [
        "Cash after interest · £16m",
        false,
        "24 − 8 = £16m is available for principal and retention.",
      ],
      [
        "Mandatory principal · £5m",
        false,
        "This instalment takes priority over the optional sweep.",
      ],
      [
        "Extra sweep · £8m",
        true,
        "Only £11m remains after the mandatory payment. The sweep is £5.5m.",
      ],
      [
        "Interest reduces the principal balance.",
        true,
        "Interest is the financing cost. Only repayments reduce outstanding principal.",
      ],
      [
        "Retained cash · £5.5m",
        false,
        "Half of the post-instalment residual remains with the company.",
      ],
    ],
    label: "Correct closing debt (£m)",
    answer: 89.5,
    working:
      "100 − 5 − 0.5 × (24 − 8 − 5) = £89.5m. The retained £5.5m stays separate from gross debt.",
    hint: "Apply the contract in payment order and track principal separately.",
  },
  {
    id: "deal",
    title: "Acquisition earnings bridge",
    area: "M&A",
    topic: "eps",
    brief:
      "Eider earns £60m after tax on 30m shares. It buys 100% of Linnet on 1 January for 10m new shares. Linnet earns £15m after tax. Full-year pre-tax cost savings are £8m taxed at 25%. Ignore fees and other adjustments.",
    lines: [
      [
        "Standalone EPS · £2.00",
        false,
        "£60m divided by 30m shares is £2 per share.",
      ],
      [
        "Incremental after-tax savings · £8m",
        true,
        "The £8m is pre-tax. Only £6m adds to net income.",
      ],
      [
        "Pro forma shares · 40m",
        false,
        "Include all new shares for the full year because completion is on 1 January.",
      ],
      [
        "Combined net income · £81m",
        false,
        "60 + 15 + 6 = £81m using after-tax savings.",
      ],
      [
        "Accretion proves that the purchase creates value.",
        true,
        "EPS can rise even if the buyer overpays. Compare the price with risk-adjusted incremental cash flows.",
      ],
    ],
    label: "Correct EPS accretion (%)",
    answer: 1.25,
    working:
      "Combined EPS = 81 / 40 = £2.025. Use full precision. (2.025 / 2 − 1) × 100 = 1.25%.",
    hint: "Use after-tax figures and include the new shares in the denominator.",
  },
  {
    id: "factory",
    title: "Factory capacity plan",
    area: "Consulting",
    topic: "capacity",
    brief:
      "Glen Engineering has 600 machine hours per month and no minimum orders. A contributes £50 per unit and takes two hours, with demand capped at 200 units. B contributes £30 in one hour, capped at 400 units. All other costs are fixed. Produce whole units.",
    lines: [
      [
        "A earns £25 per machine hour.",
        false,
        "£50 divided by two hours gives £25 per hour.",
      ],
      [
        "Prioritise A because it contributes more per unit.",
        true,
        "The machine is constrained. B generates £30 per hour versus £25 for A.",
      ],
      [
        "Producing 400 B units leaves 200 hours.",
        false,
        "B consumes one hour per unit. 600 − 400 = 200.",
      ],
      [
        "The best feasible plan produces 200 A and 400 B.",
        true,
        "This plan requires 800 hours. After serving B, only 100 A units fit.",
      ],
      [
        "An extra two hours would add £50 of contribution at the optimum.",
        false,
        "A demand remains unsatisfied and B is at its cap. Two more hours allow one additional A.",
      ],
    ],
    label: "Maximum monthly contribution (£)",
    answer: 17000,
    working:
      "400 × £30 + 100 × £50 = £17,000. The plan uses exactly 600 hours and respects demand limits.",
    hint: "Rank products by contribution per unit of the scarce resource.",
  },
  {
    id: "pilot",
    source: "S1-m46919",
    title: "Pricing pilot readout",
    area: "Consulting",
    topic: "pricing",
    brief:
      "A software firm gave 1,000 long-standing users a £12 renewal offer and 1,000 newer users a £10 offer. They achieved 700 and 800 renewals respectively. Variable cost is £4 per renewal with no other changes. Review the first-month conclusions.",
    lines: [
      [
        "Higher-price conversion · 70%",
        false,
        "700 of 1,000 eligible users renewed.",
      ],
      [
        "Conversion fell by 10% relative to the lower-price group.",
        true,
        "The gap is 10 percentage points. Relative to 80%, the drop is 10 / 80 = 12.5%.",
      ],
      [
        "Higher-price revenue · £8,400",
        false,
        "700 renewals at £12 generate £8,400.",
      ],
      [
        "The higher price caused the entire conversion gap.",
        true,
        "Tenure differs between groups. Randomise the price within tenure groups before inferring causality.",
      ],
      [
        "Lower-price contribution · £8,000",
        true,
        "That is revenue. Deduct £4 per renewal, leaving 800 × £6 = £4,800.",
      ],
    ],
    label: "Observed contribution difference, higher less lower (£)",
    answer: 800,
    working:
      "700 × (12 − 4) − 800 × (10 − 4) = +£800. The observed difference alone cannot establish the effect of rolling out the price.",
    hint: "Compare like-for-like margins and check how each cohort was selected.",
  },
  {
    id: "vol",
    title: "Portfolio risk report",
    area: "Risk",
    topic: "variance",
    brief:
      "A portfolio holds two assets at 50% each. Both annual volatilities are 20% and return correlation is zero. Use decimal returns for variance and covariance. Ignore any rebalancing effects.",
    lines: [
      [
        "Standalone variance · 0.04 each",
        false,
        "Each volatility is 0.20. Squaring gives 0.04.",
      ],
      [
        "Covariance · 0.04",
        true,
        "Covariance is correlation times the two volatilities. Zero correlation implies zero covariance here.",
      ],
      [
        "Portfolio variance · 0.02",
        false,
        "Two contributions of 0.5² × 0.04 sum to 0.02.",
      ],
      [
        "Portfolio volatility · 2%",
        true,
        "The decimal variance still needs a square root. Volatility is about 14.14%.",
      ],
      [
        "Zero correlation proves independent returns.",
        true,
        "Uncorrelated returns can exhibit nonlinear dependence. No joint distribution guaranteeing independence is stated.",
      ],
    ],
    label: "Correct annual volatility (%)",
    answer: 100 * Math.sqrt(0.02),
    working:
      "100 × √(0.5² × 0.20² + 0.5² × 0.20²) ≈ 14.14%. The covariance term vanishes.",
    hint: "Keep units of volatility and squared return separate.",
  },
  {
    id: "bondnote",
    title: "Gilt repricing note",
    area: "Markets",
    topic: "bond",
    brief:
      "Immediately after a coupon payment, a fictional two-year government bond pays £4 annually per £100 face value and redeems at par. The annual effective yield jumps from 4% to 6%. Use a flat curve and assume no default.",
    lines: [
      [
        "Original price · £100",
        false,
        "The coupon rate equalled the original annual yield, so the bond traded at par.",
      ],
      [
        "The coupon resets to £6.",
        true,
        "This fixed coupon stays at £4. The market discount rate changes.",
      ],
      [
        "Year-two payment · £104",
        false,
        "The final £4 coupon is paid with £100 principal.",
      ],
      [
        "Discount both payments for one year.",
        true,
        "The first payment is one year away and the redemption payment is two years away.",
      ],
      [
        "The price falls as the required yield rises.",
        false,
        "The fixed positive payments have lower present value at the higher rate.",
      ],
    ],
    label: "Correct post-shock price per £100 (£)",
    answer: 4 / 1.06 + 104 / 1.06 ** 2,
    working:
      "4 / 1.06 + 104 / 1.06² ≈ £96.33. There is no accrued interest immediately after a coupon.",
    hint: "Write down the two dated cash receipts before discounting.",
  },
];

export type Case = {
  id: string;
  sector: string;
  company: string;
  title: string;
  difficulty: string;
  brief: string;
  structure: string;
  hypotheses: string[];
  requests: [string, string][];
  columns: string[];
  rows: string[][];
  note: string;
  analyse: string;
  observation: string;
  calculate: string;
  unit: string;
  answer: number;
  math: string;
  interpret: string;
  meaning: string;
  recommendation: string;
  criteria: string[];
};

export const cases: Case[] = [
  {
    id: "motors",
    sector: "Automotive",
    company: "Fenwick Motors",
    title: "The warranty squeeze",
    difficulty: "Intermediate",
    brief:
      "A Midlands electric van maker has flat sales volume but less contribution per van. The COO can fund one quality intervention next quarter. Should she approve a new inspection station?",
    structure:
      "Split vehicle contribution into net price, production cost and warranty cost. Separate warranty frequency from repair severity. Compare avoided claims with the cost and throughput impact of inspection.",
    hypotheses: [
      "More vans need repairs",
      "The average repair costs more",
      "Discounts have reduced net prices",
      "Company office rent has increased",
    ],
    requests: [
      [
        "Claims per van by delivery cohort",
        "Compare cohorts of the same age so recent sales are not artificially better.",
      ],
      [
        "Average repair invoice by defect",
        "Separates severity from frequency and identifies preventable repairs.",
      ],
      [
        "Realised prices and production cost",
        "Tests whether underlying unit economics have shifted.",
      ],
      [
        "Head office rent schedule",
        "Rent is outside vehicle contribution here. It cannot explain the decline in this measure.",
      ],
    ],
    columns: ["Per quarter", "Prior", "Current"],
    rows: [
      ["Vans delivered", "5,000", "5,000"],
      ["Price less production cost", "£4,000", "£4,000"],
      ["Vans needing repair", "4%", "10%"],
      ["Cost per affected van", "£600", "£600"],
    ],
    note: "Matched warranty windows. The station costs £100,000 per quarter and is expected to lower the affected share to 6%. Assume no lost output or other changes in the base case.",
    analyse:
      "Which driver accounts for the fall in contribution? Quantify the change in warranty cost per van.",
    observation:
      "Expected warranty cost increased from £24 to £60 per van. The £36 reduction comes from claim frequency. Repair severity and contribution before warranty were flat.",
    calculate:
      "What is the expected quarterly net saving after paying for the inspection station?",
    unit: "£",
    answer: 20000,
    math: "5,000 × (10% − 6%) = 200 avoided repairs. Saving 200 × £600 and paying £100,000 leaves £20,000.",
    interpret:
      "What could overturn the decision if inspection slows production?",
    meaning:
      "Each lost sale costs around £3,964 of post-inspection contribution. Losing six sales per quarter would consume the £20,000 buffer. Check capacity and whether the affected share actually falls.",
    recommendation:
      "Pilot one line for a matched production cohort. Expand only if claims fall enough to pay for the station without material lost output. The expected saving is £20,000 a quarter, but the margin for throughput disruption is narrow. An upstream supplier fix is worth comparing.",
    criteria: [
      "Connect the decline to frequency and £36 per van.",
      "Use the net quarterly benefit and a throughput or claims threshold.",
      "Specify a pilot, responsible team and evidence needed to scale.",
    ],
  },
  {
    id: "works",
    sector: "Manufacturing",
    company: "Alder Components",
    title: "One line, two products",
    difficulty: "Advanced",
    brief:
      "Alder’s Bristol plant is fully booked. Production wants to redirect finishing time to the component with the higher unit contribution. Recommend next month’s mix without adding a shift.",
    structure:
      "Identify the binding resource. Rank products by contribution per constrained hour and allocate capacity within order limits. Check commitments, changeover time and whether unmet volume can be outsourced.",
    hypotheses: [
      "Longer finishing times reverse the unit margin ranking",
      "Demand limits the preferred product",
      "Another production step may become binding",
      "Historic machine depreciation determines the next order",
    ],
    requests: [
      [
        "Finishing hours by product",
        "Translates unit contribution into returns on scarce capacity.",
      ],
      [
        "Confirmed order limits",
        "Prevents allocating hours to goods with no buyers.",
      ],
      [
        "Incremental costs by product",
        "Reveals whether unit contribution is measured consistently.",
      ],
      [
        "Original purchase cost of the line",
        "A sunk cost does not vary with next month’s production mix.",
      ],
    ],
    columns: ["Monthly inputs", "A", "B"],
    rows: [
      ["Selling price", "£180", "£140"],
      ["Variable cost", "£90", "£80"],
      ["Finishing hours / unit", "3", "1.5"],
      ["Maximum demand", "400", "400"],
      ["Current units", "300", "200"],
    ],
    note: "1,200 finishing hours available. All units sell up to the demand limit. No minimum orders, changeovers or other bottlenecks. Fixed cost is unchanged.",
    analyse:
      "Compare contribution per unit with contribution per finishing hour. Which ranking should drive capacity allocation?",
    observation:
      "A earns £90 a unit and B earns £60. A generates £30 per hour and B £40. With finishing time binding, allocate to B first.",
    calculate:
      "What is the monthly contribution improvement from optimising the production mix compared with the current plan?",
    unit: "£",
    answer: 3000,
    math: "400 B use 600 hours. The remaining 600 hours make 200 A. Contribution rises from 300 × 90 + 200 × 60 = £39,000 to 200 × 90 + 400 × 60 = £42,000.",
    interpret:
      "How would minimum deliveries to an important A customer affect this recommendation?",
    meaning:
      "Reserve enough capacity for the contract first. The benefit of diverting an hour from A to B is only £10 until B demand is met. Penalties and lost future business could exceed the gain.",
    recommendation:
      "Schedule 400 B and 200 A for £3,000 more monthly contribution if commercial teams confirm the order limits. Retain the current plan if contractual or changeover costs outweigh the gain. Review booked hours and on-time delivery each week.",
    criteria: [
      "Use contribution per hour and identify the binding resource.",
      "State a feasible mix and calculate the incremental £3,000.",
      "Address customer commitments or implementation costs and define a check.",
    ],
  },
  {
    id: "bank",
    sector: "Banking",
    company: "Calder Mutual",
    title: "The digital lending pilot",
    difficulty: "Advanced",
    brief:
      "A UK mutual is testing faster digital approval for small business loans. The digital channel converts more applications. The lending committee needs a recommendation on whether to expand.",
    structure:
      "Break value per applicant into approval and drawdown rates, contribution per loan after expected losses and processing cost per application. Assess capital, conduct and cohort maturity separately.",
    hypotheses: [
      "Lower processing costs improve unit economics",
      "Riskier approvals increase loss severity or frequency",
      "More applicants draw a loan",
      "Branch property values explain the conversion gap",
    ],
    requests: [
      ["Drawdowns per application", "Maps applicant volumes to earning loans."],
      [
        "Matched vintage defaults and recoveries",
        "Tests expected loss estimates on comparable cohorts.",
      ],
      [
        "Contribution and processing costs",
        "Keep per-loan and per-application denominators distinct.",
      ],
      [
        "Current branch property appraisals",
        "No branch disposal or lease change is in scope.",
      ],
    ],
    columns: ["One-year economics", "Manual", "Digital"],
    rows: [
      ["Applications", "10,000", "10,000"],
      ["Drawdown rate", "30%", "40%"],
      ["Contribution per loan before loss", "£300", "£300"],
      ["One-year default probability", "2%", "4%"],
      ["Exposure at default", "£10,000", "£10,000"],
      ["Loss given default", "50%", "50%"],
      ["Cost per application", "£25", "£12"],
    ],
    note: "Contribution is after funding but before credit loss and application costs. Use PD × exposure × LGD. Ignore capital charges, discounting and further recoveries.",
    analyse:
      "Which channel produces more contribution per drawn loan after expected loss? Explain why conversion alone is insufficient.",
    observation:
      "Manual loss per loan is £100 versus £200 for digital. This leaves £200 versus £100 per drawn loan before processing. Digital draws more loans but earns much less on each.",
    calculate:
      "Find the signed change in annual expected contribution if 10,000 applications move from manual to digital.",
    unit: "£",
    answer: -70000,
    math: "Manual = 3,000 × £200 − £250,000 = £350,000. Digital = 4,000 × £100 − £120,000 = £280,000. The switch costs £70,000.",
    interpret:
      "Which assumption merits a validation study before the committee makes a permanent decision?",
    meaning:
      "With the same drawdowns, digital needs another £17.50 per loan. A PD reduction of 0.35 percentage points to 3.65% closes that gap. Validate comparable vintages and consider capital and customer outcomes.",
    recommendation:
      "Keep a controlled pilot rather than rolling out the current rules. Reassess if matched cohorts support PD below 3.65% without losing drawdowns. Review affordability, fairness and capital use alongside the £70,000 contribution deficit.",
    criteria: [
      "Separate loss per loan from cost per applicant.",
      "Compare both channel contributions with the correct sign.",
      "Include a credit threshold and a responsible lending safeguard.",
    ],
  },
  {
    id: "retail",
    sector: "Retail",
    company: "Linden Grocers",
    title: "A new city store",
    difficulty: "Beginner",
    brief:
      "Linden is considering a small-format store in Leeds. The site team forecasts strong sales, but the finance director suspects a nearby branch would lose customers. Should Linden sign the lease?",
    structure:
      "Estimate visits and basket size, translate sales to contribution, deduct displaced contribution at existing stores and compare the net result with fixed costs and the investment hurdle.",
    hypotheses: [
      "Commuters bring incremental visits",
      "Existing shoppers switch branches",
      "A smaller format changes product margin",
      "Nearby residential rents set the basket value mechanically",
    ],
    requests: [
      ["Weekly footfall and conversion", "Supports the traffic forecast."],
      [
        "Average basket and gross margin",
        "Converts transactions into contribution.",
      ],
      [
        "Loyalty card overlaps across catchments",
        "Provides an estimate of switching and displaced sales.",
      ],
      [
        "Total national grocery revenue",
        "A broad reference, but weak evidence for the economics of one site.",
      ],
    ],
    columns: ["Weekly estimate", "Value"],
    rows: [
      ["Visitors", "8,000"],
      ["Purchase conversion", "50%"],
      ["Basket value", "£20"],
      ["Contribution margin", "25%"],
      ["Sales diverted from existing store", "20%"],
      ["Additional fixed costs", "£15,000"],
    ],
    note: "Both branches earn the same contribution margin. The old store retains all fixed costs. Assume no other effects. Fit-out costs are excluded from weekly profit.",
    analyse:
      "Estimate weekly sales and identify how much is new revenue for the chain.",
    observation:
      "4,000 baskets generate £80,000 at the new site. £16,000 transfers from the other branch. Chain sales therefore rise by £64,000.",
    calculate:
      "Calculate incremental weekly operating profit for the chain, after allowing for diverted sales.",
    unit: "£",
    answer: 1000,
    math: "£80,000 × 80% × 25% = £16,000 incremental contribution. Subtract £15,000 of new fixed costs to get £1,000.",
    interpret:
      "How much switching could this site tolerate, and what is missing from a lease decision?",
    meaning:
      "At 25% diversion, incremental contribution is exactly £15,000. The weekly profit excludes fit-out, ramp-up and exit costs. A positive contribution is not enough to justify the lease by itself.",
    recommendation:
      "Negotiate a break clause and validate switching with a pop-up or customer study. The forecast adds £1,000 a week, but diversion above 25% erases the gain. Compare discounted incremental cash flows with fit-out costs before signing.",
    criteria: [
      "Estimate traffic conversion, sales and diversion.",
      "Quantify weekly profit or the 25% diversion limit.",
      "Address fit-out investment and specify a low-cost market test.",
    ],
  },
  {
    id: "tech",
    sector: "Technology",
    company: "Harbour Cloud",
    title: "Pricing the renewal",
    difficulty: "Intermediate",
    brief:
      "A Dublin software company wants to increase subscription prices at renewal. Sales fears losing accounts. Advise the commercial director using results from two pilot cohorts.",
    structure:
      "Compare retained accounts, contribution per account and total contribution after service costs. Check cohort comparability and longer-term churn before extrapolating.",
    hypotheses: [
      "The higher price causes more churn",
      "Higher contribution per renewal offsets lost volume",
      "The pilot cohorts have different contract sizes",
      "Server depreciation changes the renewal count directly",
    ],
    requests: [
      [
        "Eligible accounts and renewals",
        "Establishes retention using the same denominator.",
      ],
      [
        "Service cost per retained account",
        "Determines the margin gained on each retained customer.",
      ],
      [
        "Random assignment and customer mix",
        "Tests whether a difference can be attributed to price.",
      ],
      [
        "Historical share price alone",
        "Market sentiment cannot identify the renewal response.",
      ],
    ],
    columns: ["Monthly run rate", "Current", "Proposed"],
    rows: [
      ["Eligible accounts", "1,000", "1,000"],
      ["Renewal rate", "90%", "78%"],
      ["Monthly price", "€50", "€60"],
      ["Service cost per account", "€10", "€10"],
    ],
    note: "Use first-month contribution only. Ignore acquisition costs and fixed costs. Assignment was by sales territory rather than at random.",
    analyse:
      "Calculate retained accounts and contribution per account for both groups. What moves in opposite directions?",
    observation:
      "Renewals fall from 900 to 780, but contribution per retained account rises from €40 to €50. A smaller retained base could still earn more in the first month.",
    calculate:
      "What is proposed monthly contribution less current monthly contribution for 1,000 eligible accounts?",
    unit: "€",
    answer: 3000,
    math: "780 × €50 − 900 × €40 = €39,000 − €36,000 = €3,000. Compare on an equal number of eligible accounts.",
    interpret:
      "Can the pilot prove that raising the price improves lifetime value?",
    meaning:
      "Territory assignment may confound customer mix with pricing. A 72% renewal rate matches the old first-month contribution, but later churn, support and upgrades can change lifetime value.",
    recommendation:
      "Run a randomised renewal test stratified by territory and contract size. The proposed price adds €3,000 in first-month contribution per 1,000 eligible accounts. Monitor retention against 72%, plus later churn and upgrades before expanding.",
    criteria: [
      "Use retained accounts and contribution rather than price alone.",
      "Quantify the €3,000 monthly gain and a retention threshold.",
      "Distinguish pilot evidence from causation and propose a test.",
    ],
  },
  {
    id: "energy",
    sector: "Energy",
    company: "North Firth Power",
    title: "Storage at a wind farm",
    difficulty: "Expert",
    brief:
      "A Scottish wind farm loses output during grid constraints. Management is considering a battery to shift curtailed power into evening sales. Recommend whether to invest now.",
    structure:
      "Estimate available energy, storage losses and realised selling prices. Model after-cost cash flows, discount them and stress the most uncertain factors, including degradation and grid access.",
    hypotheses: [
      "Enough curtailed generation is recoverable",
      "Evening prices cover storage losses",
      "Maintenance costs reverse the case",
      "Historic turbine construction cost determines incremental NPV",
    ],
    requests: [
      [
        "Hourly curtailment and grid access",
        "Checks if storage can charge and discharge at the relevant times.",
      ],
      [
        "Delivered prices and efficiency tests",
        "Links generation to achievable cash receipts.",
      ],
      [
        "Battery capex and maintenance",
        "Estimates investment and recurring outflows.",
      ],
      [
        "Original wind turbine invoice",
        "The turbine investment is sunk for this decision.",
      ],
    ],
    columns: ["Project input", "Assumption"],
    rows: [
      ["Available curtailed energy", "20,000 MWh / year"],
      ["Round-trip efficiency", "80%"],
      ["Evening sale price", "£100 / MWh"],
      ["Annual operating costs", "£400,000"],
      ["Upfront capital cost", "£4.5m"],
      ["Project life", "5 years"],
      ["Discount rate", "10%"],
    ],
    note: "Curtailed energy has zero alternative value. Five equal year-end cash flows. No degradation, taxes, financing flows or residual value in the base case. Use full precision.",
    analyse:
      "How many MWh reach the grid each year, and what annual net operating cash flow follows?",
    observation:
      "16,000 MWh reach the grid after storage losses. Sales of £1.6m less £0.4m annual costs produce £1.2m a year.",
    calculate:
      "Calculate project NPV in thousands of pounds to two decimal places.",
    unit: "£k",
    answer: (1200 * (1 - 1.1 ** -5)) / 0.1 - 4500,
    math: "At 10% the five-year annuity factor is 3.79078677. NPV = 1,200 × 3.79078677 − 4,500 = £48.94k.",
    interpret:
      "Would the investment still make sense if the achievable sale price fell by £5 per MWh?",
    meaning:
      "A £5 reduction removes £80,000 a year, or around £303,263 in present value. NPV falls to about −£254,319. A small pricing error dominates the apparent upside.",
    recommendation:
      "Seek a price floor or cheaper equipment before committing. The £48.94k base NPV is vulnerable to modest changes in price or throughput. Check actual dispatch windows, degradation warranties and connection rights. A contracted revenue floor could justify proceeding.",
    criteria: [
      "Convert generation to delivered energy and net annual cash.",
      "Use discounted cash flows and explain at least one downside.",
      "Make approval conditional on evidence about prices or dispatch.",
    ],
  },
];
